import { configureStore } from '@reduxjs/toolkit';
import latestCurrencyRateReducer from '@/models/latestCurrencyRatesSlice'
import currencyWatchListReducer from '@/models/currencyWatchListSlice'
import uploaderListReducer from "@/models/uploaderListSlice";

export const store = configureStore({
    reducer: {
        latestCurrencyRate: latestCurrencyRateReducer,
        currencyWatchList: currencyWatchListReducer,
        uploaderList: uploaderListReducer
    },
});

export default store;