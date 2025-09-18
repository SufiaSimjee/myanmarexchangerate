// @ts-nocheck

import React from "react";
import {StyleSheet} from "react-native";

import {Appbar} from "react-native-paper";

import {DatePicker} from "@/app/views/historical_rates_components/DatePicker";


import { PastRatesTable } from "@/app/views/historical_rates_components/HistoricalRateList";



import {router} from "expo-router";

import { HistoricalGraph } from "./HistoricalGraph";
import * as Haptics from "expo-haptics";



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
        historicalRateRecordsCount,
        setUploaderAsString,
        setSourceAsString,
        refreshHistoricalRateRecords,
        resetHistoricalRatesViewModel
    } = historicalRatesViewModel;

    const [skip, setSkip] = React.useState<number>(0);
    const [limit, setLimit] = React.useState<number>(100);

    const [currentPage, setCurrentPage] = React.useState<number>(0);
    const [totalPage, setTotalPage] = React.useState<number>(1);

    React.useEffect(() => {
        try {
            if (historicalRateRecordsCount > limit) {
                setTotalPage(Math.ceil(historicalRateRecordsCount / limit));
            } else {
                setTotalPage(1);
            }
        } catch (error) {
            console.error("Failed to update total page:", error);
        }
    }, [historicalRateRecordsCount, limit]);

    const changePage = React.useCallback((pageNumber) => {
        try {

            try{
                Haptics?.notificationAsync(
                    Haptics?.NotificationFeedbackType?.Success
                )
            } catch (error: any) {
                console.error(error?.message);
            }

            setCurrentPage((prevPage) => {
                if(pageNumber <= totalPage) {
                    const itemToSkip = Math.ceil(pageNumber * limit);
                    setSkip(itemToSkip);
                    return pageNumber;
                }
                return prevPage;
            });
        } catch (error) {
            console.error("Failed to change page:", error);
        }
    }, [limit, totalPage]);




    // @ts-ignore
    const [refreshing, setRefreshing] = React.useState<boolean>(false);

    const [viewType, setViewType] = React.useState<number>(0);


    const retrieveHistoricalRateRecords= React.useCallback(()=>{
        try{
            if (currency && startDateString && endDateString) {
                setRefreshing(true);
                resetHistoricalRatesViewModel();
                setSourceAsString(source);
                setUploaderAsString(uploader);
                refreshHistoricalRateRecords(currency, startDateString, endDateString, skip, limit);

                try{
                    Haptics?.notificationAsync(
                        Haptics?.NotificationFeedbackType?.Success
                    )
                } catch (error: any) {
                    console.error(error?.message);
                }

                setRefreshing(false);
            }
        } catch (error: any){
            console.error("Failed to refresh historical records", error?.message);
        }
    }, [currency, startDateString, endDateString, skip, limit]);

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
    }, [currency, startDateString, endDateString, uploader, source, retrieveHistoricalRateRecords]);


    const changeViewType = React.useCallback(()=>{
        try {
            try{
                Haptics?.notificationAsync(
                    Haptics?.NotificationFeedbackType?.Success
                )
            } catch (error: any) {
                console.error(error?.message);
            }

            if(viewType === 0){
                setViewType(1);
            }
            if (viewType === 1) {
                setViewType(0);
            }
        } catch (error) {
            console.error(error);
        }
    }, [viewType]);


    const goBack = React.useCallback(() => {
        try {

            try{
                Haptics?.notificationAsync(
                    Haptics?.NotificationFeedbackType?.Success
                )
            } catch (error: any) {
                console.error(error?.message);
            }

            router.dismiss();
        } catch (error) {
            console.error("Error dismissing the router:", error);
        }
    }, []);


    return (
        <>
            <Appbar.Header mode="small" style={styles.appBar}>
                <Appbar.BackAction color="white" size={28} onPress={()=> goBack()}/>
                <Appbar.Content title={currency} color="white" />

                <Appbar.Action icon={viewType === 0 ? "chart-line" : "table" } color="white" size={28} onPress={()=> changeViewType()}/>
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
                    skip={skip}
                    limit={limit}
                    page={currentPage}
                    totalPage={totalPage}
                    handlePageChange={changePage}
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

export default HistoricalRateDialog;