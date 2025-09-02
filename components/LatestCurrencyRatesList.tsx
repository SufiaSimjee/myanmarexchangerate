// @ts-nocheck

import React from "react";
import {RefreshControl, ToastAndroid} from 'react-native';
import { ScrollView, XStack, YStack, H2 } from "tamagui";


import {useLatestCurrencyRatesViewModel} from "@/viewmodels/latestCurrencyRatesViewModel";
import CurrencyRateCard from "@/components/CurrencyRateCard";
import {FlashList} from "@shopify/flash-list";







// @ts-ignore
function RenderCurrencyRateCard({item}){
    return (
        <XStack marginBottom="$3">
            <CurrencyRateCard currencyRate={item}/>
        </XStack>
    )
}

export function LatestCurrencyRatesList() {
    const [refreshing, setRefreshing] = React.useState(false);


    const onRefresh = () => {
        setRefreshing(true);
        refreshCurrencyRatesList();
    };

    const {
        sliceStatus: currencySliceStatus,
        sliceError: currencySliceError,
        latestCurrencyRateRecords,
        latestCurrencyRateDispatch,
        refreshCurrencyRateRecords,
        resetLatestCurrencyRateViewModel,
    } = useLatestCurrencyRatesViewModel();

    React.useEffect(()=>{
        try{
            if(currencySliceStatus === "loading"){
                ToastAndroid.showWithGravity(
                    'Fetching latest currency rates...',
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
            <ScrollView backgroundColor="$background"
                        refreshControl={
                            <RefreshControl refreshing={refreshing}
                                            onRefresh={onRefresh} />
                        }
            >
                <YStack alignSelf="flex-start" width={"100%"} padding={0} margin={0}>
                    <H2 marginBottom="$3"> Latest Rates</H2>
                    <FlashList
                        keyExtractor={(item) => item._id}
                        data={latestCurrencyRateRecords}
                        estimatedItemSize={80}
                        renderItem={RenderCurrencyRateCard}
                    />
                </YStack>

            </ScrollView>

        </>

    )
}