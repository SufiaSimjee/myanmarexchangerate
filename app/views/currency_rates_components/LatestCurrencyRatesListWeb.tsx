// @ts-nocheck
import React from "react";
import {ScrollView, StyleSheet} from "react-native";
import CurrencyRateCard from "@/app/views/currency_rates_components/CurrencyRateCard";
import {Appbar, SegmentedButtons, Snackbar, Portal} from "react-native-paper";
import {RenderLoadingFallBack} from "@/app/views/status/LoadingView";
import {RenderErrorFallBack} from "@/app/views/status/ErrorView";
import {FlashList} from "@shopify/flash-list";
import {AppContext} from "@/app/_layout";

export function LatestCurrencyRatesListWeb({ latestCurrencyRatesViewModel, uploaderListViewModel }) {
    // @ts-ignore
    const { netInfo } = React.useContext(AppContext);

    const [snackBarVisible, setSnackBarVisibility] = React.useState<boolean>(false);
    const [snackBarMessage, setSnackBarMessage] = React.useState<string>("")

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
            resetLatestCurrencyRateViewModel();
            refreshCurrencyRateRecords();
        } catch (error) {
            console.error(error);
        }
    }, [latestCurrencyRateRecords]);

    const setSelectedSource = (source: string) => {
        try {
            uploaderListViewModel.setDefaultSource(source);
            refreshCurrencyRatesList();
        } catch (error) {
            console.error("Failed to set selected source:", error);
        }
    };

    React.useEffect(() => {
        try {
            if (currencySliceStatus === "loading") {
                const toastMessage = netInfo?.isInternetReachable
                    ? `Fetching latest currency rates...`
                    : `No internet connection! Please check your network.`;
                setSnackBarMessage(toastMessage);
                setSnackBarVisibility(true)
            }

            if(currencySliceStatus === "idle"){
                setSnackBarMessage("");
                setSnackBarVisibility(false)
            }

            if(currencySliceStatus === "failed"){
                setSnackBarMessage("Failed to get latest currency rates.");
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
    function RenderCurrencyRateCard({ item }) {
        return (
            <>
                <CurrencyRateCard key={item?._id} currencyRate={item} />
            </>
        );
    }


    // @ts-ignore
    return (
        <ScrollView>
            <Appbar.Header mode="small" style={styles.appBar}>
                <Appbar.Content title="Latest Rates" color="white" />
                <Appbar.Action icon="refresh" onPress={refreshCurrencyRatesList} color="white" size={28} />
            </Appbar.Header>

            <SegmentedButtons
                style={styles.sourceSelection}
                value={uploaderListViewModel.defaultSource}
                onValueChange={setSelectedSource}
                buttons={[
                    { value: 'Myanmar Market Price', label: 'Market' },
                    { value: 'KBZ Bank', label: 'Bank' },
                    { value: 'Central Bank of Myanmar', label: 'CBM' }
                ]}
            />


            {currencySliceStatus === "loading" && <RenderLoadingFallBack />}

            {currencySliceError && <RenderErrorFallBack ErrorMessage={currencySliceError} />}

            {currencySliceStatus === "idle" && (
                <FlashList
                    keyExtractor={(item) => item?._id}
                    data={latestCurrencyRateRecords}
                    estimatedItemSize={100}
                    renderItem={({ item }) => <RenderCurrencyRateCard item={item} />}
                />
            )}

            <Portal>
                <Snackbar
                    visible={snackBarVisible}
                    action={{
                        label: 'Dismiss',
                        onPress: () => {
                            setSnackBarMessage("");
                            setSnackBarVisibility(false)
                        },
                    }}
                >
                    {snackBarMessage}
                </Snackbar>
            </Portal>
        </ScrollView>);

}



const styles = StyleSheet.create({
    appBar: {
        backgroundColor: '#A4C484',
    },
    sourceSelection:{
        marginTop: 10,
        marginRight: 32,
        marginLeft: 32
    }
});

export default LatestCurrencyRatesListWeb