// @ts-nocheck

import React, {useState, useCallback, useEffect} from "react";
import {NativeScrollEvent, NativeSyntheticEvent, Platform, RefreshControl, ScrollView, StyleSheet, View} from "react-native";

import {Appbar, Button, Portal, SegmentedButtons, Snackbar} from "react-native-paper";
import { DatePickerModal } from "react-native-paper-dates";

import { PastRatesTable } from "@/app/views/historical_rates_components/HistoricalRateList";

import {
    reformatDateAsString,
    getOneMonthBeforeFromToday,
    getTodayDate, fmtDate
} from "@/app/helpers/formatData";

import {router} from "expo-router";
import {AppContext} from "@/app/_layout";
import ScrollToTopBtn from "@/app/views/status/ScrollToTopBtn";
import { HistoricalGraph } from "./HistoricalGraph";

import {RenderLoadingFallBack} from '../status/LoadingView';
import {RenderErrorFallBack} from '../status/ErrorView';


interface DatePickerProps {
    setStartDateString: (date: string) => void;
    setEndDateString: (date: string) => void;
}

interface HistoricalRateDialogProps {
    currency: string;
    historicalRatesViewModel: any;
}



export const DatePicker: React.FC<DatePickerProps> = ({ setStartDateString, setEndDateString }) => {
    const [range, setRange] = useState<{ startDate: Date; endDate: Date }>({
        startDate: getOneMonthBeforeFromToday() as Date,
        endDate: getTodayDate() as Date,
    });
    const [open, setOpen] = useState(false);

    const onDismiss = useCallback(() => setOpen(false), []);

    const onConfirm = useCallback(

        ({ startDate, endDate }: { startDate?: Date; endDate?: Date }) => {
            try{
                setOpen(false);
                if (startDate && endDate) {
                    setRange({ startDate, endDate });
                    setStartDateString(reformatDateAsString(startDate) as string);
                    setEndDateString(reformatDateAsString(endDate) as string);
                }
            } catch (error: any){
                console.log(error?.message)
            }
        },
        [setStartDateString, setEndDateString]
    );

    useEffect(() => {
        try{
            setStartDateString(reformatDateAsString(range.startDate) as string);
            setEndDateString(reformatDateAsString(range.endDate) as string);
        } catch (error: any) {
            console.log(error.message)
        }
    }, []);

    // @ts-ignore
    return (
        <View style={styles.datePickerContainer}>
            <Button
                mode="contained-tonal"
                onPress={() => setOpen(true)}
                buttonColor="#2E6F40"
                textColor="white"
                icon="calendar"
                style={styles.datePickerButton}
            >
                {fmtDate(range.startDate)} - {fmtDate(range.endDate)}
            </Button>

            <DatePickerModal
                locale="en-GB"
                mode="range"
                visible={open}
                onDismiss={onDismiss}
                saveLabel={"Select Date"}
                startDate={range.startDate}
                endDate={range.endDate}
                onConfirm={onConfirm}
                validRange={{
                    startDate: new Date(2025, 7, 27),
                    endDate: new Date(),
                    disabledDates: undefined,
                }}

            />
        </View>
    );
};



export const HistoricalRateDialog: React.FC<HistoricalRateDialogProps> = ({currency, historicalRatesViewModel}) => {
    const {
        sliceStatus,
        sliceError,
        startDateString,
        endDateString,
        setStartDateAsString,
        setEndDateAsString,
        historicalRateRecords,
        refreshHistoricalRateRecords,
        resetHistoricalRatesViewModel
    } = historicalRatesViewModel;

    // @ts-ignore
    const { netInfo } = React.useContext(AppContext);


    const retrieveHistoricalRateRecords= React.useCallback(()=>{
        if (currency && startDateString && endDateString) {
            setRefreshing(true);
            resetHistoricalRatesViewModel();
            refreshHistoricalRateRecords(currency, startDateString, endDateString, 0, 100);
            setRefreshing(false);
        }
    }, [currency, startDateString, endDateString])

    React.useEffect(() => {
        if (currency && startDateString && endDateString) {
            retrieveHistoricalRateRecords()
        }
    }, [currency, startDateString, endDateString]);

    const [refreshing, setRefreshing] = React.useState<boolean>(false);

    const [viewType, setViewType] = React.useState<string>("Table");

    const [snackBarVisible, setSnackBarVisibility] = React.useState<boolean>(false);
    const [snackBarMessage, setSnackBarMessage] = React.useState<string>("");

    const scrollRef = React.useRef<ScrollView>(null);
    const [isScrollToTopVisible, setScrollToTopVisibility] = React.useState<boolean>(false);

    const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
        const offsetY = e.nativeEvent.contentOffset.y;
        setScrollToTopVisibility(offsetY > 0);
    };


    React.useEffect(() => {
        try {
            if (sliceStatus === "loading") {
                const toastMessage = netInfo?.isInternetReachable
                    ? "Fetching historical exchange rates..."
                    : "Please check your network connection!";
                setSnackBarMessage(toastMessage);
                setSnackBarVisibility(true);
            }

            if (sliceStatus === "idle") {
                setSnackBarMessage("");
                setSnackBarVisibility(false);
            }

            if (sliceStatus === "failed") {
                setSnackBarMessage("Failed to load historical exchange rates.");
                setSnackBarVisibility(true);
            }
        } catch (error) {
            console.error("Error handling historicalRates status:", error);
        }
    }, [sliceStatus]);


    // Toast for errors
    React.useEffect(() => {
        try {
            if (sliceError) {
                setSnackBarMessage(sliceError)
                setSnackBarVisibility(true);
                console.log(sliceError)
            }
        } catch (error) {
            console.error(error);
        }
    }, [sliceError]);


    React.useEffect(() => {
        try {
            retrieveHistoricalRateRecords();
        } catch (error) {
            console.error(error);
        }
    }, [currency, startDateString, endDateString]);


    return (
        <>
            <ScrollView

                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={retrieveHistoricalRateRecords} />
                }
                ref={scrollRef}
                onScroll={handleScroll}
            >
                <Appbar.Header mode="small" style={styles.appBar}>
                    <Appbar.BackAction color="white" size={28} onPress={()=> router.dismiss()}/>
                    <Appbar.Content title={currency} color="white" />
                    <Appbar.Action icon="refresh" onPress={retrieveHistoricalRateRecords} color="white" size={28} />
                </Appbar.Header>

                <DatePicker
                    setStartDateString={setStartDateAsString}
                    setEndDateString={setEndDateAsString}
                />

                <View style={styles.viewSelectionContainer}>
                    <SegmentedButtons
                        style={styles.viewSelection}
                        value={viewType}
                        onValueChange={(value) => setViewType(value)}
                        buttons={[
                            {
                                value: 'Table',
                                label: 'Table',
                                checkedColor: 'white',
                                style: viewType === 'Table' ? styles.selectedButton : {}

                            },
                            {
                                value: 'Graph',
                                label: 'Graph',
                                checkedColor: 'white',
                                style: viewType === 'Graph' ? styles.selectedButton : {}
                            }
                        ]}
                    />

                </View>


                {sliceStatus === 'loading' && (
                    <RenderLoadingFallBack/>
                )}

                {sliceError && (
                    <RenderErrorFallBack ErrorMessage={sliceError} />
                )}

                {(viewType === "Table" && historicalRateRecords?.length > 0) && (
                    <PastRatesTable
                        sliceError={sliceError}
                        sliceStatus={sliceStatus}
                        data={historicalRateRecords}
                    />
                )}

                {(viewType === "Graph" && historicalRateRecords?.length > 0) && (
                    <HistoricalGraph
                        sliceError={sliceError}
                        sliceStatus={sliceStatus}
                        historicalRateRecords={historicalRateRecords}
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
};

const styles = StyleSheet.create({
    appBar: {
        backgroundColor: "#2E6F40",
    },

    datePickerContainer: {
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 10,
        marginTop: 6,
        marginBottom: 0,
        paddingBottom: 0
    },
    datePickerButton: {
        borderRadius: 4,
    },

    // @ts-ignore
    viewSelectionContainer: {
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
        })


    },

    selectedButton: {
        backgroundColor: '#147D6A',
    },

    unSelectedButton: {
        color: 'white',
    },

    viewSelection: {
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
});