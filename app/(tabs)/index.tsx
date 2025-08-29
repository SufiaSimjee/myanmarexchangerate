
import React from "react";
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import {Center} from "@/components/ui/center";
import { VStack } from '@/components/ui/vstack';
import { Heading } from '@/components/ui/heading';
import {Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import {Text} from '@/components/ui/text';
import * as Notifications from 'expo-notifications';
import {CurrencyRateApi} from "@/api/CurrencyRateApi";
import {CurrencyRateResponseDTO, CurrencyRateResponseMessage} from "@/api/dto/CurrencyRateResponseDTO";
import {ErrorMessageDTO} from "@/api/dto/ErrorMessageDTO";


export default function  HomeScreen ()  {
    const [showPassword, setShowPassword] = React.useState(false);
    const [currencyRates, setCurrencyRates] = React.useState<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]> | ErrorMessageDTO>();
    const [error, setError] = React.useState<string | null>(null);

    // @ts-ignore

    /*Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldShowBanner: true,
            shouldShowList: true,
            shouldPlaySound: false,
            shouldSetBadge: false,
        }),
    });

// Second, call scheduleNotificationAsync()
    Promise.any([Notifications.scheduleNotificationAsync({
        content: {
            title: 'Look at that notification',
            body: "I'm so proud of myself!",
        },
        trigger: null,
    })]);*/

    React.useEffect(() => {
        const fetchRates = async () => {
            const currencyRateApi = new CurrencyRateApi()

            console.log("getHighestCurrencyRateForSelectedDate",await currencyRateApi.getLowestCurrencyRateForSelectedDate("USD", "2025-08-29"));
            const result = await currencyRateApi.getLatestCurrencyRates();
            setCurrencyRates(result);
        };

        fetchRates();
    }, []);


    return (
        <GluestackUIProvider>
            <Center className="flex-1 p-6">
                <VStack className="rounded-xl border border-outline-200 bg-background-0 p-6 w-full max-w-[336px]">
                    <Heading>Log in</Heading>
                    <Text className="mt-2">Login to start using gluestack</Text>

                    <Text className="mt-4">Email</Text>
                    <Input>
                        <InputField type="text" placeholder="Enter your email" />
                    </Input>

                    <Text className="mt-6">Password</Text>
                    <Input>
                        <InputField
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                        />
                        <InputSlot
                            onPress={() => setShowPassword(!showPassword)}
                            className="mr-3"
                        >

                        </InputSlot>
                    </Input>

                    {/* Display currency rates */}
                    <Text className="mt-6 font-bold">Latest Currency Rates:</Text>
                    {error && <Text className="text-red-500 mt-2">{error}</Text>}
                    {currencyRates && "data" in currencyRates && currencyRates.data ? (
                        Array.isArray(currencyRates.data) ? (
                            currencyRates.data.map((rate) => (
                                <Text key={rate.currencyCode + rate.uploadedDate} className="mt-2">
                                    {rate.currencyCode}: Buy {rate.buyRate} | Sell {rate.sellRate} | Uploaded: {rate.uploadedDate as string}
                                </Text>
                            ))
                        ) : (
                            <Text className="mt-2">
                            </Text>
                        )
                    ) : (
                        <Text className="mt-2">Loading rates...</Text>
                    )}

                </VStack>
            </Center>
        </GluestackUIProvider>
    );
};