// @ts-nocheck
import React from "react";
import {ScrollView, StyleSheet, View, Platform, RefreshControl} from "react-native";
import CurrencyRateCard from "@/app/views/currency_rates_components/CurrencyRateCard";
import {Appbar, SegmentedButtons, Snackbar, Portal, Searchbar} from "react-native-paper";
import {RenderLoadingFallBack} from "@/app/views/status/LoadingView";
import {RenderErrorFallBack} from "@/app/views/status/ErrorView";
import {FlashList} from "@shopify/flash-list";
import {AppContext} from "@/app/_layout";
import {ScrollToTopBtn} from "@/app/views/status/ScrollToTopBtn";
export function LatestCurrencyRatesList({ latestCurrencyRatesViewModel, uploaderListViewModel }) {
    // @ts-ignore
    const { netInfo } = React.useContext(AppContext);

    const [refreshing, setRefreshing] = React.useState<boolean>(false);

    const [searchQuery, setSearchQuery] = React.useState('');
    const [searchResult, setSearchResult] = React.useState();



    const [snackBarVisible, setSnackBarVisibility] = React.useState<boolean>(false);
    const [snackBarMessage, setSnackBarMessage] = React.useState<string>("");

    const scrollRef = React.useRef<ScrollView>(null);
    const [isScrollToTopVisible, setScrollToTopVisibility] = React.useState<boolean>(false);

    const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
        const offsetY = e.nativeEvent.contentOffset.y;
        setScrollToTopVisibility(offsetY > 0);
    };

    const {
        sliceStatus: currencySliceStatus,
        sliceError: currencySliceError,
        latestCurrencyRateRecords,
        refreshCurrencyRateRecords,
        resetLatestCurrencyRateViewModel,
        latestCurrencyRateDispatch,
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

    const setSelectedSource = (source: string) => {
        try {
            uploaderListViewModel.setDefaultSource(source);
            refreshCurrencyRatesList();
        } catch (error) {
            console.error("Failed to set selected source:", error);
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
    function RenderCurrencyRateCard({ item }) {
        return (
            <>
                <CurrencyRateCard key={item?._id} currencyRate={item} />
            </>
        );
    }


    // @ts-ignore
    return (
        <>
            <ScrollView
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={refreshCurrencyRatesList} />
                }
                ref={scrollRef}
                onScroll={handleScroll}
            >
                <Appbar.Header mode="small" style={styles.appBar}>
                    <Appbar.Content title="Latest Rates" color="white" />
                    <Appbar.Action icon="refresh" onPress={refreshCurrencyRatesList} color="white" size={28} />
                </Appbar.Header>

                <View style={styles.sourceSelectionView}>
                    <SegmentedButtons
                        style={styles.sourceSelection}
                        value={uploaderListViewModel.defaultSource}
                        onValueChange={setSelectedSource}
                        buttons={[
                            {
                                value: 'Myanmar Market Price',
                                label: 'Market',
                                checkedColor: "white",
                                style: uploaderListViewModel.defaultSource === 'Myanmar Market Price' ? styles.selectedButton : {}
                            },
                            {
                                value: 'KBZ Bank',
                                label: 'Bank',
                                checkedColor: "white",
                                style: uploaderListViewModel.defaultSource === 'KBZ Bank' ? styles.selectedButton : {}

                            },
                            {
                                value: 'Central Bank of Myanmar',
                                label: 'CBM',
                                checkedColor: "white",
                                style: uploaderListViewModel.defaultSource === 'Central Bank of Myanmar' ? styles.selectedButton : {}

                            }
                        ]}
                    />
                </View>

                {(currencySliceStatus === "idle" && (currencySliceError === undefined || currencySliceError === null)) && (
                    <View style={styles.searchContainer}>
                        <Searchbar
                            iconColor="green"
                            style={styles.searchBar}
                            placeholder="Search"
                            onChangeText={setSearchQuery}
                            value={searchQuery}

                        />
                    </View>
                )}




                {currencySliceStatus === "loading" && <RenderLoadingFallBack />}

                {currencySliceError && <RenderErrorFallBack ErrorMessage={currencySliceError} />}

                {(searchResult?.length === 0 && currencySliceStatus === "idle") && (
                    <RenderErrorFallBack ErrorMessage={"No results found! Please try another currency code or name."} />
                )}

                {(currencySliceStatus === "idle" && searchResult?.length > 0) && (
                    <FlashList
                        keyExtractor={(item) => item?._id}
                        data={searchResult}
                        estimatedItemSize={100}
                        renderItem={({ item }) => <RenderCurrencyRateCard item={item} />}
                        scrollEnabled={true}
                    />
                )}

                <Portal>
                    <Snackbar
                        visible={snackBarVisible}
                        onDismiss={()=>{
                            console.log("Snack Bar Dismissed")
                        }}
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
            </ScrollView>
            <ScrollToTopBtn scrollRef={scrollRef} visible={isScrollToTopVisible} />
        </>
    );

}



const styles = StyleSheet.create({
    appBar: {
        backgroundColor: '#2E6F40',
    },

    searchContainer:{
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: 10,
        paddingRight: 10,
    },

    searchBar:{
        width: '100%',
        marginTop: 10,
        marginBottom: 10,

    },

    sourceSelectionView: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        ...Platform.select({
            web: {
                marginTop: '2vh',
                minWidth: '20vw',
                paddingLeft: '2vw',
                paddingRight: '2vw',
            },
            android: {
                marginTop: 12,
                minWidth: 100,
                paddingLeft: 10,
                paddingRight: 10,
            },
        }),
    },

    sourceSelection: {
        alignContent: 'center',
        ...Platform.select({
            web: {
                minWidth: '100%',
            },
            android: {
                minWidth: 100,
            },
        }),
    },

    selectedButton: {
        backgroundColor: '#147D6A',
    },

    unSelectedButton: {
        color: 'white',
    },
});

export default LatestCurrencyRatesList