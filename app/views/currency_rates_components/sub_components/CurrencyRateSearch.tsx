// @ts-nocheck

import React from 'react';
import {StyleSheet, RefreshControl, ScrollView} from 'react-native';
import { Searchbar} from 'react-native-paper';
import { FlashList } from '@shopify/flash-list';

import {ScrollToTopBtn} from "@/app/views/status/ScrollToTopBtn";

import {RenderLoadingFallBack} from "@/app/views/status/LoadingView";
import {RenderErrorFallBack} from "@/app/views/status/ErrorView";
import CurrencyRateCard from "@/app/views/currency_rates_components/sub_components/CurrencyRateCard";

import RemittanceRateCard from "@/app/views/currency_rates_components/sub_components/RemittanceRateCard";

import {vibrateOnSuccess} from "@/app/helpers/vibrate";

interface CurrencyRateSearchProps {
    currencySliceStatus: 'idle' | 'loading' | 'error';
    currencySliceError: string | undefined | null;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    searchResult: object[];
    refreshing: boolean;
    handleRefresh : () => void;
}

export const CurrencyRateSearch: React.FC<CurrencyRateSearchProps> = ({
                                                                   isRemittance,
                                                                   currencySliceStatus,
                                                                   currencySliceError,
                                                                   searchQuery,
                                                                   setSearchQuery,
                                                                   searchResult,
                                                                   refreshing,
                                                                   handleRefresh,
                                                               }) => {



    const scrollViewRef = React.useRef<ScrollView>(null);

    const [isScrollToTopVisible, setScrollToTopVisibility] = React.useState<boolean>(false);


    const handleScroll = React.useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
        try {
            const offsetY = e.nativeEvent.contentOffset.y;
            setScrollToTopVisibility(offsetY > 0); // Show the button when scrolled down
        } catch (error) {
            console.error("Error in handleScroll:", error);
        }
    }, []);

    const scrollToTop = React.useCallback(() => {
        try {
            if (scrollViewRef.current) {

                try{
                    vibrateOnSuccess();
                } catch (error: any) {
                    console.error(error?.message);
                }

                scrollViewRef.current?.scrollTo({ y: 0 });
            } else {
                console.error('FlashList ref is not set correctly!');
            }
        } catch (error) {
            console.error('Error in scrollToTop:', error);
        }
    }, []);

    const RenderCurrencyRateCard = React.useCallback(({ item }) => {
        try {
            if (!isRemittance){
                return (
                    <>
                        <CurrencyRateCard key={item?._id} currencyRate={item} />
                    </>
                );
            } else {

                return (
                    <>
                        <RemittanceRateCard key={item?._id} currencyRate={item} />
                    </>
                )

            }

        } catch (error) {
            console.error("Error rendering CurrencyRateCard:", error);
            return null; // Fallback UI if there's an error
        }
    }, [isRemittance]);

    React.useEffect(() => {
        try {
            const interval = setInterval(()=>{
                try {
                    console.log("refreshing based on interval!")
                    handleRefresh()
                } catch (error) {
                    console.error("Error calling handleRefresh based on interval:", error);
                }
            }, 10800000);

            return () => clearInterval(interval);
        } catch (error) {
            console.error("Error refreshing based on interval:", error);
            return null; // Fallback UI if there's an error
        }
    }, []);

    return (
        <>
        <ScrollView
            scrollEnabled={true}
            horizontal={false}
            ref={scrollViewRef}
            onScroll={handleScroll}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={handleRefresh}
                />
            }
        >
            {(currencySliceStatus === "idle") && (

                    <Searchbar
                        iconColor="green"
                        style={styles.searchBar}
                        placeholder="Search"
                        onChangeText={setSearchQuery}
                        value={searchQuery}
                    />

            )}




            {currencySliceStatus === "loading" && <RenderLoadingFallBack />}

            {(currencySliceStatus === "failed" && currencySliceError) && <RenderErrorFallBack ErrorMessage={currencySliceError} />}

            {(searchResult?.length < 1 && currencySliceStatus === "idle" && searchQuery !== "") && (
                <RenderErrorFallBack ErrorMessage={"No results found! Please try another currency code or name."} />
            )}

            {(currencySliceStatus === "idle" && searchResult?.length > 0) && (
                    <FlashList
                        keyExtractor={(item) => item?._id}
                        data={searchResult}
                        estimatedItemSize={400}
                        renderItem={({ item }) => <RenderCurrencyRateCard item={item} />}
                    />
            )}


        </ScrollView>
    <ScrollToTopBtn scrollRef={scrollViewRef} visible={isScrollToTopVisible} onPress={scrollToTop} />
        </>

);
};

const styles = StyleSheet.create({
    searchBar:{
        marginTop: 12,
        marginBottom: 6,
        alignSelf: "center",
        width: "96%"

    },

});

export default CurrencyRateSearch;
