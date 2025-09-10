import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {CurrencyRateApiInstance} from "@/app/api/CurrencyRateApi";

import {localStorage} from "@/app/helpers/localStorage";

export interface Uploader {
    username: string;
    [key: string]: any;
}

export interface Source {
    sourceName: string;
    [key: string]: any;
}

export interface Currency {
    currencyName: string;
    currencyCode?: string;
    [key: string]: any;
}

// Slice state type
export interface UploaderListState {
    status: "idle" | "loading" | "failed";
    error: string | null,
    value: {
        uploaderList: Uploader[];
        sourceList: Source[];
        currencyList: Currency[];
        defaultUploader: string;
        defaultSource: string;
    };
}

const initialState: UploaderListState = {
    status: "idle",
    error: null,
    value: {
        uploaderList: [
            {
                username: "admin123",
            }
        ],
        sourceList: [
            {
                sourceName: "Myanmar Market Price"
            },
            {
                sourceName: "KBZ Bank"
            },
            {
                sourceName: "Central Bank of Myanmar"
            }
        ],
        currencyList: [],
        defaultUploader: localStorage.getString("defaultUploader") || 'admin123',
        defaultSource: localStorage.getString("defaultSource") || "Myanmar Market Price",
    },
};


export const fetchUploaderList = createAsyncThunk(
    "latestCurrencyRate/fetchUploaderList",
    async (pagination: object, thunkAPI) => {
        try {
            let result = {};
            const currencyRateApi = CurrencyRateApiInstance;
            if("skip" in pagination && "limit" in pagination){
                // @ts-ignore
                const response = await currencyRateApi.getUploaderList(pagination.skip, pagination.limit);

                if ("data" in response) {
                    result = response.data;
                }
            }
            return result;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message || "Failed to fetch uploader list");
        }
    }
);

export const fetchSourceList = createAsyncThunk(
    "latestCurrencyRate/fetchSourceList",
    async (pagination: object, thunkAPI) => {
        try {
            let result = {};
            const currencyRateApi = CurrencyRateApiInstance;
            if("skip" in pagination && "limit" in pagination){
                // @ts-ignore
                const response = await currencyRateApi.getSourceList(pagination.skip, pagination.limit);


                if ("data" in response) {
                    result = response.data;
                }
            }
            return result;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message || "Failed to fetch source list");
        }
    }
);

export const fetchCurrencyList = createAsyncThunk(
    "latestCurrencyRate/fetchCurrencyList",
    async (pagination: object, thunkAPI) => {
        try {
            let result = {};
            const currencyRateApi = CurrencyRateApiInstance;
            if("skip" in pagination && "limit" in pagination){
                // @ts-ignore
                const response = await currencyRateApi.getCurrencyList(pagination.skip, pagination.limit);

                if ("data" in response) {
                    result = response.data;
                }
            }
            return result;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message || "Failed to fetch currency list");
        }
    }
);


export const uploaderListSlice = createSlice({
    name: 'uploaderList',
    initialState,
    reducers: {
        selectDefaultUploader: (state, action) => {
            state.value.defaultUploader = action.payload as string;
            localStorage.set("defaultUploader", action.payload as string);
        },
        selectDefaultSource: (state, action) => {
            state.value.defaultSource = action.payload as string;
            localStorage.set("defaultSource", action.payload as string);
        },

        resetUploaderListSlice: (state) => {
            state.status = initialState.status;
            state.error = null;
            state.value = initialState.value;
            localStorage.set("defaultSource", initialState.value.defaultSource);
            localStorage.set("defaultUploader", initialState.value.defaultUploader);
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchUploaderList.fulfilled, (state, action) => {
                state.status = "idle";
                state.value.uploaderList = action.payload as Uploader[];
            })
            .addCase(fetchUploaderList.pending, (state, _) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchUploaderList.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            })
            .addCase(fetchSourceList.fulfilled, (state, action) => {
                state.status = "idle";
                state.value.sourceList = action.payload as Source[];
            })
            .addCase(fetchSourceList.pending, (state, _) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchSourceList.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            })

            .addCase(fetchCurrencyList.fulfilled, (state, action) => {
                state.status = "idle";
                state.value.currencyList = action.payload as Currency[];
            })
            .addCase(fetchCurrencyList.pending, (state, _) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchCurrencyList.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            })
    }

})




export const {resetUploaderListSlice, selectDefaultSource, selectDefaultUploader} = uploaderListSlice.actions;

export default uploaderListSlice.reducer;