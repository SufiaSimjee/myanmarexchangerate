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

import {AppContext} from "@/app/_layout";
export function LatestCurrencyRatesList({ latestCurrencyRatesViewModel }) {
    // @ts-ignore
    const { netInfo } = React.useContext(AppContext);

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



    React.useEffect(() => {
        try {
            if (currencySliceStatus === "loading") {
                const toastMessage = netInfo?.isInternetReachable
                    ? `Fetching latest currency rates...`
                    : `Please check your network connection!`;
                setSnackBarMessage(toastMessage);
                setSnackBarVisibility(true)
            }

            if(currencySliceStatus === "idle"){
                setSnackBarMessage("");
                setSnackBarVisibility(false)
            }

            if(currencySliceStatus === "failed"){
                setSnackBarMessage("Failed to get latest currency rates!");
                setSnackBarVisibility(true)
            }
        } catch (error) {
            console.error(error);
        }
    }, [currencySliceStatus]);

    // Toast for errors
    React.useEffect(() => {
        try {
            if (currencySliceError) {
                setSnackBarMessage(currencySliceError)
                setSnackBarVisibility(true);
                console.log(currencySliceError)
            }
        } catch (error) {
            console.error(error);
        }
    }, [currencySliceError]);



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
                snackBarVisible={snackBarVisible}
                snackBarMessage={snackBarMessage}
                onDismissSnackBar={onDismissSnackBar}
            />
        </>
    );

}



const styles = StyleSheet.create({
    appBar: {
        backgroundColor: '#2E6F40',
    }
});

export default LatestCurrencyRatesList