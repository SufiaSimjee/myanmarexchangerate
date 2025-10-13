// @ts-nocheck

import React, { useState } from "react";
import { reformatDateAsString, pickSixElement} from "@/app/helpers/formatData";
import {Dimensions, ScrollView, StyleSheet, View, RefreshControl} from "react-native";
import {LineChart} from "react-native-chart-kit";
import {RenderLoadingFallBack} from "@/app/views/status/LoadingView";
import {RenderErrorFallBack} from "@/app/views/status/ErrorView";

import { Menu, Button } from "react-native-paper";
import {vibrateOnSuccess} from "@/app/helpers/vibrate";





const BuySellMenu = ({selected,setSelected }) => {
    const [visible, setVisible] = useState(false);

    const openMenu = React.useCallback(() => {
        try {
            try{
                vibrateOnSuccess();
            } catch (error: any) {
                console.error(error?.message);
            }

            setVisible(true);
        } catch (error) {
            console.error("Error opening menu:", error);
        }
    }, []);

    const closeMenu = React.useCallback(() => {
        try {
            try{
                vibrateOnSuccess();
            } catch (error: any) {
                console.error(error?.message);
            }

            setVisible(false);
        } catch (error) {
            console.error("Error closing menu:", error);
        }
    }, []);

    const handleSelect = (value: string) => {
        try {
            setSelected(value);
            closeMenu();
        } catch (error) {
            console.error("Error selecting menu value:", error);
        }
    };



    return (
            <View style={{ flexDirection: "row", justifyContent: "center", margin: 10 }}>
                <Menu
                    visible={visible}
                    onDismiss={closeMenu}
                    anchor={
                        <Button
                            icon="menu-down"
                            mode="outlined"
                            onPress={openMenu}
                        >
                            {selected}
                        </Button>

                    }
                >
                    <Menu.Item onPress={() => handleSelect("Buy Rate")} title="Buy Rate" />
                    <Menu.Item onPress={() => handleSelect("Sell Rate")} title="Sell Rate" />
                </Menu>
            </View>
    );
};

// @ts-ignore
export const HistoricalGraph = ({ historicalRateRecords, sliceStatus, sliceError, refreshing, handleRefresh }) => {

    const data = React.useMemo(() => {
        try {
            return historicalRateRecords ?? []; // fallback if null/undefined
        } catch (error) {
            console.error("Error while preparing historical data:", error);
            return []; // safe fallback
        }
    }, [historicalRateRecords]);


    const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

    const [selected, setSelected] = useState("Buy Rate");

    const tableData = React.useMemo(() => {
        try{
            if (sliceStatus === "idle") {
                return data ? pickSixElement(data as object[], true) : [];
            } else {
                return [];
            }
        } catch(error){
            console.error(error.message);
            return [];
        }
    }, [data, sliceStatus]);




    const chartData = React.useMemo(() => {
        try{
            if (!data || !tableData) {return { labels: [], datasets: [], legend: [] }}

            const labels = tableData.map(item => reformatDateAsString(item?.uploadedDate));
            const datasetData = selected === "Buy Rate" ? tableData.map(item => item?.buyRate ?? 0) : tableData.map(item => item?.sellRate ?? 0);

            return {
                labels: labels,
                datasets: [
                    {
                        data: datasetData,
                        color: (opacity = 1) => `rgba(0, 128, 0, ${opacity})`, // green line
                        strokeWidth: 2, // optional
                    }
                ]
            };
        } catch(error){
            console.error(error);
            return { labels: [], datasets: [], legend: [] };
        }



    }, [data, selected]);


    const chartConfig = {
        backgroundGradientFrom: "white",
        backgroundGradientFromOpacity: 0,
        backgroundGradientTo: "white",
        backgroundGradientToOpacity: 0.5,
        color: (opacity = 1) => `rgba(0, 128, 0, ${opacity})`,
        labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        strokeWidth: 2, // line thickness
        barPercentage: 0.5,
        useShadowColorFromDataset: false,
        propsForLabels: {
            fontSize: 16,
        },

    };


    const chartWidth = React.useMemo(() => {
        try{
            if (chartData) {
                return Math.max(screenWidth, chartData.labels.length * 150);
            }
            return screenWidth;
        } catch (error) {
            console.error(error);
            return screenWidth;
        }
    }, [chartData, screenWidth]);

    const chartHeight = React.useMemo(() => {
        try{
            if (chartData) {
                return Math.max(screenHeight, chartData.labels.length * 48);
            }
            return screenHeight;
        } catch (error) {
            console.error(error);
            return screenHeight;
        }
    }, [chartData, screenHeight]);

    const segments = React.useMemo(() => {
        try {
            if (!data || data?.length === 0) {
                return 4;
            }

            // Count unique
            const uniqueRates =  selected === "Buy Rate" ? new Set(data.map(item => item?.buyRate ?? 0)) : new Set(data.map(item => item?.sellRate ?? 0));


            // Calculate segments: divide unique count by 2
            let result = Math.ceil(uniqueRates.size / 1.5);

            if (result < 3) {
                return 2;
            }

            return result;
        } catch (error) {
            console.error("Error calculating segments:", error);
            return 4;
        }
    }, [data, selected]);

    return (
        <>
            {sliceStatus === 'loading' && (
                <RenderLoadingFallBack/>
            )}

            {(sliceError !== null && sliceError !== "" && sliceError !== undefined) && (
                <RenderErrorFallBack ErrorMessage={sliceError} />
            )}

            {sliceStatus === 'idle' && (
                <>
                    <View style={styles.legendContainer}>
                        <BuySellMenu selected={selected} setSelected={setSelected} />
                    </View>

                    <ScrollView
                        horizontal={false}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={handleRefresh}
                            />
                        }
                    >
                        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} >
                            <LineChart
                                data={chartData}
                                width={chartWidth}
                                height={chartHeight}
                                chartConfig={chartConfig}
                                yLabelsOffset={1}
                                xLabelsOffset={1}
                                horizontalLabelRotation={0}
                                segments={segments}
                                fromZero={segments < 4}
                                formatYLabel={(yValue) => {
                                    try{
                                        if(data){
                                            const num = Number(yValue);
                                            const currency = data?.[0]?.currencyCode ?? "";

                                            const integerCurrencies = ["USD", "SGD", "EUR", "GBP", "CNY", "MYR", "NZD", "TWD", "MOP", "CAD", "HKD", "AUD", "AED", "16PEYE", "15PEYE", "NEW16PEYE", "NEW15PEYE"];

                                            if (integerCurrencies.includes(currency)) {
                                                return num.toFixed(0);
                                            }

                                            return num.toString();
                                        }
                                        return yValue;
                                    } catch (error) {
                                        console.error(error);
                                        return yValue;
                                    }

                                }}


                                style={{
                                    marginLeft: 10,
                                    marginRight: 10,
                                }}
                            />
                        </ScrollView>
                    </ScrollView>


                </>

            )}
        </>

    );
};
const styles = StyleSheet.create({


    legendContainer: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
        margin: 0,
        padding: 0,
        marginBottom: 10,
        backgroundColor: "transparent",
        alignSelf: "center"
    },
    legendText: {
        fontSize: 14,
        marginLeft: 6, // space between icon and text
    },
    legendLine: {
        width: 24,       // length of the line
        height: 3,       // thickness of the line
        backgroundColor: "green",
        borderRadius: 1, // slightly rounded edges
    },

});

export default HistoricalGraph;