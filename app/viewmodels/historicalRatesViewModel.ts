import { useSelector, useDispatch } from 'react-redux';
import {
    fetchHistoricalCurrencyRates,
    resetHistoricalRates,
    setCurrencyCode,
    setStartDate,
    setEndDate, setSource, setUploader,
} from '@/app/models/historicalRateSlice';

export const useHistoricalRatesViewModel = () => {

    // @ts-ignore
    const sliceStatus: string = useSelector(state => state.historicalRates.status);

    // @ts-ignore
    const startDateString: string = useSelector(state => state.historicalRates.startDate);

    // @ts-ignore
    const endDateString: string = useSelector(state => state.historicalRates.endDate);

    // @ts-ignore
    const sliceError: string = useSelector(state => state.historicalRates.error);

    // @ts-ignore
    const historicalRateRecords: object[] = useSelector(state => state.historicalRates.data);

    // @ts-ignore
    const historicalRateRecordsCount: number = useSelector(state => state.historicalRates.totalCount);

    // @ts-ignore
    const selectedCurrencyCode: string = useSelector(state => state.historicalRates.currencyCode);

    const historicalRatesDispatch = useDispatch();

    const resetHistoricalRatesViewModel = () => {
        try {
            historicalRatesDispatch(resetHistoricalRates());
        } catch (error) {
            console.error('Failed to reset historical rate records', error);
        }
    };

    const selectCurrency = (currencyCode: string) : string | null => {
        try{
            historicalRatesDispatch(setCurrencyCode(currencyCode))
            return currencyCode;
        }  catch (error) {
            console.error('Failed to set currency code', error);
            return null
        }
    }

    const setStartDateAsString = (startDate: string) : string | null => {
        try{
            historicalRatesDispatch(setStartDate(startDate))
            return startDate;
        }  catch (error) {
            console.error('Failed to set start code', error);
            return null
        }
    }

    const setEndDateAsString = (endDate: string) : string | null => {
        try{
            historicalRatesDispatch(setEndDate(endDate))
            return endDate;
        }  catch (error) {
            console.error('Failed to set end date', error);
            return null
        }
    }

    const setSourceAsString = (source: string): string | null => {
        try {
            historicalRatesDispatch(setSource(source));
            return source;
        } catch (error) {
            console.error('Failed to set source', error);
            return null;
        }
    };

    const setUploaderAsString = (uploader: string): string | null => {
        try {
            historicalRatesDispatch(setUploader(uploader));
            return uploader;
        } catch (error) {
            console.error('Failed to set uploader', error);
            return null;
        }
    };


    const refreshHistoricalRateRecords = (currencyCode: string, startDate: string, endDate: string, skip: string, limit: string) => {
        try {
            const query = {
                Skip: skip,
                Limit: limit,
            }

            // @ts-ignore
            selectCurrency(currencyCode);
            setStartDateAsString(startDate);
            setEndDateAsString(endDate);

            // @ts-ignore
            historicalRatesDispatch(fetchHistoricalCurrencyRates(query));
        } catch (error) {
            console.error('Failed to refresh historical rate records', error);
        }
    };

    return {
        sliceStatus,
        sliceError,
        historicalRateRecords,
        selectedCurrencyCode,
        startDateString,
        endDateString,
        historicalRateRecordsCount,
        selectCurrency,
        setStartDateAsString,
        setEndDateAsString,
        setUploaderAsString,
        setSourceAsString,
        historicalRatesDispatch,
        refreshHistoricalRateRecords,
        resetHistoricalRatesViewModel,

    };
};
