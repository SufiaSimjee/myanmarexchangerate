import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { localStorage } from '../helpers/localStorage';

export interface NotificationState {
    eventNameList: string[];
}

const initialState: NotificationState = (() => {
    let eventNameList: string[];
    try {
        const stored = localStorage.getString("notificationEventName");
        eventNameList = stored
            ? JSON.parse(stored)
            : [
                "admin123_Myanmar Market Price_USD",
                "admin123_Myanmar Market Price_CNY",
                "admin123_Myanmar Market THB",
                "admin123_Ngwe Zay_SGD"
            ];
    } catch (error) {
        console.error("Failed to parse notificationEventName from localStorage:", error);
        eventNameList = [];
    }

    return { eventNameList };
})();

export const notificationSlice = createSlice({
    name: 'notification',
    initialState,
    reducers: {
        resetNotificationSlice: (state) => {
            state.eventNameList = initialState.eventNameList;
            try {
                localStorage.delete("notificationEventName");
            } catch (error) {
                console.error("Failed to delete notificationEventName from localStorage:", error);
            }
        },

        saveEventName: (state, action: PayloadAction<{ eventName: string }>) => {
            const { eventName } = action.payload;
            if (!state.eventNameList.includes(eventName)) {
                state.eventNameList.push(eventName);
                try {
                    localStorage.set("notificationEventName", JSON.stringify(state.eventNameList));
                } catch (error) {
                    console.error("Failed to store notificationEventName in localStorage:", error);
                }
            }
        },

        deleteEventName: (state, action: PayloadAction<{ eventName: string }>) => {
            const { eventName } = action.payload;
            if (state.eventNameList.includes(eventName)) {
                state.eventNameList = state.eventNameList.filter(name => name !== eventName);
                try {
                    localStorage.set("notificationEventName", JSON.stringify(state.eventNameList));
                } catch (error) {
                    console.error("Failed to delete notificationEventName in localStorage:", error);
                }
            }
        }
    }
});

export const { saveEventName, deleteEventName, resetNotificationSlice } = notificationSlice.actions;
export default notificationSlice.reducer;
