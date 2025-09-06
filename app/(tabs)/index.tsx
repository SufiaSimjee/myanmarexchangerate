import React from "react";
import { View} from 'react-native';
import {AppRegistry} from 'react-native';


import {LatestCurrencyRatesList} from "@/app/views/currency_rates_components/LatestCurrencyRatesList";
import {useLatestCurrencyRatesViewModel} from "@/app/viewmodels/latestCurrencyRatesViewModel";







export default function HomeScreen() {
    const latestCurrencyRatesViewModel = useLatestCurrencyRatesViewModel();




    return (

        <View style={{ padding: 0 }}>
            <LatestCurrencyRatesList latestCurrencyRatesViewModel={latestCurrencyRatesViewModel} />
        </View>
    );
}



