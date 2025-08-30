import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { CurrencyRateApi } from "@/api/CurrencyRateApi";

const currencyRateApi = new CurrencyRateApi();


export const fetchLatestCurrencyRates = createAsyncThunk(
    "latestCurrencyRate/fetchLatestCurrencyRates",
    async (_, thunkAPI) => {
        try {
            const result = await currencyRateApi.getLatestCurrencyRates();
            console.log(result);
            return result;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message || "Failed to fetch latest currency rates");
        }
    }
);

export const latestCurrencyRateSlice = createSlice({
    name: "latestCurrencyRate",
    initialState: {
        status: "idle" as "idle" | "loading" | "failed",
        value: {} as any,
        error: null as string | null,
    },
    reducers: {
        reset: (state) => {
            state.value = {};
            state.status = "idle";
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchLatestCurrencyRates.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchLatestCurrencyRates.fulfilled, (state, action) => {
                state.status = "idle";
                state.value = action.payload;
            })
            .addCase(fetchLatestCurrencyRates.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            });
    },
});

export const { reset } = latestCurrencyRateSlice.actions;

export default latestCurrencyRateSlice.reducer;
