import { Stack } from 'expo-router';
import {StatusBar} from "expo-status-bar";
import { Provider } from 'react-redux';
import { store } from './store';
import { Provider as PaperProvider, MD3LightTheme as DefaultTheme, } from 'react-native-paper';
import React from "react";
import {NetInfoState, useNetInfo} from "@react-native-community/netinfo";
import {AppRegistry, Platform} from "react-native";
import Head from "expo-router/head";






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
            {Platform.OS === 'web' && (
                <Head>
                    <title>Pout Zay (Myanmar Currency Exchange Rates - USD, THB & More)</title>
                    <meta name="description" content="Get the latest currency exchange rates in Myanmar. Updated USD, Thai Baht (THB), KBZ Bank, market, and other foreign currencies against Myanmar Kyat (MMK) daily." />
                    <meta name="keywords" content="Myanmar currency exchange, USD to MMK, THB to MMK, KBZ Bank exchange rate, market exchange rate, Central Bank of Myanmar rates, daily currency rates, foreign exchange Myanmar, currency converter MMK" />
                    <meta name="author" content="Poutzay" />
                    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
                    <meta name="robots" content="index, follow" />
                    <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />


                    {/* Open Graph / Facebook */}
                    <meta property="og:title" content="Myanmar Currency Exchange Rates - USD, THB & More" />
                    <meta property="og:description" content="Up-to-date exchange rates for USD, Thai Baht, KBZ Bank, market, and other currencies in Myanmar Kyat. Track daily foreign exchange rates easily." />
                    <meta property="og:type" content="website" />
                    <meta property="og:image" content="/favicon.ico" />
                    <meta property="og:url" content="https://poutzay.netlify.app/" />
                    <meta property="og:site_name" content="Pout Zay" />

                    <link rel="icon" href="/favicon.ico" />

                    <meta name="apple-mobile-web-app-capable" content="yes" />
                    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
                    <meta name="apple-mobile-web-app-title" content="Pout Zay" />

                </Head>
            )}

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