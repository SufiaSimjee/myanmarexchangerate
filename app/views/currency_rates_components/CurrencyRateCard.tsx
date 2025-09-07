// @ts-nocheck

import React from "react";
import { View, StyleSheet, Platform } from 'react-native';

import {Text, Card, Divider, Button} from "react-native-paper";
import { CurrencyRateResponseDTO } from "@/app/api/dto/CurrencyRateResponseDTO";
import {fmtDateTime} from "@/app/helpers/formatData";



function renderRateChange(change?: string | number) {
    if (!change || change.toString() === "0" || change.toString() === "0.00" || change.toString() === "0.00%") {
        return <Text variant="bodyLarge" style={styles.noRateChange}>(No Change)</Text>;
    }

    const isNegative = change.toString().includes("-");
    return (
        <Text variant="bodyLarge"  style={isNegative ? styles.negativeRateChange: styles.positiveRateChange}>
            ({change})
        </Text>
    );
}

export default function CurrencyRateCard({ currencyRate }: { currencyRate?: CurrencyRateResponseDTO }) {
    const data = currencyRate;
    const shouldShowViewHistory = false;

    const LeftContent = _ => <Text variant={"displayLarge"}>{data.currencyIcon} </Text>



    return (
        <Card id={data._id} style={styles.card} mode={"elevated"} elevation={5}>
            {/* Header */}
            <Card.Title leftStyle={Platform.OS === 'web' ? { marginRight: 35 } : undefined} title={data.currencyCode} titleVariant={"titleLarge"} subtitle={data.currencyName} subtitleVariant={"labelLarge"} left={LeftContent} />

            <Card.Content>

                {/* Buy Rate */}
                <View style={styles.content}>
                    <Text variant="headlineSmall">Buy</Text>
                    <View style={styles.centered}>
                        <Text variant="headlineMedium">{data.buyRate} <Text variant="labelLarge">MMK</Text> </Text>
                        {renderRateChange(data?.percentageChange?.buyRateChangeInPercentage)}
                    </View>
                </View>

                {/* Sell Rate */}
                <View style={styles.content}>
                    <Text variant="headlineSmall">Sell</Text>
                    <View style={styles.centered}>
                        <Text variant="headlineMedium">{data.sellRate} <Text variant="labelLarge">MMK</Text> </Text>
                        {renderRateChange(data?.percentageChange?.sellRateChangeInPercentage)}
                    </View>
                </View>

                <Divider />

                {/* Footer */}
                <View style={styles.footer}>
                    <Text variant="labelLarge">{data.source}</Text>
                    <Text variant="labelLarge">{fmtDateTime(data.uploadedDate)}</Text>
                </View>
            </Card.Content>


            {shouldShowViewHistory && (
                <Card.Actions>
                    <Button
                        mode="elevated"
                        buttonColor={styles.viewHistoryButton.buttonColor}
                        style={styles.viewHistoryButton}
                        textColor={styles.viewHistoryButton.textColor}
                    >
                        View History
                    </Button>
                </Card.Actions>
            )}


        </Card>
    );
}


const styles = StyleSheet.create({
    card:{
        backgroundColor: "#F7F2EE",
        paddingRight: 5,
        paddingLeft: 5,
        paddingTop: 5,
        paddingBottom: 5,
        margin: 10
    },

    negativeRateChange:{
        color:"red",
    },

    positiveRateChange:{
        color:"green",
    },

    noRateChange: {
        color: "grey",
    },

    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },


    centered: {
        alignItems: 'center',
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },

    viewHistoryButton: {
        textColor: "white",
        buttonColor: "#84A4C4"
    }

});
