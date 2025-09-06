// @ts-nocheck

import React from "react";
import {RefreshControl, ToastAndroid, ScrollView, StyleSheet, Dimensions} from 'react-native';
import {Appbar} from "react-native-paper";
import {FlashList} from "@shopify/flash-list";
import CurrencyRateCard from "@/app/views/currency_rates_components/CurrencyRateCard";
import {RenderLoadingFallBack} from '../status/LoadingView'
import {RenderErrorFallBack} from '../status/ErrorView'
import {AppContext} from "@/app/_layout";

// @ts-ignore
function RenderCurrencyRateCard({item}){
    return (
            <CurrencyRateCard currencyRate={item} />
    )
}

export function LatestCurrencyRatesList({latestCurrencyRatesViewModel}) {
    const [refreshing, setRefreshing] = React.useState(false);
    const {netInfo} = React.useContext(AppContext);

    const {
        sliceStatus: currencySliceStatus,
        sliceError: currencySliceError,
        latestCurrencyRateRecords,
        latestCurrencyRateDispatch,
        refreshCurrencyRateRecords,
        resetLatestCurrencyRateViewModel,
    } = latestCurrencyRatesViewModel;

    const onRefresh = () => {
        setRefreshing(true);
        refreshCurrencyRatesList();
    };


    React.useEffect(()=>{
        try{
            if(currencySliceStatus === "loading"){
                const toastMessage = netInfo.isInternetReachable
                    ? `Fetching latest currency rates via ${netInfo.type}...`
                    : `No internet connection on ${netInfo.type}! Please check your network.`;

                ToastAndroid.showWithGravity(
                    toastMessage,
                    ToastAndroid.SHORT,
                    ToastAndroid.CENTER,
                );
            }
        } catch (error){
            console.error(error);
        }

    }, [currencySliceStatus])

    // Toast for errors
    React.useEffect(() => {
        try{
            if (currencySliceError) {
                ToastAndroid.showWithGravity(
                    `Failed to fetch currency rates: ${currencySliceError}`,
                    ToastAndroid.SHORT,
                    ToastAndroid.CENTER
                );
            }
        } catch (error){
            console.error(error);
        }
    }, [currencySliceError]);

    const refreshCurrencyRatesList = React.useCallback(()=>{
        try{
            resetLatestCurrencyRateViewModel();
            refreshCurrencyRateRecords();
            setRefreshing(false);
        } catch (error){
            console.error(error);
        }
    }, [latestCurrencyRateDispatch])

    React.useEffect(()=>{
        refreshCurrencyRatesList();
    }, [])


    // @ts-ignore

    return(
        <>
            <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>}>
                <Appbar.Header mode={"small"} style={styles.appBar}>
                    <Appbar.Content title="Latest Rate(s)" color={"white"}/>
                    <Appbar.Action icon="refresh" onPress={onRefresh} color="white" size={28} />
                </Appbar.Header>

                {currencySliceStatus  === "loading" &&
                    <RenderLoadingFallBack />
                }

                {currencySliceError &&
                    <RenderErrorFallBack ErrorMessage={currencySliceError} />
                }

                {(currencySliceStatus  === "idle") &&
                    <FlashList
                        keyExtractor={(item) => item._id}
                        data={latestCurrencyRateRecords}
                        estimatedItemSize={80}
                        renderItem={RenderCurrencyRateCard}
                    />
                }



            </ScrollView>

        </>

    )
}

const styles = StyleSheet.create({
    appBar: {
        backgroundColor: '#A4C484'
    },

});

