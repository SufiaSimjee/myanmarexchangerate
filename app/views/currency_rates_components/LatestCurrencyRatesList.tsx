// @ts-nocheck
import React from "react";
import { Platform, RefreshControl, ToastAndroid, ScrollView, StyleSheet } from 'react-native';
import { Appbar, SegmentedButtons} from "react-native-paper";
import { FlashList } from "@shopify/flash-list";
import CurrencyRateCard from "@/app/views/currency_rates_components/CurrencyRateCard";
import { RenderLoadingFallBack } from '../status/LoadingView';
import { RenderErrorFallBack } from '../status/ErrorView';
import { AppContext } from "@/app/_layout";
import {CurrencyRateApi} from "@/app/api/CurrencyRateApi";

// Render function for FlashList items
function RenderCurrencyRateCard({ item }) {
    return (
        <>
            <CurrencyRateCard currencyRate={item} />
        </>
    );
}



export function LatestCurrencyRatesList({ latestCurrencyRatesViewModel, uploaderListViewModel }) {
    const [refreshing, setRefreshing] = React.useState(false);
    const { netInfo } = React.useContext(AppContext);
    const setSelectedSource = (source) => {
        try {
            uploaderListViewModel.setDefaultSource(source);
            refreshCurrencyRatesList();
        } catch (error) {
            console.error("Failed to set selected source:", error);
        }
    };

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
        } catch (error) {
            console.error(error);
        } finally {
            setRefreshing(false);
        }
    }, [latestCurrencyRateRecords]);



    // Toast for loading status
    React.useEffect(() => {
        try {
            if (currencySliceStatus === "loading") {
                const toastMessage = netInfo?.isInternetReachable
                    ? `Fetching latest currency rates...`
                    : `No internet connection! Please check your network.`;
                if(Platform.OS === 'android'){
                    ToastAndroid.showWithGravity(toastMessage, ToastAndroid.SHORT, ToastAndroid.CENTER);
                }
            }
        } catch (error) {
            console.error(error);
        }
    }, [currencySliceStatus]);

    // Toast for errors
    React.useEffect(() => {
        try {
            if (currencySliceError) {
                if(Platform.OS === 'android'){
                    ToastAndroid.showWithGravity(
                        `Failed to fetch currency rates: ${currencySliceError}`,
                        ToastAndroid.SHORT,
                        ToastAndroid.CENTER
                    );
                }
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

    return (
        <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refreshCurrencyRatesList} />}>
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
                    keyExtractor={(item) => item._id}
                    data={latestCurrencyRateRecords}
                    estimatedItemSize={80}
                    renderItem={({ item }) => <RenderCurrencyRateCard item={item} />}
                />
            )}
        </ScrollView>
    );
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
