// @ts-nocheck
import React from "react";
import {ScrollView, StyleSheet} from "react-native";
import {Appbar} from "react-native-paper";

import {
    TabsProvider,
    Tabs,
    TabScreen,
} from 'react-native-paper-tabs';

import CurrencyRateSearch from "@/app/views/currency_rates_components/CurrencyRateSearch";

export function LatestCurrencyRatesList({ latestCurrencyRatesViewModel }) {
    // @ts-ignore
    const [refreshing, setRefreshing] = React.useState<boolean>(false);

    const [searchQuery, setSearchQuery] = React.useState('');
    const [searchResult, setSearchResult] = React.useState();



    const [snackBarVisible, setSnackBarVisibility] = React.useState<boolean>(false);
    const [snackBarMessage, setSnackBarMessage] = React.useState<string>("");

    const onDismissSnackBar = React.useCallback(() => {
        try {
            setSnackBarMessage("");
            setSnackBarVisibility(false);
        } catch (error) {
            console.error("Error dismissing Snackbar:", error);
        }
    }, []);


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
            console.error("Error filtering currency rates:", error);
            return latestCurrencyRateRecords;
        }
    }, [searchQuery, latestCurrencyRateRecords]);

    React.useEffect(() => {
        setSearchResult(filteredResults);
    }, [filteredResults]);





    // Initial load
    React.useEffect(() => {
        try {
            refreshCurrencyRatesList();
        } catch (error) {
            console.error(error);
        }
    }, []);




    // @ts-ignore
    return (
        <>
            <CurrencyRateSearch
                currencySliceStatus={currencySliceStatus}
                currencySliceError={currencySliceError}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                searchResult={searchResult}
                refreshing ={refreshing}
                handleRefresh={refreshCurrencyRatesList}
            />
        </>
    );

}





export default LatestCurrencyRatesList