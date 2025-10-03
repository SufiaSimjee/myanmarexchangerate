// @ts-nocheck

import React from 'react';
import {RefreshControl, ScrollView, StyleSheet} from 'react-native';

import { DataTable, } from 'react-native-paper';
import {FlashList} from "@shopify/flash-list";
import { fmtTime, reformatDateAsString} from '@/app/helpers/formatData';


import {RenderLoadingFallBack} from '../../status/LoadingView'
import {RenderErrorFallBack} from '../../status/ErrorView'


import {ScrollToTopBtn} from "@/app/views/status/ScrollToTopBtn";

import {vibrateOnSuccess} from "@/app/helpers/vibrate";

export interface PastRatesTableProps {
    data : object;
    sliceStatus: string;
    sliceError: string | null
}


// @ts-ignore
function RenderPastRate({ item }) {
    return (
        <DataTable.Row key={item?._id} style={styles.row}>
            <DataTable.Cell textStyle={styles.uploadedDateRow}>
                {reformatDateAsString(item?.uploadedDate)}
            </DataTable.Cell>
            <DataTable.Cell textStyle={styles.timeRow}>
                {fmtTime(item?.uploadedDate)}
            </DataTable.Cell>
            <DataTable.Cell textStyle={styles.buySellRow} numeric>
                {item?.buyRate?.toLocaleString('en-US')}
            </DataTable.Cell>
            <DataTable.Cell textStyle={styles.buySellRow} numeric>
                {item?.sellRate?.toLocaleString('en-US')}
            </DataTable.Cell>
        </DataTable.Row>
    );
}


export const PastRatesTable: React.FC<PastRatesTableProps> = ({ historicalRateRecords, sliceStatus, sliceError, refreshing, handleRefresh, totalPage, page, limit, handlePageChange }) =>{

    const data = React.useMemo(() => {
        try {
            return historicalRateRecords ?? []; // fallback if null/undefined
        } catch (error) {
            console.error("Error while preparing historical data:", error);
            return []; // safe fallback
        }
    }, [historicalRateRecords]);

    const flashListRef = React.useRef<FlashList>(null);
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
            if (flashListRef.current) {

                try{
                    vibrateOnSuccess();
                } catch (error: any) {
                    console.error(error?.message);
                }

                flashListRef.current.scrollToOffset({ offset: 0, animated: true });
            } else {
                console.error('FlashList ref is not set correctly!');
            }
        } catch (error) {
            console.error('Error in scrollToTop:', error);
        }
    }, []);


    // @ts-ignore
    return (
        <>
            <ScrollView horizontal={true} contentContainerStyle={styles.tableView}>

                {sliceStatus === 'loading' && (
                    <RenderLoadingFallBack/>
                )}

                {(sliceError !== null && sliceError !== "" && sliceError !== undefined) && (
                    <RenderErrorFallBack ErrorMessage={sliceError} />
                )}

                {sliceStatus === 'idle' && (
                    <DataTable style={styles.dataTable}>

                        <DataTable.Header style={styles.header}>
                            <DataTable.Title textStyle={styles.uploadedDateHeader}>
                                Uploaded Date
                            </DataTable.Title>
                            <DataTable.Title textStyle={styles.timeHeader}>
                                Time
                            </DataTable.Title>
                            <DataTable.Title textStyle={styles.buySellHeader} numeric>
                                Buy (MMK)
                            </DataTable.Title>
                            <DataTable.Title textStyle={styles.buySellHeader} numeric>
                                Sell (MMK)
                            </DataTable.Title>
                        </DataTable.Header>


                        <FlashList
                            data={data}
                            renderItem={RenderPastRate}
                            keyExtractor={(item) => item._id}
                            estimatedItemSize={250}
                            scrollEnabled={true}
                            ref={flashListRef}
                            onScroll={handleScroll}
                            showsHorizontalScrollIndicator={true}
                            refreshControl={
                                <RefreshControl
                                    refreshing={refreshing}
                                    onRefresh={handleRefresh}
                                />
                            }
                        />

                        {totalPage > 1 && (
                            <DataTable.Pagination
                                page={page}
                                numberOfPages={totalPage}
                                numberOfItemsPerPage={limit}
                                onPageChange={page => handlePageChange(page)}
                                label={`Currently on page ${page + 1} of ${totalPage}`}
                                showFastPaginationControls
                            />
                        )}


                    </DataTable>
                )}

            </ScrollView>
            <ScrollToTopBtn scrollRef={flashListRef} visible={isScrollToTopVisible} onPress={scrollToTop} />

        </>
    )

}


const styles = StyleSheet.create({
    dataTable:{
        overflowY: "hidden",
        overflow: "hidden",
        width: "100%",
        height: "100%",
    },

    tableView: {
        flexDirection: "row",
        flexWrap: "wrap",
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        alignContent: "flex-start",
        padding: 0,
        margin: 0
    },

    // Header styles
    header: {
        backgroundColor: "#f0f0f0",
    },
    uploadedDateHeader: {
        color: "#333",
        fontWeight: "bold",
        fontSize: 15,
        width: 130,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center"
    },
    timeHeader: {
        color: "#333",
        fontWeight: "bold",
        fontSize: 15,
        width: 120,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center"
    },
    buySellHeader: {
        color: "#333",
        fontWeight: "bold",
        fontSize: 15,
        width: 120,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center"
    },

    // Row styles
    row: {
        backgroundColor: "#fff", // white rows
    },

    uploadedDateRow: {
        color: "#000",
        fontSize: 18,
        width: 130,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center"
    },
    timeRow: {
        color: "#000",
        fontSize: 18,
        width: 120,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center"
    },
    buySellRow: {
        color: "#000",
        fontSize: 18,
        width: 120,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center"
    },
});

export default  PastRatesTable;