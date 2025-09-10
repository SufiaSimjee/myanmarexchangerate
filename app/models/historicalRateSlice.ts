import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { CurrencyRateApi } from '@/app/api/CurrencyRateApi';
import { CurrencyRateResponseDTO } from '@/app/api/dto/CurrencyRateResponseDTO';

type HistoricalRateQuery = {
    currencyCode: string;
    From: string;
    To: string;
    Skip?: number;
    Limit?: number;
};

type HistoricalRateState = {
    status: 'idle' | 'loading' | 'failed';
    currencyCode: string;
    startDate: string;
    endDate: string;
    data: CurrencyRateResponseDTO[];
    error: string | null;
};


const initialState: HistoricalRateState = {
    status: 'idle',
    currencyCode: '',
    startDate: '',
    endDate: '',
    data: [],
    error: null,
};

// Async thunk to fetch historical currency rates
export const fetchHistoricalCurrencyRates = createAsyncThunk<
    CurrencyRateResponseDTO[],
    HistoricalRateQuery,
    { rejectValue: string }
>(
    'historicalRates/fetch',
    async (query, thunkAPI) => {
        try {
            const currencyRateApi = new CurrencyRateApi();
            // @ts-ignore
            const currencyCode = await thunkAPI.getState().historicalRates.currencyCode;
            // @ts-ignore
            const startDate = await thunkAPI.getState().historicalRates.startDate;
            // @ts-ignore
            const endDate = await thunkAPI.getState().historicalRates.endDate;

            let response;

            if(startDate === endDate || endDate === "" || endDate === undefined){
                response = await currencyRateApi.getCurrencyRate(
                    currencyCode,
                    startDate,
                    query.Skip,
                    query.Limit
                );
            }

            if (startDate && endDate){
                response = await currencyRateApi.getCurrencyRateBetweenSpecifiedDate(
                    currencyCode,
                    startDate,
                    endDate,
                    query.Skip,
                    query.Limit
                );
            }


            if ('data' in response!!) {
                return response.data as CurrencyRateResponseDTO[];
            } else {
                return thunkAPI.rejectWithValue('No data found in response');
            }
        } catch (error: any) {
            return thunkAPI.rejectWithValue(
                error?.message || 'Failed to fetch historical rates'
            );
        }
    }
);

const historicalRatesSlice = createSlice({
    name: 'historicalRates',
    initialState,
    reducers: {
        resetHistoricalRates: (state) => {
            state.data = [];
            state.currencyCode = '';
            state.startDate = '';
            state.endDate = '';
            state.status = 'idle';
            state.error = null;
        },

        setCurrencyCode: (state, action) => {
            state.currencyCode = action.payload;
        },

        setStartDate: (state, action) => {
            state.startDate = action.payload;
        },

        setEndDate: (state, action) => {
            state.endDate = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchHistoricalCurrencyRates.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchHistoricalCurrencyRates.fulfilled, (state, action) => {
                state.status = 'idle';
                state.data = action.payload;
            })
            .addCase(fetchHistoricalCurrencyRates.rejected, (state, action) => {
                state.status = 'failed';
                state.data = []
                state.error = action.payload ?? 'Unknown error occurred';
            });
    },
});

export const { resetHistoricalRates, setCurrencyCode, setStartDate, setEndDate } = historicalRatesSlice.actions;
export default historicalRatesSlice.reducer;
