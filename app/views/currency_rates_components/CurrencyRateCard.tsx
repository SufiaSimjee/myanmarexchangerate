// @ts-nocheck

import React from "react";
import {View, StyleSheet, Platform} from 'react-native';

import {Text, Card, Divider, Button} from "react-native-paper";
import { CurrencyRateResponseDTO } from "@/app/api/dto/CurrencyRateResponseDTO";
import {fmtDateTime} from "@/app/helpers/formatData";
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { router } from 'expo-router';
import {vibrateOnSuccess} from "@/app/helpers/vibrate";



function getFlagEmojiFromCurrencyCode(currencyCode: string): string {
    try{
        const map: Record<string, string> = {
            // Regional mappings
            NOK: 'NO', // Norway
            KES: 'KE', // Kenya
            NPR: 'NP', // Nepal
            LKR: 'LK', // Sri Lanka
            SAR: 'SA', // Saudi Arabia
            CAD: 'CA', // Canada
            PKR: 'PK', // Pakistan
            KWD: 'KW', // Kuwait
            KHR: 'KH', // Cambodia
            HKD: 'HK', // Hong Kong
            BDT: 'BD', // Bangladesh
            CZK: 'CZ', // Czech Republic
            PHP: 'PH', // Philippines
            IDR: 'ID', // Indonesia
            NZD: 'NZ', // New Zealand
            RUB: 'RU', // Russia
            LAK: 'LA', // Laos
            MMK: 'MM', // Myanmar
            USD: 'US',
            EUR: 'EU',
            GBP: 'GB',
            JPY: 'JP',
            INR: 'IN',
            CNY: 'CN',
            AUD: 'AU',
            SEK: 'SE', // Swedish Krona 🇸🇪
            RSD: 'RS', // Serbian Dinar 🇷🇸
            EGP: 'EG', // Egyptian Pound 🇪🇬
            CHF: 'CH', // Swiss Franc 🇨🇭
            BRL: 'BR', // Brazilian Real 🇧🇷
            DKK: 'DK', // Danish Krone 🇩🇰
            BND: 'BN', // Brunei Dollar 🇧🇳
            VND: 'VN', // Vietnamese Dong 🇻🇳
            ZAR: 'ZA', // South African Rand 🇿🇦
        };

        const countryCode = map[currencyCode.toUpperCase()];
        if (!countryCode) return '💱'; // Default emoji

        // Convert country code to regional indicator symbols
        const codePoints = [...countryCode.toUpperCase()]
            .map(c => 0x1f1e6 + c.charCodeAt(0) - 65);
        return String.fromCodePoint(...codePoints);
    } catch (error) {
        console.error(error);
        return '💱';
    }

}


function renderRateChange(change?: string | number) {
    if (!change || change.toString() === "0" || change.toString() === "0.00" || change.toString() === "0.00%") {
        return <Text variant="bodyLarge" style={styles.noRateChange}>(No Change)</Text>;
    }

    const isNegative = change.toString().includes("-");
    const iconName = isNegative ? 'arrow-down' : 'arrow-up';
    const iconColor = isNegative ? styles.negativeRateChange.color : styles.positiveRateChange.color;




    return (
        <View style={styles.changeContainer}>
            <MaterialCommunityIcons
                name={iconName}
                size={16}
                color={iconColor}
                style={styles.icon}
            />
            <Text
                variant="bodyLarge"
                style={isNegative ? styles.negativeRateChange : styles.positiveRateChange}
            >
                {change}
            </Text>
        </View>

    );
}

export default function CurrencyRateCard({ currencyRate }: { currencyRate?: CurrencyRateResponseDTO }) {

    const data = currencyRate;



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
                            <Text variant="headlineMedium">{data.buyRate}</Text>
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
                            <Text variant="headlineMedium">{data.sellRate}</Text>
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

    changeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 4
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
