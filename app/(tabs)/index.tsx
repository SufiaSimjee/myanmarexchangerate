import React from "react";
import {StatusBar} from 'expo-status-bar';
import { View} from '@tamagui/core';


import {LatestCurrencyRatesList} from "@/app/ui_component/currency_rates_components/LatestCurrencyRatesList";
import {useLatestCurrencyRatesViewModel} from "@/app/viewmodels/latestCurrencyRatesViewModel";




export default function HomeScreen() {
    const latestCurrencyRatesViewModel = useLatestCurrencyRatesViewModel();


    return (
        <View style={{ flex: 1, padding: 0 }}>
            <StatusBar style="dark" />
            <LatestCurrencyRatesList latestCurrencyRatesViewModel={latestCurrencyRatesViewModel} />
        </View>

    );
}
