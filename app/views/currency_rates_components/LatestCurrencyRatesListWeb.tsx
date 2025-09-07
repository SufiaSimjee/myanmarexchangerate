// @ts-nocheck
import React from "react";
import {ScrollView, StyleSheet} from "react-native";
import CurrencyRateCard from "@/app/views/currency_rates_components/CurrencyRateCard";
import {Appbar, SegmentedButtons} from "react-native-paper";
import {RenderLoadingFallBack} from "@/app/views/status/LoadingView";
import {RenderErrorFallBack} from "@/app/views/status/ErrorView";
import {FlashList} from "@shopify/flash-list";
import {AppContext} from "@/app/_layout";

export function LatestCurrencyRatesListWeb({ latestCurrencyRatesViewModel, uploaderListViewModel }) {
    // @ts-ignore
    const { netInfo } = React.useContext(AppContext);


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

            }
        } catch (error) {
            console.error(error);
        }
    }, [currencySliceStatus]);

    // Toast for errors
    React.useEffect(() => {
        try {
            if (currencySliceError) {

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
                <CurrencyRateCard currencyRate={item} />
            </>
        );
    }


    // @ts-ignore
    return (
        <ScrollView>
            <Appbar.Header mode="small" style={styles.appBar}>
                <Appbar.Content title="Latest Rate(s)" color="white" />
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
                    estimatedItemSize={80}
                    renderItem={({ item }) => <RenderCurrencyRateCard item={item} />}
                />
            )}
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