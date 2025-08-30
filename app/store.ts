import { configureStore } from '@reduxjs/toolkit';
import latestCurrencyRateReducer from '@/models/latestCurrencyRateSlice'
import currencyWatchListReducer from '@/models/currencyWatchListSlice'

export const store = configureStore({
    reducer: {
        latestCurrencyRate: latestCurrencyRateReducer,
        currencyWatchList: currencyWatchListReducer
    },
});

export default store;