import React from "react";

import {HistoricalRateDialog} from '../views/historical_rates_components/HistoricalRateDialog'
import {useLocalSearchParams} from "expo-router";

import {useHistoricalRatesViewModel} from "@/app/viewmodels/historicalRatesViewModel";

export default function PastRateScreen() {
    const historicalRatesViewModel = useHistoricalRatesViewModel();
    const {currencyCode, uploader, source} = useLocalSearchParams();


    return (
            <HistoricalRateDialog currency={currencyCode as string}
                                  uploader={uploader as string}
                                  source={source as string}
                                  historicalRatesViewModel={historicalRatesViewModel}
            />
    )
}
