import * as Haptics from "expo-haptics";


export const vibrateOnSuccess = () => {
    try{
        return Haptics?.notificationAsync(
            Haptics?.NotificationFeedbackType?.Success
        ).then(_=>{
            console.log('Vibration Triggered!');
        })
    } catch (error: any) {
        console.error(error?.message);
        return null;
    }
}