import React from "react";

import {Appbar} from "react-native-paper";
import {StyleSheet} from "react-native";

import {
    TabsProvider,
    Tabs,
    TabScreen,
} from 'react-native-paper-tabs';

import {useLatestCurrencyRatesViewModel} from "@/app/viewmodels/latestCurrencyRatesViewModel";
import {useLatestBankRateViewModel} from "@/app/viewmodels/latestBankRateViewModel";
import {useLatestCentralBankRateViewModel} from "@/app/viewmodels/latestCentralBankRateViewModel";

import LatestCurrencyRatesList from "@/app/views/currency_rates_components/LatestCurrencyRatesList";
import {LatestBankRateList} from "@/app/views/currency_rates_components/LatestBankRateList";
import LatestCentralBankRateList from "@/app/views/currency_rates_components/LatestCentralBankRateList";







export default function HomeScreen() {
    const latestCurrencyRatesViewModel = useLatestCurrencyRatesViewModel();
    const latestBankRateViewModel = useLatestBankRateViewModel();
    const latestCentralBankRateViewModel = useLatestCentralBankRateViewModel();

    return (
      <>
          <Appbar.Header mode="small" style={styles.appBar}>
              <Appbar.Content title="Latest Rates" color="white" />
          </Appbar.Header>

          <TabsProvider
              defaultIndex={0}
          >
              <Tabs
                  disableSwipe={false}
              >
                  <TabScreen label="Market">
                      <LatestCurrencyRatesList
                          latestCurrencyRatesViewModel={latestCurrencyRatesViewModel}
                      />
                  </TabScreen>

                  <TabScreen label="KBZ Bank">
                     <LatestBankRateList
                         latestCurrencyRatesViewModel={latestBankRateViewModel}
                     />
                  </TabScreen>

                  <TabScreen label="CBM">
                      <LatestCentralBankRateList
                          latestCurrencyRatesViewModel={latestCentralBankRateViewModel}
                      />
                  </TabScreen>



              </Tabs>

          </TabsProvider>


      </>
    );
}



const styles = StyleSheet.create({
    appBar: {
        backgroundColor: '#2E6F40',
    }
});
