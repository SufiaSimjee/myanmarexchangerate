// @ts-nocheck

import React from "react";
import {StyleSheet} from "react-native";

import {Appbar} from "react-native-paper";

import {DatePicker} from "@/app/views/historical_rates_components/DatePicker";

import {
    TabsProvider,
    Tabs,
    TabScreen,
} from 'react-native-paper-tabs';

import { PastRatesTable } from "@/app/views/historical_rates_components/HistoricalRateList";



import {router} from "expo-router";

import { HistoricalGraph } from "./HistoricalGraph";
import {setUploader} from "@/app/models/historicalRateSlice";



interface HistoricalRateDialogProps {
    currency: string;
    uploader: string;
    source: string;
    historicalRatesViewModel: any;
}






export const HistoricalRateDialog: React.FC<HistoricalRateDialogProps> = ({currency, source, uploader, historicalRatesViewModel}) => {
    const {
        sliceStatus,
        sliceError,
        startDateString,
        endDateString,
        setStartDateAsString,
        setEndDateAsString,
        historicalRateRecords,
        setUploaderAsString,
        setSourceAsString,
        refreshHistoricalRateRecords,
        resetHistoricalRatesViewModel
    } = historicalRatesViewModel;

    // @ts-ignore
    const [refreshing, setRefreshing] = React.useState<boolean>(false);

    const [viewType, setViewType] = React.useState<number>(0);


    const retrieveHistoricalRateRecords= React.useCallback(()=>{
        if (currency && startDateString && endDateString) {
            setRefreshing(true);
            resetHistoricalRatesViewModel();
            setSourceAsString(source);
            setUploaderAsString(uploader);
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
    }, [currency, startDateString, endDateString, uploader, source]);


    return (
        <>
            <Appbar.Header mode="small" style={styles.appBar}>
                <Appbar.BackAction color="white" size={28} onPress={()=> router.dismiss()}/>
                <Appbar.Content title={currency} color="white" />

                <Appbar.Action icon={"chart-line"} color="white" size={28} onPress={()=> setViewType(1)}/>
            </Appbar.Header>

            <DatePicker
                setStartDateString={setStartDateAsString}
                setEndDateString={setEndDateAsString}
            />

            {viewType === 0 && (
                <PastRatesTable
                    sliceError={sliceError}
                    sliceStatus={sliceStatus}
                    data={historicalRateRecords}
                    refreshing={refreshing}
                    handleRefresh={retrieveHistoricalRateRecords}
                />
            )}

            {viewType === 1 && (
                <HistoricalGraph
                    sliceError={sliceError}
                    sliceStatus={sliceStatus}
                    historicalRateRecords={historicalRateRecords}
                    refreshing={refreshing}
                    handleRefresh={retrieveHistoricalRateRecords}

                />
            )}
        </>


    );
};

const styles = StyleSheet.create({
    appBar: {
        backgroundColor: "#2E6F40",
    }
});