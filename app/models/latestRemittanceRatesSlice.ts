import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { CurrencyRateApi } from "@/app/api/CurrencyRateApi";
import {CurrencyRateResponseDTO} from "@/app/api/dto/CurrencyRateResponseDTO";



export const fetchLatestCurrencyRates = createAsyncThunk(
    "latestRemittanceRatesSlice/fetchLatestCurrencyRates",
    async (_, thunkAPI) => {
        try {
            let result;
            const currencyRateApi = new CurrencyRateApi();
            currencyRateApi.setUploader("admin123")
            currencyRateApi.setSource("CB Bank Worker Remittance")
            const response = await currencyRateApi.getLatestCurrencyRates();
            if ("data" in response) {
                const desiredOrder = ["USD", "THB", "SGD", "CNY", "GBP", "EUR", "MYR", "JPY", "KRW", "INR", "AED"];
                const data = response.data as CurrencyRateResponseDTO[];

                result = data.sort((a, b) => {
                    let indexA = desiredOrder.indexOf(a.currencyCode);
                    let indexB = desiredOrder.indexOf(b.currencyCode);

                    if(indexB === -1) {
                        indexB = Infinity;
                    }

                    if(indexA === -1) {
                        indexA = Infinity;
                    }

                    if (indexA > indexB) {
                        return 1;
                    } else {
                        return -1;
                    }


                });
            }
            return result;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message || "Failed to fetch latest currency rates");
        }
    }
);

export const latestRemittanceRatesSlice = createSlice({
    name: "latestRemittanceRatesSlice",
    initialState: {
        status: "idle" as "idle" | "loading" | "failed",
        value: [] as object[],
        error: null as string | null,
    },
    reducers: {
        resetCurrencyRateRecords: (state) => {
            state.value = [];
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
                state.value = action.payload as object[];
            })
            .addCase(fetchLatestCurrencyRates.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            });
    },
});

export const { resetCurrencyRateRecords } = latestRemittanceRatesSlice.actions;

export default latestRemittanceRatesSlice.reducer;
