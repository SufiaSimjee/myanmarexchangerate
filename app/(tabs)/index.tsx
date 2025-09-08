import React from "react";



import {useLatestCurrencyRatesViewModel} from "@/app/viewmodels/latestCurrencyRatesViewModel";
import {useUploaderListViewModel} from "@/app/viewmodels/uploaderListViewModel";
import LatestCurrencyRatesList from "@/app/views/currency_rates_components/LatestCurrencyRatesList";






export default function HomeScreen() {
    const latestCurrencyRatesViewModel = useLatestCurrencyRatesViewModel();
    const uploaderListViewModel = useUploaderListViewModel();


    return (
      <>
          <LatestCurrencyRatesList
              latestCurrencyRatesViewModel={latestCurrencyRatesViewModel}
              uploaderListViewModel={uploaderListViewModel}
          />

      </>
    );
}



