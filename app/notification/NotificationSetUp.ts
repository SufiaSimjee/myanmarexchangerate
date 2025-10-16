import {Platform} from "react-native";
import * as ExpoNotifications from "expo-notifications";
import {SchedulableTriggerInputTypes} from "expo-notifications";
import * as Device from "expo-device";
import {fmtDateTime} from '../helpers/formatData'



export async function registerForPushNotificationsAsync() {
    let result = false;

    try {
        if (Platform.OS === "android") {
            await ExpoNotifications.setNotificationChannelAsync("default", {
                name: "default",
                importance: ExpoNotifications.AndroidImportance.MAX,
                vibrationPattern: [0, 250, 250, 250],
                lightColor: "#FF231F7C",
            });
        }

        if (!Device.isDevice) {
            alert("Must use physical device for Push Notifications");
            return result;
        }

        const { status: existingStatus } = await ExpoNotifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        if (existingStatus !== "granted") {
            const { status } = await ExpoNotifications.requestPermissionsAsync();
            finalStatus = status;
            result = true;
        }

        if (finalStatus !== "granted") {
            alert("Failed to get push token for push notification!");
            return result;
        }

        ExpoNotifications.setNotificationHandler({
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

                const trigger: ExpoNotifications.TimeIntervalTriggerInput = {
                    type: SchedulableTriggerInputTypes.TIME_INTERVAL,
                    seconds: 6 + i * 2,
                    repeats: false,
                };

                await ExpoNotifications.scheduleNotificationAsync({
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




