// @ts-nocheck

import React from "react";
import {View, StyleSheet, Platform} from 'react-native';

import {Text, Card, Divider, Button} from "react-native-paper";
import { CurrencyRateResponseDTO } from "@/app/api/dto/CurrencyRateResponseDTO";
import {fmtDateTime} from "@/app/helpers/formatData";
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { router } from 'expo-router';
import {vibrateOnSuccess} from "@/app/helpers/vibrate";

import {getFlagEmojiFromCurrencyCode} from '@/app/helpers/currencyFlag'
import {renderRateChange} from '@/app/views/currency_rates_components/sub_components/RateChangeDisplay'

export default function CurrencyRateCard({ currencyRate }: { currencyRate?: CurrencyRateResponseDTO }) {

    const data = React.useMemo(() => {
        try {
            return currencyRate ?? []; // fallback to empty array if undefined/null
        } catch (error) {
            console.error("Error while preparing data:", error);
            return []; // safe fallback
        }
    }, [currencyRate]);


    const handleNavigateToPastRates = React.useCallback(
        (data: { currencyCode: string; source: string; uploadedBy: string }) => {
            try {

                try{
                    vibrateOnSuccess();
                } catch (error: any) {
                    console.error(error?.message);
                }


                router.push(
                    `/(PastRateScreen)?currencyCode=${data.currencyCode}&source=${data.source}&uploader=${data.uploadedBy}`
                );
            } catch (error) {
                console.error('Navigation failed:', error);
            }
        },
        []
    );

    const LeftContent = _ =>
        <Text variant={"displayMedium"}>
        {data.currencyIcon === "" ? getFlagEmojiFromCurrencyCode(data.currencyCode) : data.currencyIcon}
        </Text>;

    const sourceIconName = data.source?.toLowerCase().includes('bank')
        ? 'bank-outline'
        : 'chart-line';

    return (
        <Card id={data._id} style={styles.card} mode={"elevated"} elevation={5}>
            {/* Header */}
            <Card.Title leftStyle={Platform.OS === 'web' ? { marginRight: 18 } : undefined} title={data.currencyCode} titleVariant={"titleLarge"} subtitle={data.currencyName} subtitleVariant={"labelLarge"} left={LeftContent} />

            <Card.Content>

                {/* Buy Rate */}
                <View style={styles.content}>
                    <Text variant="headlineSmall">Buy</Text>
                    <View style={styles.centered}>
                        <View style={styles.rateContainer}>
                            <Text variant="headlineMedium">{data.buyRate?.toLocaleString('en-US')}</Text>
                            <Text variant="labelLarge" style={styles.currencyText}>MMK</Text>
                        </View>

                        {renderRateChange(data?.percentageChange?.buyRateChange)}
                    </View>
                </View>

                {/* Sell Rate */}
                <View style={styles.content}>
                    <Text variant="headlineSmall">Sell</Text>
                    <View style={styles.centered}>
                        <View style={styles.rateContainer}>
                            <Text variant="headlineMedium">{data.sellRate?.toLocaleString('en-US')}</Text>
                            <Text variant="labelLarge" style={styles.currencyText}>MMK</Text>
                        </View>

                        {renderRateChange(data?.percentageChange?.sellRateChange)}
                    </View>
                </View>

                <Divider />

                {/* Footer */}
                <View style={styles.footer}>
                    <View style={styles.sourceContainer}>
                        <MaterialCommunityIcons
                            name={sourceIconName}
                            size={16}
                            color="gray"
                            style={styles.icon}
                        />
                        <Text variant="labelLarge">{data.source}</Text>
                    </View>

                    <View style={styles.dateContainer}>
                        <MaterialCommunityIcons
                            name="clock-outline"
                            size={16}
                            color="gray"
                            style={styles.icon}
                        />
                        <Text variant="labelLarge">{fmtDateTime(data.uploadedDate)}</Text>
                    </View>

                </View>
            </Card.Content>


            <Card.Actions>
                <Button
                    mode="elevated"
                    onPress={() => handleNavigateToPastRates(data)}
                    buttonColor={styles.viewHistoryButton.buttonColor}
                    style={styles.viewHistoryButton}
                    textColor={styles.viewHistoryButton.textColor}
                >
                    View History
                </Button>
            </Card.Actions>
        </Card>
    );
}


const styles = StyleSheet.create({

    card:{
        backgroundColor: "#F7F2EE",
        paddingRight: 2,
        paddingLeft: 2,
        paddingTop: 3,
        paddingBottom: 3,
        marginTop: 6,
        marginBottom: 6,
        alignSelf: "center",
        width: "96%"
    },



    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        flexWrap: 'wrap',
        gap: 4
    },


    centered: {
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 4
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
        flexWrap: 'wrap',
        gap: 4
    },


    viewHistoryButton: {
        textColor: "white",
        buttonColor: "green"
    },


    icon: {
        marginRight: 1,
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 4
    },

    sourceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 4
    },

    rateContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 2,
        flexWrap: 'wrap'
    },

    currencyText: {
        marginLeft: 4,
        flexWrap: 'wrap',
        gap: 4
    },

});
