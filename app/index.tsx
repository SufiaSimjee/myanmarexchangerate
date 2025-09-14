
import React from "react";
import {useLatestCurrencyRatesViewModel} from "@/app/viewmodels/latestCurrencyRatesViewModel";
import {useLatestBankRateViewModel} from "@/app/viewmodels/latestBankRateViewModel";
import {useLatestCentralBankRateViewModel} from "@/app/viewmodels/latestCentralBankRateViewModel";
import {router} from "expo-router";
import {Appbar, Menu} from "react-native-paper";
import {Tabs, TabScreen, TabsProvider} from "react-native-paper-tabs";
import LatestCurrencyRatesList from "@/app/views/currency_rates_components/LatestCurrencyRatesList";
import LatestCentralBankRateList from "@/app/views/currency_rates_components/LatestCentralBankRateList";
import LatestBankRateList from "@/app/views/currency_rates_components/LatestBankRateList";
import {StyleSheet} from "react-native";

export default function Index() {
    const latestCurrencyRatesViewModel = useLatestCurrencyRatesViewModel();
    const latestBankRateViewModel = useLatestBankRateViewModel();
    const latestCentralBankRateViewModel = useLatestCentralBankRateViewModel();

    const [visible, setVisible] = React.useState(false);

    const openMenu = React.useCallback(() => {
        setVisible(true);
    }, [])
    const closeMenu = React.useCallback(() => {
        setVisible(false);
    }, []);


    const handleNavigateToSetting = React.useCallback(
        () => {
            try {

                closeMenu();
                router.push(
                    `/(AboutScreen)`
                );

            } catch (error) {
                console.error('Navigation failed:', error);
            }
        },
        []
    );


    return (
        <>
            <Appbar.Header mode="small" style={styles.appBar}>
                <Appbar.Content title="Latest Rates" color="white" />
                <Menu
                    visible={visible}
                    onDismiss={closeMenu}
                    anchor={
                        <Appbar.Action icon="dots-vertical" color="white" onPress={openMenu} />
                    }
                >
                    <Menu.Item onPress={() => {handleNavigateToSetting()}} title="About" />

                </Menu>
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
