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
export function LatestCurrencyRatesList({ latestCurrencyRatesViewModel, uploaderListViewModel }) {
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

    const setSelectedSource = React.useCallback((source: string) => {
        try {
            uploaderListViewModel.setDefaultSource(source);
            refreshCurrencyRatesList();
        } catch (error) {
            console.error("Failed to set selected source:", error);
        }
    }, []);

    const handleChangeIndex = (tabIndex: number) => {
        try {
            if (tabIndex === 0) {
                setSelectedSource("Myanmar Market Price");
            } else if (tabIndex === 1) {
                setSelectedSource("KBZ Bank");
            } else if (tabIndex === 2) {
                setSelectedSource("Central Bank of Myanmar");
            } else {
                throw new Error("Invalid tab index");
            }
        } catch (error) {
            console.error("Error in handleChangeIndex:", error);
        }
    };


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
            uploaderListViewModel.refreshAll();
            refreshCurrencyRatesList();
        } catch (error) {
            console.error(error);
        }
    }, []);




    // @ts-ignore
    return (
        <>
            <Appbar.Header mode="small" style={styles.appBar}>
                <Appbar.Content title="Latest Rates" color="white" />
                <Appbar.Action icon="refresh" onPress={refreshCurrencyRatesList} color="white" size={28} />
            </Appbar.Header>
            <TabsProvider
                defaultIndex={0}
                onChangeIndex={handleChangeIndex}
            >
                <Tabs
                    disableSwipe={false}
                >
                    <TabScreen label="Market">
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
                    </TabScreen>

                    <TabScreen label="KBZ Bank">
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
                    </TabScreen>

                    <TabScreen label="CBM">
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
                    </TabScreen>


                </Tabs>

            </TabsProvider>
        </>
    );

}



const styles = StyleSheet.create({
    appBar: {
        backgroundColor: '#2E6F40',
    }
});

export default LatestCurrencyRatesList