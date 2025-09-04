import {socket, setSocketURL as setURL, getSocketURL as getURL} from '../helpers/socket'
import { useSelector, useDispatch } from 'react-redux';

import { saveEvent, deleteEvent, saveNotification, deleteNotification, resetNotifications } from "@/app/models/notificationSlice";

export const useNotificationViewModel = () => {
    const notificationSocket = socket();

    const notificationDispatch = useDispatch();

    // @ts-ignore
    const eventNameList = useSelector((state) => state.notification.eventNameList);
    // @ts-ignore
    const eventNotifications = useSelector((state) => state.notification.eventNotifications);


    const setSocketURL = (url: string) => {
        try {
            setURL(url);
        } catch (error) {
            console.error("setSocketURL error:", error);
        }
    };

    const getSocketURL = (): string => {
        try {
            return getURL();
        } catch (error) {
            console.error("getSocketURL error:", error);
            return "https://myanmarexchangerateapi.onrender.com"; // fallback
        }
    };

    const addEvent = (eventName: string) => {
        try {
            notificationDispatch(saveEvent({ eventName }));
        } catch (error) {
            console.error(`addEvent error for ${eventName}:`, error);
        }
    };

    const removeEvent = (eventName: string) => {
        try {
            notificationDispatch(deleteEvent({ eventName }));
        } catch (error) {
            console.error(`removeEvent error for ${eventName}:`, error);
        }
    };

    const addNotification = (eventName: string, notificationData: any) => {
        try {
            notificationDispatch(saveNotification({ eventName, notificationData }));
        } catch (error) {
            console.error(`addNotification error for ${eventName}:`, error);
        }
    };

    const clearNotificationsForEvent = (eventName: string) => {
        try {
            notificationDispatch(deleteNotification({ eventName }));
        } catch (error) {
            console.error(`clearNotificationsForEvent error for ${eventName}:`, error);
        }
    };

    const clearAllNotifications = () => {
        try {
            notificationDispatch(resetNotifications(null));
        } catch (error) {
            console.error("clearAllNotifications error:", error);
        }
    };


    const subscribeToEvent = (eventName: string , callback?: (arg0: string, arg1: any) => any) => {
        try{
            addEvent(eventName);
            // @ts-ignore
            notificationSocket.on(eventName, (notificationData: any) => {
                if(callback) {
                    callback(eventName, notificationData);
                }
                addNotification(eventName, notificationData);
            });
        }  catch (error) {
            console.error(`subscribeToEvent error for ${eventName}:`, error);
        }

    };

    const unsubscribeFromEvent = (eventName: string) => {
        try{
            removeEvent(eventName);
            // @ts-ignore
            notificationSocket.off(eventName);
        } catch (error) {
            console.error(`unsubscribeFromEvent error for ${eventName}:`, error);
        }
    };

    return {
        eventNameList,
        eventNotifications,
        notificationDispatch,
        notificationSocket,

        addEvent,
        removeEvent,
        addNotification,
        clearNotificationsForEvent,
        clearAllNotifications,

        subscribeToEvent,
        unsubscribeFromEvent,

        setSocketURL,
        getSocketURL,
    };
};