import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { useColorScheme, StyleSheet } from 'react-native';
import { TamaguiProvider } from 'tamagui';
import { tamaguiConfig } from '../tamagui.config';
import { Provider } from 'react-redux';
import { store } from './store';
import { useFonts } from 'expo-font';


export default function RootLayout() {
    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },
    });

    const colorScheme = useColorScheme();
    const [loaded] = useFonts({
        SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
        Inter: require('@tamagui/font-inter/otf/Inter-Medium.otf'),
        InterBold: require('@tamagui/font-inter/otf/Inter-Bold.otf'),
    });

    if (!loaded) return null;

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <Provider store={store}>
                    <TamaguiProvider config={tamaguiConfig} defaultTheme={colorScheme?.toString()}>
                        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
                            <Stack>
                                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                                <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
                            </Stack>
                        </ThemeProvider>
                    </TamaguiProvider>
                </Provider>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

