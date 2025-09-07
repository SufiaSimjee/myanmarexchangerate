import React from "react";
import {Platform, View} from 'react-native';
import {AppRegistry} from "react-native";


import {LatestCurrencyRatesList} from "@/app/views/currency_rates_components/LatestCurrencyRatesList";
import {useLatestCurrencyRatesViewModel} from "@/app/viewmodels/latestCurrencyRatesViewModel";
import {useUploaderListViewModel} from "@/app/viewmodels/uploaderListViewModel";
import LatestCurrencyRatesListWeb from "@/app/views/currency_rates_components/LatestCurrencyRatesListWeb";






export default function HomeScreen() {
    const latestCurrencyRatesViewModel = useLatestCurrencyRatesViewModel();
    const uploaderListViewModel = useUploaderListViewModel();


    return (
      <>
              {
                  Platform.OS === 'web' && <LatestCurrencyRatesListWeb
                      latestCurrencyRatesViewModel={latestCurrencyRatesViewModel}
                      uploaderListViewModel={uploaderListViewModel}
                  />
              }

              {
                  Platform.OS === 'android' && (
                      <LatestCurrencyRatesList
                          latestCurrencyRatesViewModel={latestCurrencyRatesViewModel}
                          uploaderListViewModel={uploaderListViewModel}
                      />
                  )
              }

      </>
    );
}



