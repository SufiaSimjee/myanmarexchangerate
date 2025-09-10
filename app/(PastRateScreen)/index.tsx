import React from "react";

import {HistoricalRateDialog} from '../views/historical_rates_components/HistoricalRateDialog'
import {useLocalSearchParams} from "expo-router";

import {useHistoricalRatesViewModel} from "@/app/viewmodels/historicalRatesViewModel";

export default function PastRateScreen() {
    const historicalRatesViewModel = useHistoricalRatesViewModel();
    const {currencyCode} = useLocalSearchParams();

    const code = typeof currencyCode === 'string' ? currencyCode : "";


    return (
        <>
            <HistoricalRateDialog currency={code} historicalRatesViewModel={historicalRatesViewModel}/>
        </>
    )
}