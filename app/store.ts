import { configureStore } from '@reduxjs/toolkit';
import latestCurrencyRateReducer from '@/app/models/latestCurrencyRatesSlice'
import currencyWatchListReducer from '@/app/models/currencyWatchListSlice'
import uploaderListReducer from "@/app/models/uploaderListSlice";
import notificationReducer from "@/app/models/notificationSlice";

export const store = configureStore({
    reducer: {
        latestCurrencyRate: latestCurrencyRateReducer,
        currencyWatchList: currencyWatchListReducer,
        uploaderList: uploaderListReducer,
        notification: notificationReducer,
    },
});

export default store;