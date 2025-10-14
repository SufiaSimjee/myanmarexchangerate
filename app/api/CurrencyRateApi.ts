import {
    CurrencyListDTO,
    CurrencyRateResponseDTO,
    CurrencyRateResponseMessage,
    CurrencyRateUploaderAndSourceListDTO,
    SourceListDTO,
    UploaderListDTO
} from "./dto/CurrencyRateResponseDTO";
import {ErrorMessageDTO} from "./dto/ErrorMessageDTO";
import axios, {AxiosError, AxiosInstance} from "axios";
import NetInfo from '@react-native-community/netinfo'



import {localStorage} from '@/app/helpers/localStorage'




export class CurrencyRateApi {
    private baseUrl: string = localStorage.getString("baseUrl") || "https://myanmarexchangerateapi.onrender.com/currency";
    private defaultSource: string = localStorage.getString("defaultSource") || 'Myanmar Market Price';
    private defaultUploader: string = localStorage.getString("defaultUploader") || 'admin123';
    private currencyRateApiClient: AxiosInstance = axios.create({
        baseURL: this.baseUrl,
        timeout: 120000,
        responseType: "json",
        params: {
            source: this.defaultSource,
            uploader: this.defaultUploader,
        }
    });

    constructor(baseUrl?: string, defaultSource?: string, defaultUploader?:string) {
        if (defaultSource) {
            this.setDefaultSource(defaultSource);
        }

        if (defaultUploader) {
            this.setDefaultUploader(defaultUploader);
        }

        if (baseUrl) {
            this.setBaseUrl(baseUrl);
        }

        this.createApiClient();
    }

    private createApiClient(){
        try {
            this.currencyRateApiClient = axios.create({
                baseURL: this.baseUrl,
                timeout: 120000,
                responseType: "json",
                params: {
                    source: this.defaultSource,
                    uploader: this.defaultUploader,
                }
            });

            if(this.currencyRateApiClient !== undefined){
                // @ts-ignore
                this.currencyRateApiClient.interceptors.request.use(
                    async (config)=>{
                    const networkState = await NetInfo.fetch();
                    if(networkState){
                        if(networkState.isInternetReachable === false || networkState.isConnected === false){
                            const networkError: AxiosError = new AxiosError ("Network Error")
                            networkError.isAxiosError = true;
                            console.log(networkError);
                            throw networkError;
                        }
                    }
                    return config;
                })
            }

        } catch(error: any){
            console.log('Failed To Create Axios Instance: ', error.message);
        }
    }

    public getBaseUrl(): string {
        return this.baseUrl;
    }

    public getSource():string{
        return this.defaultSource;
    }

    public getUploader():string {
        return this.defaultUploader;
    }

    public setBaseUrl(baseUrl: string): string | null {
        try{
            this.baseUrl = baseUrl;
            localStorage.set("baseUrl", this.baseUrl);
            this.createApiClient();
            return this.baseUrl;
        } catch (error: any){
            console.log("Failed to set base url: ", error.message);
            return null;
        }
    }

    public setDefaultSource(source: string): string | null {
        try{
            this.defaultSource = source;
            localStorage.set("defaultSource", source);
            this.createApiClient();
            return this.defaultSource;
        } catch (error: any){
            console.log("Failed to set default source: ", error.message);
            return null;
        }
    }

    public setSource(source: string): string | null {
        try{
            this.defaultSource = source;
            this.createApiClient();
            return this.defaultSource;
        } catch (error: any){
            console.log("Failed to set source: ", error.message);
            return null;
        }
    }

    public setDefaultUploader(uploader: string): string | null {
        try{
            this.defaultUploader = uploader;
            localStorage.set("defaultUploader", uploader);
            this.createApiClient();
            return this.defaultUploader;
        } catch (error: any){
            console.log("Failed to set defaultUploader: ", error.message);
            return null;
        }

    }

    public setUploader(uploader: string): string | null {
        try{
            this.defaultUploader = uploader;
            this.createApiClient();
            return this.defaultUploader;
        } catch (error: any){
            console.log("Failed to set Uploader: ", error.message);
            return null;
        }

    }


    private async retrieveCache<T>(requestURL: string): Promise<T | null> {
        try {
            const cached = localStorage.getString(requestURL);
            if (cached) {
                const cache = JSON.parse(cached) as T & { fromCached?: boolean };
                cache.fromCached = true;
                console.log("Cached data found");
                return cache as T;
            } else {
                console.log("No cached data available");
                return null;
            }
        } catch (error) {
            console.log("Failed to retrieve or parse cache:", error);
            return null;
        }
    }


    private async handleError<T>(error: any, requestURL?: string): Promise<ErrorMessageDTO | Awaited<T>> {
        try {
            const axiosError = error instanceof AxiosError ? error : undefined;
            let isNetworkError = error.message.toString().includes("Network Error");

            if (isNetworkError && requestURL) {
                const cached = await this.retrieveCache<T>(requestURL);
                if (cached) {
                    return cached;
                }
            }

            if (axiosError) {
                const responseData = axiosError.response?.data;
                const status = axiosError.response?.status;

                if (status === 429) {
                    console.error("Rate limit exceeded:", responseData);

                    if (requestURL) {
                        const cached = await this.retrieveCache<T>(requestURL);
                        if (cached) {
                            return cached;
                        }
                    }
                    return {
                        message: "Too many requests. Please try again later.",
                        details: undefined,
                    } as ErrorMessageDTO;
                }

                if (responseData && typeof responseData === "object" && "message" in responseData) {
                    console.error("Failed to fetch latest currency rates:", responseData);
                    return responseData;
                }
            }

            console.log(axiosError);

            return {
                message: error instanceof Error ? error.message : "Unknown error",
                details: axiosError?.response,
            } as ErrorMessageDTO;
        } catch (err) {
            console.error("Failed to generate ErrorMessageDto:", err);
            return { message: "Unknown Error" } as ErrorMessageDTO;
        }
    }


    async getUploaderList(skip:number = 0, limit:number = 3):Promise<CurrencyRateResponseMessage<UploaderListDTO[]> | ErrorMessageDTO>{
        let requestURL: string | undefined;
        try {
            const axiosConfig = {
                method: 'get',
                url: `/uploaderList`,
                params: {
                    skip: skip,
                    limit: limit,
                }

            };

            requestURL = this.currencyRateApiClient.getUri(axiosConfig);

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<UploaderListDTO[]>>(axiosConfig);

            let result = response.data;
            localStorage.set(requestURL, JSON.stringify(result));
            result.fromCached = false;
            return result;

        } catch (error: any) {
            return await this.handleError<CurrencyRateResponseMessage<UploaderListDTO[]>>(error, requestURL);
        }
    }

    async getSourceList(skip:number = 0, limit:number = 3):Promise<CurrencyRateResponseMessage<SourceListDTO[]> | ErrorMessageDTO>{
        let requestURL: string | undefined;
        try {
            const axiosConfig = {
                method: 'get',
                url: `/sourceList`,
                params: {
                    skip: skip,
                    limit: limit,
                }
            };

            requestURL = this.currencyRateApiClient.getUri(axiosConfig);

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<SourceListDTO[]>>(axiosConfig);

            let result = response.data;
            localStorage.set(requestURL, JSON.stringify(result));
            result.fromCached = false;
            return result;

        } catch (error: any) {
            return await this.handleError<CurrencyRateResponseMessage<SourceListDTO[]>>(error, requestURL);

        }
    }

    async getCurrencyList(skip:number = 0, limit:number = 3):Promise<CurrencyRateResponseMessage<CurrencyListDTO[]> | ErrorMessageDTO>{
        let requestURL: string | undefined;
        try {
            const axiosConfig = {
                method: 'get',
                url: `/currencyList`,
                params: {
                    skip: skip,
                    limit: limit,
                }
            };

            requestURL = this.currencyRateApiClient.getUri(axiosConfig);

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyListDTO[]>>(axiosConfig);

            let result = response.data;
            localStorage.set(requestURL, JSON.stringify(result));
            result.fromCached = false;
            return result;

        } catch (error: any) {
            return await this.handleError<CurrencyRateResponseMessage<CurrencyListDTO[]>>(error, requestURL);

        }
    }

    async getAvailableUploaderAndSource(currencyCode:string, skip:number = 0, limit:number = 3):Promise<CurrencyRateResponseMessage<CurrencyRateUploaderAndSourceListDTO[]> | ErrorMessageDTO>{
        let requestURL: string | undefined;
        try {
            const axiosConfig = {
                method: 'get',
                url: `/findUploader&Source/${currencyCode}`,
                params: {
                    skip: skip,
                    limit: limit,
                }
            };

            requestURL = this.currencyRateApiClient.getUri(axiosConfig);

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateUploaderAndSourceListDTO[]>>(axiosConfig);

            let result = response.data;
            localStorage.set(requestURL, JSON.stringify(result));
            result.fromCached = false;
            return result;

        } catch (error: any) {
            return await this.handleError<CurrencyRateResponseMessage<CurrencyRateUploaderAndSourceListDTO[]>>(error, requestURL);
        }
    }


    async getLatestCurrencyRates(): Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]> | ErrorMessageDTO> {
        let requestURL: string | undefined;

        try {
            const axiosConfig = {
                method: 'get',
                url: `/all/latest`,
            };


            requestURL = this.currencyRateApiClient.getUri(axiosConfig);

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]>>(axiosConfig);

            let result = response.data;
            localStorage.set(requestURL, JSON.stringify(result));
            result.fromCached = false;
            return result;

        } catch (error: any) {
            return await this.handleError<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]>>(error, requestURL);
        }
    }

    async getLatestCurrencyRate(currencyCode: string):Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO> | ErrorMessageDTO>{
        let requestURL: string | undefined;
        try {
            const axiosConfig = {
                method: 'get',
                url: `/${currencyCode}/latest`
            };

            requestURL = this.currencyRateApiClient.getUri(axiosConfig);

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO>>(axiosConfig);

            let result = response.data;
            localStorage.set(requestURL, JSON.stringify(result));
            result.fromCached = false;
            return result;

        } catch (error: any) {
            return await this.handleError<CurrencyRateResponseMessage<CurrencyRateResponseDTO>>(error, requestURL);
        }
    }

    async getCurrencyRate(currencyCode: string, date: string, skip:number = 0, limit: number = 3):Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]> | ErrorMessageDTO>{
        let requestURL: string | undefined;
        try {
            const axiosConfig = {
                method: 'get',
                url: `/${currencyCode}/${date}`,
                params: {
                    skip: skip,
                    limit: limit,
                }
            };

            requestURL = this.currencyRateApiClient.getUri(axiosConfig);

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]>>(axiosConfig);

            let result = response.data;
            localStorage.set(requestURL, JSON.stringify(result));
            result.fromCached = false;
            return result;

        } catch (error: any) {
            return await this.handleError<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]>>(error, requestURL);
        }
    }

    async getCurrencyRateBetweenSpecifiedDate(currencyCode: string, fromDate: string, toDate:string, skip:number = 0, limit: number = 0):Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]> | ErrorMessageDTO>{
        let requestURL: string | undefined;
        try {
            const axiosConfig = {
                method: 'get',
                url: `/${currencyCode}/${fromDate}/${toDate}`,
                params: {
                    skip: skip,
                    limit: limit,
                }
            };

            requestURL = this.currencyRateApiClient.getUri(axiosConfig);

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]>>(axiosConfig);

            let result = response.data;
            localStorage.set(requestURL, JSON.stringify(result));
            result.fromCached = false;
            return result;

        } catch (error: any) {
            return await this.handleError<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]>>(error, requestURL);
        }
    }

    async getHighestCurrencyRateForSelectedDate(currencyCode: string, date: string):Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO> | ErrorMessageDTO>{
        let requestURL: string | undefined;
        try {
            const axiosConfig = {
                method: 'get',
                url: `/${currencyCode}/${date}/highest`,
            };

            requestURL = this.currencyRateApiClient.getUri(axiosConfig);

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO>>(axiosConfig);

            let result = response.data;
            localStorage.set(requestURL, JSON.stringify(result));
            result.fromCached = false;
            return result;

        } catch (error: any) {
            return await this.handleError<CurrencyRateResponseMessage<CurrencyRateResponseDTO>>(error, requestURL);
        }
    }

    async getLowestCurrencyRateForSelectedDate(currencyCode: string, date: string):Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO> | ErrorMessageDTO>{
        let requestURL: string | undefined;
        try {
            const axiosConfig = {
                method: 'get',
                url: `/${currencyCode}/${date}/lowest`,
            };

            requestURL = this.currencyRateApiClient.getUri(axiosConfig);

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO>>(axiosConfig);

            let result = response.data;
            localStorage.set(requestURL, JSON.stringify(result));
            result.fromCached = false;
            return result;

        } catch (error: any) {
            return await this.handleError<CurrencyRateResponseMessage<CurrencyRateResponseDTO>>(error, requestURL);
        }
    }

}

export const CurrencyRateApiInstance = new CurrencyRateApi();

export default CurrencyRateApiInstance


