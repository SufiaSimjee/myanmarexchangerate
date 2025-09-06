import React from 'react';
import HomeScreen from "@/app/(tabs)/index";
import {AppRegistry} from "react-native";
import { BottomNavigation, Text } from 'react-native-paper';
import {Settings} from "@/app/views/settings_components/settings";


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
      <BottomNavigation
          navigationState={{ index, routes }}
          onIndexChange={setIndex}
          renderScene={renderScene}
          barStyle={{ backgroundColor: '#C48484' }}
          activeColor="black"
          inactiveColor="white"

      />
  );
}

AppRegistry.registerComponent('Appname', () => TabLayout);