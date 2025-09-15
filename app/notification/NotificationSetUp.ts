import {Platform} from "react-native";
import * as Notifications from "expo-notifications";
import {SchedulableTriggerInputTypes} from "expo-notifications";
import * as Device from "expo-device";
import {fmtDate, fmtDateTime, fmtTime} from '../helpers/formatData'

export async function registerForPushNotificationsAsync() {
    let result = false;

    try {
        if (Platform.OS === "android") {
            await Notifications.setNotificationChannelAsync("default", {
                name: "default",
                importance: Notifications.AndroidImportance.MAX,
                vibrationPattern: [0, 250, 250, 250],
                lightColor: "#FF231F7C",
            });
        }

        if (!Device.isDevice) {
            alert("Must use physical device for Push Notifications");
            return result;
        }

        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        if (existingStatus !== "granted") {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
            result = true;
        }

        if (finalStatus !== "granted") {
            alert("Failed to get push token for push notification!");
            return result;
        }

        Notifications.setNotificationHandler({
            // @ts-ignore
            handleNotification: async () => ({
                // @ts-ignore
                shouldPlaySound: true,
                shouldSetBadge: true,
                shouldShowList: true,
            }),
        });

    } catch (error) {
        console.error("Error registering for push notifications:", error);
        alert("An error occurred while registering for push notifications.");
        result = false;
        return result;
    }

    return result;
}


export async function sendCurrencyNotifications(currencyData: any[]) {

    try {
        if (!currencyData || !Array.isArray(currencyData)){
            return
        }

        let item;
        for (let i = 0; i < currencyData.length; i++)  {
            try {
                item = currencyData[i];

                const title = `${item.currencyIcon} ${item.currencyName} (${item.currencyCode})`;
                const body = `Buy: ${item.buyRate}
Sell: ${item.sellRate}
Uploaded: ${fmtDateTime(item.uploadedDate)}`;

                const trigger: Notifications.TimeIntervalTriggerInput = {
                    type: SchedulableTriggerInputTypes.TIME_INTERVAL,
                    seconds: 6 + i * 2,
                    repeats: false,
                };

                await Notifications.scheduleNotificationAsync({
                    content: {
                        title: title,
                        body: body,
                        sound: 'default',
                    },
                    trigger
                });

                console.log(`Notification scheduled for ${item.currencyCode}`);
            } catch (error) {
                console.error(`Failed to schedule notification for ${item.currencyCode}:`, error);
            }
        }
    } catch (error) {
        console.error(`Error sending notifications:`, error);
    }

}


//web

export const requestWebNotificationPermission = async () => {
    try {
        const result = await Notification.requestPermission();

        if (result === 'granted') {
            console.log("notification permission granted!");

            const status = await navigator.permissions.query({
                name: 'periodic-background-sync',
            });
            if (status.state === 'granted') {
                console.log("Periodic background sync can be used!");
                if ('serviceWorker' in navigator && 'PeriodicSyncManager' in window) {
                    try {
                        const registration = await navigator.serviceWorker.register('/notification.js');
                        console.log("✅ Service Worker registered");

                        const permission = await navigator.permissions.query({
                            name: 'periodic-background-sync',
                        });

                        if (permission.state === 'granted') {
                            await registration.periodicSync.register('get-latest-currency', {
                                minInterval: 60 * 60 * 1000, // 1 hour in milliseconds
                            });
                            console.log("🔁 Periodic Sync registered");
                        } else {
                            console.warn("⚠️ Periodic Sync permission not granted");
                        }

                    } catch (err) {
                        console.error("❌ Periodic Sync registration failed:", err);
                    }
                } else {
                    console.warn("❌ Periodic Sync not supported in this browser");
                }
            } else {
                console.warn("Periodic background sync cannot be used!");
            }


        }
    } catch (error) {
        console.error('Error requesting notification permission:', error);
    }
};


