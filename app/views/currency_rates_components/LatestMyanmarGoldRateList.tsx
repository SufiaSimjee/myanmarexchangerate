// @ts-nocheck
import React from "react";

import {CurrencyRateSearch} from "@/app/views/currency_rates_components/sub_components/CurrencyRateSearch";
import GoldRateSearch from "@/app/views/currency_rates_components/sub_components/GoldRateSearch";

export function LatestMyanmarGoldRateList({ latestCurrencyRatesViewModel, refresh, setRefreshing }) {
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
            setRefreshing(false)
        } catch (error) {
            console.error(error);
        }
    }, []);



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
            console.error("Error filtering gold rates:", error);
            return latestCurrencyRateRecords;
        }
    }, [searchQuery, latestCurrencyRateRecords]);



    // Initial load
    React.useEffect(() => {
        try {
            refreshCurrencyRatesList();
        } catch (error) {
            console.error(error);
        }
    }, [refresh]);

    React.useEffect(() => {
        setSearchResult(filteredResults);
    }, [latestCurrencyRateRecords, searchQuery]);


    // @ts-ignore
    return (
        <>
            <GoldRateSearch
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



export default LatestMyanmarGoldRateList