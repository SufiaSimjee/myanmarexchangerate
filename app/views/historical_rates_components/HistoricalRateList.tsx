// @ts-nocheck

import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';

import { DataTable, } from 'react-native-paper';
import {FlashList} from "@shopify/flash-list";
import { fmtTime, reformatDateAsString} from '@/app/helpers/formatData';



import {RenderLoadingFallBack} from '../../views/status/LoadingView'
import {RenderErrorFallBack} from '../../views/status/ErrorView'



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
                {item?.buyRate}
            </DataTable.Cell>
            <DataTable.Cell textStyle={styles.buySellRow} numeric>
                {item?.sellRate}
            </DataTable.Cell>
        </DataTable.Row>
    );
}


export const PastRatesTable: React.FC<PastRatesTableProps> = ({ data, sliceStatus, sliceError }) =>{


    // @ts-ignore
    return (
        <ScrollView horizontal={true} contentContainerStyle={styles.tableView}>

            {sliceStatus === 'loading' && (
                <RenderLoadingFallBack/>
            )}

            {sliceError && (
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
                        estimatedItemSize={50}
                        scrollEnabled={true}
                    />

                </DataTable>
            )}

        </ScrollView>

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
        alignContent: "center",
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
        alignItems: "center"
    },
    timeHeader: {
        color: "#333",
        fontWeight: "bold",
        fontSize: 15,
        width: 120,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center"
    },
    buySellHeader: {
        color: "#333",
        fontWeight: "bold",
        fontSize: 15,
        width: 120,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center"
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
        alignItems: "center"
    },
    timeRow: {
        color: "#000",
        fontSize: 18,
        width: 120,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center"
    },
    buySellRow: {
        color: "#000",
        fontSize: 18,
        width: 120,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center"
    },
});

