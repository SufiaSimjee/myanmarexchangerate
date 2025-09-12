// BackgroundSyncTask.js
import BackgroundFetch from "react-native-background-fetch";
import md5 from 'md5';

import {sendCurrencyNotifications} from './NotificationSetUp'
import {CurrencyRateApi} from "../api/CurrencyRateApi";

import {localStorage} from '../helpers/localStorage'

export const performBackgroundSync = async () => {
    try {
        console.log('Background sync started!');

        const currencyApi = new CurrencyRateApi();
        currencyApi.setDefaultSource("Myanmar Market Price");
        currencyApi.setDefaultUploader("admin123");

        const response = await currencyApi.getLatestCurrencyRates();

        const currentHash = localStorage.getString('latestRateHash');

        if("data" in response){
            const latestRateHash = md5(response.data);
            if(currentHash) {
                if (currentHash !== latestRateHash) {
                    localStorage.set("latestRateHash", latestRateHash);
                    await sendCurrencyNotifications(response.data)
                }
            } else {
                localStorage.set("latestRateHash", latestRateHash);
                await sendCurrencyNotifications(response.data)
            }
        }

        console.log('Background sync completed!');

    } catch (error) {
        console.error('Background sync error:', error);
    }
};


export const configureBackgroundSync = () => {
    try {
        return BackgroundFetch.configure(
            {
                minimumFetchInterval: 60,
                stopOnTerminate: false,
                startOnBoot: true,
                enableHeadless: true,
            },
            async (taskId) => {
                try {
                    await performBackgroundSync();
                    console.log('Background fetch executed');

                    BackgroundFetch.finish(taskId);
                } catch (error) {
                    console.error('Error during background sync:', error);
                    BackgroundFetch.finish(taskId);
                }
            },
            (error) => {
                console.error('Background fetch configuration error:', error);
            }
        );
    } catch (error) {
        console.error('Failed to configure background fetch:', error);
    }
};
