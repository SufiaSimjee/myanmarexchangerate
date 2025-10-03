import { useSelector, useDispatch } from 'react-redux';

import {fetchLatestCurrencyRates, resetCurrencyRateRecords} from "@/app/models/latestMyanmarGoldRateSlice";

export const useLatestMyanmarGoldRateViewModel = () =>{

    // @ts-ignore
    const sliceStatus: string  = useSelector(state => state.latestMyanmarGoldRate.status);

    // @ts-ignore
    const sliceError: string  = useSelector(state => state.latestMyanmarGoldRate.Error);

    // @ts-ignore
    const latestCurrencyRateRecords: object[] = useSelector(state => state.latestMyanmarGoldRate.value);

    const latestCurrencyRateDispatch = useDispatch();

    const resetLatestCurrencyRateViewModel = () =>{
        try{
            latestCurrencyRateDispatch(resetCurrencyRateRecords());
            refreshCurrencyRateRecords();
        } catch(error){
            console.error("Failed to reset gold rate records", error);
        }
    }

    const refreshCurrencyRateRecords = ()=>{
        try{
            // @ts-ignore
            latestCurrencyRateDispatch(fetchLatestCurrencyRates());
        } catch(error){
            console.error("Failed to refresh gold rate records", error);
        }

    }

    return {
        sliceStatus,
        sliceError,
        latestCurrencyRateRecords,
        latestCurrencyRateDispatch,
        refreshCurrencyRateRecords,
        resetLatestCurrencyRateViewModel
    }
}