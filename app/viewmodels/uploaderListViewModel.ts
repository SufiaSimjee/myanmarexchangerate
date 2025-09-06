
import { useSelector, useDispatch } from 'react-redux';
import {fetchCurrencyList, fetchSourceList, fetchUploaderList, resetUploaderListSlice, selectDefaultSource, selectDefaultUploader} from "@/app/models/uploaderListSlice";


export const useUploaderListViewModel = () =>{

    // @ts-ignore
    const sliceStatus: string  = useSelector(state => state.uploaderList.status);
    // @ts-ignore
    const sliceError: string  = useSelector(state => state.uploaderList.Error);
    // @ts-ignore
    const uploaderList: object[] = useSelector(state => state.uploaderList.value.uploaderList);
    // @ts-ignore
    const availableSources: object[] = useSelector(state => state.uploaderList.value.sourceList) ;
    // @ts-ignore
    const availableCurrencies: object[] = useSelector(state => state.uploaderList.value.currencyList) ;
    // @ts-ignore
    const defaultUploader: string = useSelector(state => state.uploaderList.value.defaultUploader) ;
    // @ts-ignore
    const defaultSource: string = useSelector(state => state.uploaderList.value.defaultSource) ;

    const uploaderListDispatch = useDispatch();



    const resetUploaderListViewModel = () =>{
        try{
            uploaderListDispatch(resetUploaderListSlice());
            refreshAll();
        } catch(error){
            console.error("Failed to reset uploaderListViewModel", error);
        }
    }
    const refreshAll = () => {
        try {
            // @ts-ignore
            uploaderListDispatch(fetchUploaderList({ skip: 0, limit: 100 }));
            // @ts-ignore
            uploaderListDispatch(fetchSourceList({ skip: 0, limit: 100 }));
            // @ts-ignore
            uploaderListDispatch(fetchCurrencyList({ skip: 0, limit: 100 }));

            console.log("Refreshing uploader list and related detail...");
        } catch (error) {
            console.error("Failed to refresh uploader, source, or currency lists:", error);
        }
    };

    // Refresh uploader list
    const refreshUploaderList = () => {
        try {
            // @ts-ignore
            uploaderListDispatch(fetchUploaderList({ skip: 0, limit: 100 }));
            console.log("Refreshing uploader list...");
        } catch (error: any) {
            console.error("Failed to refresh uploader list:", error?.message || error);
        }
    };

// Refresh source list
    const refreshSourceList = () => {
        try {
            // @ts-ignore
            uploaderListDispatch(fetchSourceList({ skip: 0, limit: 30 }));
            console.log("Refreshing source list...");
        } catch (error: any) {
            console.error("Failed to refresh source list:", error?.message || error);
        }
    };

// Refresh currency list
    const refreshCurrencyList = () => {
        try {
            // @ts-ignore
            uploaderListDispatch(fetchCurrencyList({ skip: 0, limit: 100 }));
            console.log("Refreshing currency list...");
        } catch (error: any) {
            console.error("Failed to refresh currency list:", error?.message || error);
        }
    };

    const setDefaultUploader = (uploaderName: string) => {
        try {
            let isUploaderExist = false;

            if (uploaderList) {
                for (let i = 0; i < uploaderList.length; i++) {
                    // @ts-ignore
                    if (uploaderList[i].username === uploaderName) {
                        isUploaderExist = true;
                        break;
                    }
                }
                if (isUploaderExist) {
                    uploaderListDispatch(selectDefaultUploader(uploaderName));
                    console.log("Setting default uploader: ", uploaderName);
                    return uploaderName;
                } else {
                    throw new Error(`Invalid uploader name: ${uploaderName}`);
                }
            } else {
                throw new Error("Uploader list is not available");
            }
        } catch (error: any) {
            console.error("Failed to set default uploader:", error?.message || error);
            return null;
        }
    };

    const setDefaultSource = (source: string) => {
        try {
            let isSourceExist = false;

            if (availableSources) {
                for (let i = 0; i < availableSources.length; i++) {

                    // @ts-ignore
                    if (availableSources[i]?.sourceName === source) {
                        isSourceExist = true;
                        break;
                    }
                }
                if (isSourceExist) {
                    uploaderListDispatch(selectDefaultSource(source));
                    console.log("Setting default source: ", source);
                    return source;
                } else {
                    throw new Error(`Invalid source name: ${source}`);
                }
            } else {
                throw new Error("Source list is not available");
            }
        } catch (error: any) {
            console.error("Failed to set default source:", error?.message || error);
            return null;
        }
    };





    return {
        uploaderListDispatch,
        uploaderList,
        availableSources,
        availableCurrencies,
        sliceStatus,
        sliceError,
        defaultUploader,
        defaultSource,
        resetUploaderListViewModel,
        refreshAll,
        refreshUploaderList,
        refreshSourceList,
        refreshCurrencyList,
        setDefaultUploader,
        setDefaultSource,
    }
}












