import React from 'react';
import HomeScreen from "@/app/(tabs)/index";
import {Appbar, BottomNavigation, SegmentedButtons} from 'react-native-paper';
import {Settings} from "@/app/views/settings_components/settings";
import { Platform} from 'react-native';
import {LatestCurrencyRatesListWeb} from '../views/currency_rates_components/LatestCurrencyRatesListWeb'


const HomeScreenRoute = ()=> <HomeScreen/>;
const SettingScreenRoute = ()=> <Settings/>;








export default function TabLayout() {
    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'home', title: 'Latest Rates', focusedIcon: 'currency-usd', unfocusedIcon: 'currency-usd'},
        { key: 'historyRate', title: 'Past Rates', focusedIcon: 'history', unfocusedIcon: 'history'},
        { key: 'watchList', title: 'Watch List', focusedIcon: 'bookmark', unfocusedIcon: 'bookmark'},
        { key: 'setting', title: 'Setting', focusedIcon: 'cog', unfocusedIcon: 'cog'},
    ]);

    const renderScene = BottomNavigation.SceneMap({
        home: HomeScreenRoute,
        setting: SettingScreenRoute
    });
  return (
      <>
          {Platform.OS === 'web' ? (
              <HomeScreen />
          ) : (
              <BottomNavigation
                  navigationState={{ index, routes }}
                  onIndexChange={setIndex}
                  renderScene={renderScene}
                  barStyle={{ backgroundColor: '#C48484' }}
                  activeColor="black"
                  inactiveColor="white"
              />
          )}
      </>
  );
}


