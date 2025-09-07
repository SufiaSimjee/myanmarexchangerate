import { Stack } from 'expo-router';
import {StatusBar} from "expo-status-bar";
import { Provider } from 'react-redux';
import { store } from './store';
import { Provider as PaperProvider, MD3LightTheme as DefaultTheme, } from 'react-native-paper';
import React from "react";
import {NetInfoState, useNetInfo} from "@react-native-community/netinfo";
import {AppRegistry, Platform} from "react-native";






// @ts-ignore
export const AppContext = React.createContext();

// @ts-ignore
const AppProvider = ({ children }) => {
    const netInfo: NetInfoState = useNetInfo();

    const contextValue = React.useMemo(() => ({
        netInfo,
    }), [netInfo]);

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};


export default function RootLayout() {

    const theme = {
        ...DefaultTheme,
        colors: {
            ...DefaultTheme.colors,
            primary: 'white',
            secondary: 'yellow',
        },
    };

    return (
        <>
            <AppProvider>
                <Provider store={store}>
                    <PaperProvider theme={theme}>
                        <React.Fragment>
                            {Platform.OS === 'web' ? (
                                <style type="text/css">{`@font-face {font-family: 'MaterialDesignIcons'; src: url(${require('@react-native-vector-icons/material-design-icons/fonts/MaterialDesignIcons.ttf')}) format('truetype');}`}</style>
                            ) : null}
                            <StatusBar style="dark" />
                            <Stack
                                screenOptions={{
                                    headerShown: false,
                                }}
                            >
                                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                            </Stack>
                        </React.Fragment>
                    </PaperProvider>
                </Provider>
            </AppProvider>

        </>

    );
}

AppRegistry.registerComponent('App', () => RootLayout);