import { configureStore } from '@reduxjs/toolkit';
import latestCurrencyRateReducer from '@/app/models/latestCurrencyRatesSlice'
import latestBankRateReducer from '@/app/models/lastestBankRateSlice'
import latestCentralBankRateReducer from '@/app/models/latestCentralBankRateSlice'
import currencyWatchListReducer from '@/app/models/currencyWatchListSlice'
import uploaderListReducer from "@/app/models/uploaderListSlice";
import notificationReducer from "@/app/models/notificationSlice";
import historicalRatesReducer from "@/app/models/historicalRateSlice";
import latestRemittanceRateReducer from "@/app/models/latestRemittanceRatesSlice";
import latestMyanmarGoldRateReducer from "@/app/models/latestMyanmarGoldRateSlice";
import latestWorldGoldRateReducer from "@/app/models/latestWorldGoldRateSlice";
export const store = configureStore({
    reducer: {
        latestCurrencyRate: latestCurrencyRateReducer,
        latestBankRate: latestBankRateReducer,
        latestCentralBankRate: latestCentralBankRateReducer,
        latestRemittanceRate:  latestRemittanceRateReducer,
        latestMyanmarGoldRate: latestMyanmarGoldRateReducer,
        latestWorldGoldRate: latestWorldGoldRateReducer,
        currencyWatchList: currencyWatchListReducer,
        historicalRates: historicalRatesReducer,
        uploaderList: uploaderListReducer,
        notification: notificationReducer,
    },
});

export default store;