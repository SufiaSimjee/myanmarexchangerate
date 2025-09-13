// @ts-nocheck

import React, {useState, useCallback, useEffect} from "react";
import { Platform, StyleSheet, View} from "react-native";

import {Appbar, Button} from "react-native-paper";
import { DatePickerModal } from "react-native-paper-dates";

import {
    TabsProvider,
    Tabs,
    TabScreen,
} from 'react-native-paper-tabs';

import { PastRatesTable } from "@/app/views/historical_rates_components/HistoricalRateList";

import {
    reformatDateAsString,
    getOneMonthBeforeFromToday,
    getTodayDate, fmtDate
} from "@/app/helpers/formatData";

import {router} from "expo-router";

import { HistoricalGraph } from "./HistoricalGraph";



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
    const [refreshing, setRefreshing] = React.useState<boolean>(false);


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








    React.useEffect(() => {
        try {
            retrieveHistoricalRateRecords();
        } catch (error) {
            console.error(error);
        }
    }, [currency, startDateString, endDateString]);


    return (
        <>
                <Appbar.Header mode="small" style={styles.appBar}>
                    <Appbar.BackAction color="white" size={28} onPress={()=> router.dismiss()}/>
                    <Appbar.Content title={currency} color="white" />
                </Appbar.Header>

            <TabsProvider
                defaultIndex={0}
            >
                <Tabs
                    disableSwipe={false}
                >
                    <TabScreen label="Table">
                        <>
                            <DatePicker
                                setStartDateString={setStartDateAsString}
                                setEndDateString={setEndDateAsString}
                            />
                            <PastRatesTable
                                sliceError={sliceError}
                                sliceStatus={sliceStatus}
                                data={historicalRateRecords}
                            />
                        </>

                    </TabScreen>

                    <TabScreen label="Graph">
                        <>
                            <DatePicker
                                setStartDateString={setStartDateAsString}
                                setEndDateString={setEndDateAsString}
                            />
                            <HistoricalGraph
                                sliceError={sliceError}
                                sliceStatus={sliceStatus}
                                historicalRateRecords={historicalRateRecords}
                            />
                        </>
                    </TabScreen>
                </Tabs>
            </TabsProvider>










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