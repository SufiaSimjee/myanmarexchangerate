import React from "react";
import {
    SafeAreaView,
    SafeAreaProvider,
    SafeAreaInsetsContext,
    useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Text, Unspaced, View } from '@tamagui/core'


import {LatestCurrencyRatesList} from "@/components/LatestCurrencyRatesList";

export default function HomeScreen() {


    return (
        <View style={{ flex: 1, padding: 2 }}>
            <StatusBar style="dark" />
            <LatestCurrencyRatesList/>
        </View>

    );
}
