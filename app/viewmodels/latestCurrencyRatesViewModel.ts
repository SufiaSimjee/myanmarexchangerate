import { useSelector, useDispatch } from 'react-redux';

import {fetchLatestCurrencyRates, resetCurrencyRateRecords} from "@/app/models/latestCurrencyRatesSlice";

export const useLatestCurrencyRatesViewModel = () =>{

    // @ts-ignore
    const sliceStatus: string  = useSelector(state => state.latestCurrencyRate.status);

    // @ts-ignore
    const sliceError: string  = useSelector(state => state.latestCurrencyRate.Error);

    // @ts-ignore
    const latestCurrencyRateRecords: object[] = useSelector(state => state.latestCurrencyRate.value);

    const latestCurrencyRateDispatch = useDispatch();

    const resetLatestCurrencyRateViewModel = () =>{
        try{
            latestCurrencyRateDispatch(resetCurrencyRateRecords());
            refreshCurrencyRateRecords();
        } catch(error){
            console.error("Failed to reset currency rate records", error);
        }
    }

    const refreshCurrencyRateRecords = ()=>{
        try{
            // @ts-ignore
            latestCurrencyRateDispatch(fetchLatestCurrencyRates());
        } catch(error){
            console.error("Failed to refresh currency rate records", error);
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