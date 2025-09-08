import React from "react";



import {useLatestCurrencyRatesViewModel} from "@/app/viewmodels/latestCurrencyRatesViewModel";
import {useUploaderListViewModel} from "@/app/viewmodels/uploaderListViewModel";
import LatestCurrencyRatesListWeb from "@/app/views/currency_rates_components/LatestCurrencyRatesListWeb";






export default function HomeScreen() {
    const latestCurrencyRatesViewModel = useLatestCurrencyRatesViewModel();
    const uploaderListViewModel = useUploaderListViewModel();


    return (
      <>
          <LatestCurrencyRatesListWeb
              latestCurrencyRatesViewModel={latestCurrencyRatesViewModel}
              uploaderListViewModel={uploaderListViewModel}
          />

      </>
    );
}



