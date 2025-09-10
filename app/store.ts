import { configureStore } from '@reduxjs/toolkit';
import latestCurrencyRateReducer from '@/app/models/latestCurrencyRatesSlice'
import currencyWatchListReducer from '@/app/models/currencyWatchListSlice'
import uploaderListReducer from "@/app/models/uploaderListSlice";
import notificationReducer from "@/app/models/notificationSlice";
import historicalRatesReducer from "@/app/models/historicalRateSlice";
export const store = configureStore({
    reducer: {
        latestCurrencyRate: latestCurrencyRateReducer,
        currencyWatchList: currencyWatchListReducer,
        historicalRates: historicalRatesReducer,
        uploaderList: uploaderListReducer,
        notification: notificationReducer,
    },
});

export default store;