
import { useSelector, useDispatch } from 'react-redux';

import {fetchLatestCurrencyRates, resetCurrencyRateRecords} from "@/app/models/lastestBankRateSlice";

export const useLatestBankRateViewModel = () =>{

    // @ts-ignore
    const sliceStatus: string  = useSelector(state => state.latestBankRate.status);

    // @ts-ignore
    const sliceError: string  = useSelector(state => state.latestBankRate.Error);

    // @ts-ignore
    const latestCurrencyRateRecords: object[] = useSelector(state => state.latestBankRate.value);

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