import {createSlice, PayloadAction} from '@reduxjs/toolkit';

import {localStorage} from '../helpers/localStorage'


export interface NotificationState {
    eventNameList: string[];
    eventNotifications: {
        [key: string]: {
            notificationsData: any[];
        };
    };
}

const initialState: NotificationState = {
    eventNameList: (() => {
        try {
            const stored = localStorage.getString("notificationEventName");
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error("Failed to parse notificationEventName from localStorage:", error);
            return [];
        }
    })(),
    eventNotifications: {} as { [key: string]: { notificationsData: any[] } },
};

export const notificationSlice = createSlice({
    name: 'notification',
    initialState,
    reducers: {
        resetNotifications: (state, _) => {
            state.eventNameList = [];
            state.eventNotifications = {};
            try {
                localStorage.delete("notificationEventName");
            } catch (error) {
                console.error("Failed to delete notificationEventName from localStorage:", error);
            }
        },

        saveEvent: (state, action: PayloadAction<{ eventName: string;}>)=> {
            const { eventName} = action.payload;
            if(!state.eventNameList.includes(eventName)){
                state.eventNameList.push(eventName);
                try {
                    localStorage.set("notificationEventName", JSON.stringify(state.eventNameList));
                } catch (error) {
                    console.error("Failed to store notificationEventName in localStorage:", error);
                }
            }
        },

        deleteEvent: (state, action: PayloadAction<{ eventName: string;}>)=> {
            const { eventName} = action.payload;
            if(state.eventNameList.includes(eventName)){
                state.eventNameList = state.eventNameList.filter(name => name !== eventName);
                try {
                    localStorage.set("notificationEventName", JSON.stringify(state.eventNameList));
                } catch (error) {
                    console.error("Failed to delete notificationEventName in localStorage:", error);
                }
            }
        },

        saveNotification: (state, action: PayloadAction<{ eventName: string; notificationData: any }>) => {
            const { eventName, notificationData } = action.payload;

            // @ts-ignore
            state.eventNotifications[eventName] = {
                // @ts-ignore
                ...state.eventNotifications[eventName],
                // @ts-ignore
                notificationData: [...state.eventNotifications[eventName].notificationData, notificationData]
            };
        },

        deleteNotification: (state, action: PayloadAction<{ eventName: string}>) => {
            const { eventName } = action.payload;
            // @ts-ignore
            if(state.eventNotifications[eventName] !== undefined) {
                // @ts-ignore
                state.eventNotifications[eventName] = {
                    // @ts-ignore
                    ...state.eventNotifications[eventName],
                    // @ts-ignore
                    notificationData: []
                };
            }
        }
    }
})



export const { saveEvent, deleteEvent, saveNotification, deleteNotification, resetNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;