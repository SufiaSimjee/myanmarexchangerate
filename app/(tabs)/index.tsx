import React from "react";
import { View} from 'react-native';
import {AppRegistry} from "react-native";


import {LatestCurrencyRatesList} from "@/app/views/currency_rates_components/LatestCurrencyRatesList";
import {useLatestCurrencyRatesViewModel} from "@/app/viewmodels/latestCurrencyRatesViewModel";
import {useUploaderListViewModel} from "@/app/viewmodels/uploaderListViewModel";






export default function HomeScreen() {
    const latestCurrencyRatesViewModel = useLatestCurrencyRatesViewModel();
    const uploaderListViewModel = useUploaderListViewModel();


    return (

        <View style={{ padding: 0 }}>
            <LatestCurrencyRatesList latestCurrencyRatesViewModel={latestCurrencyRatesViewModel} uploaderListViewModel={uploaderListViewModel} />
        </View>
    );
}



