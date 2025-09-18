// @ts-nocheck
import React from "react";


import {CurrencyRateSearch} from "@/app/views/currency_rates_components/CurrencyRateSearch";
import * as Haptics from "expo-haptics";

export function LatestBankRateList({ latestCurrencyRatesViewModel, refresh, setRefreshing }) {
    // @ts-ignore
    const [searchQuery, setSearchQuery] = React.useState<string>('');
    const [searchResult, setSearchResult] = React.useState<any[]>();



    const {
        sliceStatus: currencySliceStatus,
        sliceError: currencySliceError,
        latestCurrencyRateRecords,
        refreshCurrencyRateRecords,
        resetLatestCurrencyRateViewModel,
    } = latestCurrencyRatesViewModel;

    // Refresh function
    const refreshCurrencyRatesList = React.useCallback(() => {
        try {
            setRefreshing(true);
            resetLatestCurrencyRateViewModel();
            refreshCurrencyRateRecords();

            try{
                Haptics?.notificationAsync(
                    Haptics?.NotificationFeedbackType?.Success
                )
            } catch (error: any) {
                console.error(error?.message);
            }


            setRefreshing(false)
        } catch (error) {
            console.error(error);
        }
    }, [refreshCurrencyRateRecords]);




    const filteredResults = React.useMemo(() => {
        try {
            if (searchQuery === "") {
                return latestCurrencyRateRecords;
            }

            return latestCurrencyRateRecords.filter(currency =>
                currency.currencyCode?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                currency.currencyName?.toLowerCase().includes(searchQuery.toLowerCase())
            );
        } catch (error) {
            console.error("Error filtering currency rates:", error);
            return latestCurrencyRateRecords;
        }
    }, [searchQuery, latestCurrencyRateRecords]);


    // Initial load
    React.useEffect(() => {
        try {
            refreshCurrencyRatesList();
        } catch (error:any) {
            console.error(error?.message);
        }
    }, [refresh]);

    React.useEffect(() => {
        try{
            setSearchResult(filteredResults);
        } catch (error:any){
            console.error(error?.message);
        }

    }, [latestCurrencyRateRecords, searchQuery]);



    // @ts-ignore
    return (
        <>
            <CurrencyRateSearch
                currencySliceStatus={currencySliceStatus}
                currencySliceError={currencySliceError}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                searchResult={searchResult}
                refreshing ={refresh}
                handleRefresh={refreshCurrencyRatesList}
            />
        </>
    );

}




export default LatestBankRateList