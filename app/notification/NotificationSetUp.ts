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
        const notificationPermission = await Notification.requestPermission();

        if (notificationPermission !== 'granted') {
            console.warn("Notification permission not granted.");
            return;
        }

        console.log("✅ Notification permission granted!");

        // ✅ Register the service worker (make sure it's the correct file!)
        const registration = await navigator.serviceWorker.register('/notification.js'); // Use your actual SW file
        console.log("✅ Service Worker registered");

        // ✅ Wait for the Service Worker to be ready
        const swReady = await navigator.serviceWorker.ready;

        // ✅ Check if Periodic Background Sync is supported
        if ('periodicSync' in swReady) {
            try {
                // Check permission AFTER service worker is ready
                const periodicPermission = await navigator.permissions.query({
                    name: 'periodic-background-sync'
                });

                if (periodicPermission.state === 'granted') {
                    await swReady.periodicSync.register('get-latest-currency', {
                        minInterval: 60 * 60 * 1000 // 1 hour
                    });
                    console.log("🔁 Periodic background sync registered!");
                } else {
                    console.warn("⚠️ Periodic background sync permission not granted.");
                }

            } catch (error) {
                console.error("❌ Failed to register periodic sync:", error);
            }
        } else {
            console.warn("❌ Periodic Background Sync not supported in this browser.");
        }

    } catch (error) {
        console.error("❌ Error during notification setup:", error);
    }
};


