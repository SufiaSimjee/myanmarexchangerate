import React from "react";
import { socket, setSocketURL as setURL, getSocketURL as getURL } from '../helpers/socket';
import { useSelector, useDispatch } from 'react-redux';
import { saveEventName, deleteEventName, resetNotificationSlice } from "@/app/models/notificationSlice";

export const useNotificationViewModel = () => {
    const notificationSocket = React.useMemo(() => socket()!, []);
    const [isConnected, setIsConnected] = React.useState<boolean>(notificationSocket.connected);
    const notificationDispatch = useDispatch();

    // @ts-ignore
    const eventNameList = useSelector((state) => state.notification.eventNameList);



    // ---------------- Socket URL ----------------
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

    // ---------------- Connect / Disconnect ----------------
    const connectToSocket = () => {
        try {
            notificationSocket.connect();
            console.log("Socket connection initiated");

            notificationSocket.on('connect', () => {
                setIsConnected(true);
                console.log("Connected to notification server");
            });

            notificationSocket.on('disconnect', () => {
                setIsConnected(false);
                console.log("Disconnected from notification server");
            });

        } catch (error) {
            console.error("Failed to connect to notification server:", error);
        }
    };

    const disconnectFromSocket = () => {
        try {
            notificationSocket.disconnect();
            setIsConnected(false);
            console.log("Disconnected from notification server");
        } catch (error) {
            console.error("Failed to disconnect from notification server:", error);
        }
    };

    // ---------------- Event Management ----------------
    const saveEvent = (eventName: string) => {
        try {
            notificationDispatch(saveEventName({ eventName }));
        } catch (error) {
            console.error(`saveEvent error for ${eventName}:`, error);
        }
    };

    const removeEvent = (eventName: string) => {
        try {
            notificationDispatch(deleteEventName({ eventName }));
        } catch (error) {
            console.error(`removeEvent error for ${eventName}:`, error);
        }
    };

    const resetEventNameList = () => {
        try {
            notificationDispatch(resetNotificationSlice());
        } catch (error) {
            console.error("resetEventNameList error:", error);
        }
    };

    // ---------------- Subscribe / Unsubscribe ----------------
    const subscribeToEvent = (eventName: string, callback?: (eventName: string, data: any) => void) => {
        try {
            saveEvent(eventName);

            notificationSocket.on(eventName, (data: any) => {
                console.log(`Received notification for ${eventName}:`, data);
                if (callback) callback(eventName, data);
            });
        } catch (error) {
            console.error(`subscribeToEvent error for ${eventName}:`, error);
        }
    };

    const unsubscribeFromEvent = (eventName: string) => {
        try {
            removeEvent(eventName);
            notificationSocket.off(eventName);

        } catch (error) {
            console.error(`unsubscribeFromEvent error for ${eventName}:`, error);
        }
    };

    return {
        isConnected,
        eventNameList,
        notificationDispatch,

        notificationSocket,
        connectToSocket,
        disconnectFromSocket,

        saveEvent,
        removeEvent,
        resetEventNameList,

        subscribeToEvent,
        unsubscribeFromEvent,

        setSocketURL,
        getSocketURL,
    };
};
