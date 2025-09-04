// @ts-nocheck

import React, {Suspense} from "react";
import {RefreshControl, ToastAndroid} from 'react-native';
import { ScrollView, XStack, YStack, H2 } from "tamagui";

import CurrencyRateCard from "@/app/ui_component/currency_rates_components/CurrencyRateCard";
import {FlashList} from "@shopify/flash-list";









// @ts-ignore
function RenderCurrencyRateCard({item}){
    return (
        <XStack marginBottom="$3">
            <CurrencyRateCard currencyRate={item}/>
        </XStack>
    )
}

export function LatestCurrencyRatesList({latestCurrencyRatesViewModel}) {
    const [refreshing, setRefreshing] = React.useState(false);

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
            <ScrollView backgroundColor={"#fff"}
                        refreshControl={
                            <RefreshControl refreshing={refreshing}
                                            onRefresh={onRefresh} />
                        }
            >


                <XStack alignSelf="flex-start" width={"100%"} padding={0} margin={0}>
                    <YStack  width={"100%"}>
                        <H2 marginBottom="$3"> Latest Rates</H2>
                        <FlashList
                            keyExtractor={(item) => item._id}
                            data={latestCurrencyRateRecords}
                            estimatedItemSize={80}
                            renderItem={RenderCurrencyRateCard}
                        />
                    </YStack>
                </XStack>


            </ScrollView>

        </>

    )
}