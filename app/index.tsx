
import React from "react";
import {useLatestCurrencyRatesViewModel} from "@/app/viewmodels/latestCurrencyRatesViewModel";
import {useLatestBankRateViewModel} from "@/app/viewmodels/latestBankRateViewModel";
import {useLatestCentralBankRateViewModel} from "@/app/viewmodels/latestCentralBankRateViewModel";
import {useLatestRemittanceRateViewModel} from "@/app/viewmodels/latestRemittanceRateViewModel";
import {useLatestMyanmarGoldRateViewModel} from "@/app/viewmodels/latestMyanmarGoldRateViewModel";
import {useLatestWorldGoldRateViewModel} from "@/app/viewmodels/latestWorldGoldRateViewModel";
import {router} from "expo-router";
import {Appbar, Menu} from "react-native-paper";
import {Tabs, TabScreen, TabsProvider} from "react-native-paper-tabs";
import {LatestCurrencyRatesList} from "@/app/views/currency_rates_components/LatestCurrencyRatesList";
import {LatestCentralBankRateList} from "@/app/views/currency_rates_components/LatestCentralBankRateList";
import {LatestBankRateList} from "@/app/views/currency_rates_components/LatestBankRateList";
import {LatestMyanmarGoldRateList} from "@/app/views/currency_rates_components/LatestMyanmarGoldRateList";
import {LatestRemittanceRateList} from "@/app/views/currency_rates_components/LatestRemittanceRateList";
import {LatestWorldGoldRateList} from "@/app/views/currency_rates_components/LatestWorldGoldRateList";

import {StyleSheet} from "react-native";


import LogRocket from 'logrocket';


import {localStorage} from '@/app/helpers/localStorage'
import {vibrateOnSuccess} from '@/app/helpers/vibrate';


export default function Index() {
    const tabIndex = React.useRef<number>(0);

    const latestCurrencyRatesViewModel = useLatestCurrencyRatesViewModel();
    const latestBankRateViewModel = useLatestBankRateViewModel();
    const latestCentralBankRateViewModel = useLatestCentralBankRateViewModel();
    const latestRemittanceRateViewModel = useLatestRemittanceRateViewModel();
    const latestMyanmarGoldRateViewModel = useLatestMyanmarGoldRateViewModel();
    //const latestWorldGoldRateViewModel = useLatestWorldGoldRateViewModel();


    const [marketRateRefreshing, setMarketRateRefreshing] = React.useState<boolean>(false);
    const [bankRateRefreshing, setBankRateRefreshing] = React.useState<boolean>(false);
    const [cbmRateRefreshing, setCbmRateRefreshing] = React.useState<boolean>(false);
    const [goldRateRefreshing, setGoldRateRefreshing] = React.useState<boolean>(false);
    //const [worldGoldRateRefreshing, setWorldGoldRateRefreshing] = React.useState<boolean>(false);
    const [remittanceRateRefreshing, setRemittanceRateRefreshing] = React.useState<boolean>(false);


    const [visible, setVisible] = React.useState(false);

    const openMenu = React.useCallback(() => {
        try {
            vibrateDevice();
            setVisible(true);
        } catch (error) {
            console.error("Error opening menu:", error);
        }
    }, []);

    const closeMenu = React.useCallback(() => {
        try {
            vibrateDevice();
            setVisible(false);
        } catch (error) {
            console.error("Error closing menu:", error);
        }
    }, []);

    const handleChangeIndex = React.useCallback((index: number) => {
        try{
            tabIndex.current = index;
        } catch(error: any){
            console.error(error?.message);
        }
    },[])

    const handleRefresh = React.useCallback(
        () => {
            try {
                switch (tabIndex.current) {
                    case 0:
                        console.log("refreshing Market Rate");
                        setMarketRateRefreshing(true);
                        break;
                    case 1:
                        console.log("refreshing Myanmar Gold Rate");
                        setGoldRateRefreshing(true);
                        break;
                    case 2:
                        console.log("refreshing Bank Rate");
                        setBankRateRefreshing(true);
                        break;
                    case 3:
                        console.log("refreshing Remittance Rate");
                        setRemittanceRateRefreshing(true);
                        break;
                    case 4:
                        console.log("refreshing CBM Rate");
                        setCbmRateRefreshing(true);
                        break;
                    default:
                        break;
                }
                closeMenu();

            } catch (error) {
                console.error('Navigation failed:', error);
            }
        },
        []
    );


    const handleNavigateToAbout = React.useCallback(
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

    const vibrateDevice = React.useCallback(() => {
        try {
            try{
                vibrateOnSuccess();
            } catch (error: any) {
                console.error(error?.message);
            }

        } catch (error: any) {
            console.error(error?.message);
        }
    }, [])


    React.useEffect(()=>{
        try{
             //log rocket
            LogRocket?.init('yzbmyg/poutzay');

            try{

                let userID;
                const storedUserID = localStorage?.getString('storedUserID');

                if(storedUserID){
                    userID = storedUserID;
                } else {
                    userID = Math.random().toString(36).substring(7);
                    localStorage?.set('storedUserID', userID);
                }

                console.log("storedUserID", userID);

                try{
                     LogRocket?.identify(userID);
                } catch (error:any){
                    console.error(error?.message);
                }

            } catch (error:any){
                console.error(error?.message);
            }

        } catch (error:any) {
            console.error(error?.message);
        }
    }, [])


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
                    <Menu.Item onPress={() => {handleRefresh()}} leadingIcon="refresh"  title="Refresh" />

                    <Menu.Item onPress={() => {handleNavigateToAbout()}}  leadingIcon="information-outline" title="About" />

                </Menu>
            </Appbar.Header>

            <TabsProvider
                defaultIndex={tabIndex.current}
                onChangeIndex={handleChangeIndex}
            >
                <Tabs
                    disableSwipe={false}
                    showLeadingSpace={false}
                    mode="scrollable"
                    showTextLabel={true}
                >

                    <TabScreen label="Market" onPress={()=>{vibrateDevice()}}>
                        <LatestCurrencyRatesList
                            latestCurrencyRatesViewModel={latestCurrencyRatesViewModel}
                            refresh={marketRateRefreshing}
                            setRefreshing={setMarketRateRefreshing}
                        />
                    </TabScreen>


                    <TabScreen label="Myanmar Gold" onPress={()=>{vibrateDevice()}}>
                        <LatestMyanmarGoldRateList
                            latestCurrencyRatesViewModel={latestMyanmarGoldRateViewModel}
                            refresh={goldRateRefreshing}
                            setRefreshing={setGoldRateRefreshing}
                        />
                    </TabScreen>



                    <TabScreen label="KBZ Bank" onPress={()=>{vibrateDevice()}}>
                        <LatestBankRateList
                            latestCurrencyRatesViewModel={latestBankRateViewModel}
                            refresh={bankRateRefreshing}
                            setRefreshing={setBankRateRefreshing}
                        />
                    </TabScreen>


                    <TabScreen label="Worker Remittance" onPress={()=>{vibrateDevice()}}>
                        <LatestRemittanceRateList
                            latestCurrencyRatesViewModel={latestRemittanceRateViewModel}
                            refresh={remittanceRateRefreshing}
                            setRefreshing={setRemittanceRateRefreshing}
                        />
                    </TabScreen>

                    <TabScreen label="CBM" onPress={()=>{vibrateDevice()}}>
                        <LatestCentralBankRateList
                            latestCurrencyRatesViewModel={latestCentralBankRateViewModel}
                            refresh={cbmRateRefreshing}
                            setRefreshing={setCbmRateRefreshing}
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
