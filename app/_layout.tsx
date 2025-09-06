import { Stack } from 'expo-router';
import {StatusBar} from "expo-status-bar";
import { Provider } from 'react-redux';
import { store } from './store';
import { Provider as PaperProvider, MD3LightTheme as DefaultTheme, } from 'react-native-paper';
import React from "react";
import {NetInfoState, useNetInfo} from "@react-native-community/netinfo";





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
                        <StatusBar style="dark" />
                        <Stack>
                            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                            <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
                        </Stack>
                    </PaperProvider>
                </Provider>
            </AppProvider>

        </>

    );
}