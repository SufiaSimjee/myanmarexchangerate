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
    totalCount: number;
    data: CurrencyRateResponseDTO[];
    error: string | null;
    source: string;
    uploader: string;

};


const initialState: HistoricalRateState = {
    status: 'idle',
    currencyCode: '',
    startDate: '',
    endDate: '',
    totalCount: 0,
    data: [],
    error: null,
    source: '',
    uploader: '',
};

// Async thunk to fetch historical currency rates
export const fetchHistoricalCurrencyRates = createAsyncThunk<
    { data: CurrencyRateResponseDTO[]; totalCount: number },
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

            // @ts-ignore
            const source = await thunkAPI.getState().historicalRates.source;

            // @ts-ignore
            const uploader = await thunkAPI.getState().historicalRates.uploader;

            if (source){
                currencyRateApi.setSource(source);
            } else {
                return thunkAPI.rejectWithValue('Please Provide Source');
            }

            if (uploader){
                currencyRateApi.setUploader(uploader);
            } else {
                return thunkAPI.rejectWithValue('Please Provide Uploader Username');
            }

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
                return {
                    data: response.data as CurrencyRateResponseDTO[],
                    totalCount: response.totalCount as number
                }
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
            state.totalCount = 0,
            state.status = 'idle';
            state.error = null;
            state.source = '';   // Reset source
            state.uploader = ''; // Reset uploader
        },

        setCurrencyCode: (state, action) => {
            state.currencyCode = action.payload;
        },


        setStartDate: (state, action) => {
            state.startDate = action.payload;
        },

        setEndDate: (state, action) => {
            state.endDate = action.payload;
        },


        setSource: (state, action) => {  // New action for source
            state.source = action.payload;
        },

        setUploader: (state, action) => {  // New action for uploader
            state.uploader = action.payload;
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
                if("data" in action.payload){
                    state.data = action.payload?.data as CurrencyRateResponseDTO[];
                }

                if("totalCount" in action.payload){
                    state.totalCount = action.payload?.totalCount as number;
                }

            })
            .addCase(fetchHistoricalCurrencyRates.rejected, (state, action) => {
                state.status = 'failed';
                state.data = []
                state.error = action.payload as string ?? 'Unknown error occurred';
            });
    },
});

export const { resetHistoricalRates, setCurrencyCode, setStartDate, setEndDate, setSource, setUploader } = historicalRatesSlice.actions;
export default historicalRatesSlice.reducer;
