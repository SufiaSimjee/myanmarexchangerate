import React from 'react';
import HomeScreen from "@/app/(HomeScreen)/index";
import {Appbar, BottomNavigation, SegmentedButtons} from 'react-native-paper';
import {Settings} from "@/app/views/settings_components/settings";


const HomeScreenRoute = ()=> <HomeScreen/>;
const SettingScreenRoute = ()=> <Settings/>;








export default function TabLayout() {
    const [index, setIndex] = React.useState(0);
    const hide = true;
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
          {!hide && (
              <BottomNavigation
                  navigationState={{ index, routes }}
                  onIndexChange={setIndex}
                  renderScene={renderScene}
                  barStyle={{ backgroundColor: '#253D2C' }}
                  activeColor="white"
                  activeIndicatorStyle={{ backgroundColor: '#147D6A' }}
                  inactiveColor="white"
              />
          )}

          {hide && (
              <HomeScreenRoute/>
          )}

      </>
  );
}


