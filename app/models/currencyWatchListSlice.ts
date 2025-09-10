import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Temporal } from '@js-temporal/polyfill';

import { CurrencyRateApiInstance } from "@/app/api/CurrencyRateApi";





export const fetchCurrencyRates = createAsyncThunk("currencyWatchListSlice/fetchCurrencyRates", async (currencyCodes: string[], thunkAPI)=>{
    try{
        const currencyRateApi = CurrencyRateApiInstance;

        let result = {};

        for (const currencyCode of currencyCodes) {

            const todayRate = await currencyRateApi.getLatestCurrencyRate(currencyCode);
            let currentDate = "";
            if ("data" in todayRate) {
                if ("uploadedDate" in todayRate.data) {
                    // @ts-ignore
                    currentDate = Temporal.PlainDate.from(todayRate.data.uploadedDate).toString();
                    console.log("Current date:", currentDate);
                }
            }
            const highestRate = await currencyRateApi.getHighestCurrencyRateForSelectedDate(currencyCode, currentDate);
            const lowestRate = await currencyRateApi.getLowestCurrencyRateForSelectedDate(currencyCode, currentDate);

            // @ts-ignore
            result[currencyCode] = {
                todayRate: todayRate,
                highestRate: highestRate,
                lowestRate: lowestRate
            };
        }

        return result

    }catch (error: any) {
        return thunkAPI.rejectWithValue(error.message || `Failed to fetch rate for currency in watchlist`);
    }
})


export const currencyWatchListSlice = createSlice({
    name: 'currencyWatchListSlice',
    initialState: {
        status: "idle" as "idle" | "loading" | "failed",
        watchList: [],
        value: {} as any,
        error: null as string | null,
    },
    reducers: {
        addCurrencyToWatchList: (state, action)=> {
            const currency = action.payload as string;

            // @ts-ignore
            if (!state.watchList.includes(currency)) {
                // @ts-ignore
                state.watchList.push(currency);
            }
        },
        removeCurrencyFromWatchList: (state, action)=> {
            const currency = action.payload as string;

            // @ts-ignore
            if (state.watchList.includes(currency)) {
                const newWatchList = state.watchList.filter(currencyCode => currencyCode !== currency);
                state.watchList = newWatchList;

                if (state.value[currency]){
                    state.value[currency] = undefined;
                }
            }

        },

        resetWatchList: (state) => {
            state.value = {};
            state.watchList = [];
            state.status = "idle";
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchCurrencyRates.fulfilled, (state, action) => {
                state.status = "idle";
                state.value = action.payload;
            })
            .addCase(fetchCurrencyRates.pending, (state, _) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchCurrencyRates.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            })
    }
})

export const {addCurrencyToWatchList, removeCurrencyFromWatchList, resetWatchList,  } = currencyWatchListSlice.actions;

export default currencyWatchListSlice.reducer;