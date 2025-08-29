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


export class CurrencyRateApi {
    private baseUrl = "https://myanmarexchangerateapi.onrender.com/currency";
    private source: string = 'Myanmar Market Price';
    private uploader: string = 'admin123';
    private currencyRateApiClient: AxiosInstance;

    constructor(baseUrl?: string, source?: string, uploader?:string) {
        if (source) {
            this.source = source;
        }

        if (uploader) {
            this.uploader = uploader;
        }

        if (baseUrl) {
            this.baseUrl = baseUrl;
        }

        this.currencyRateApiClient = axios.create({
            baseURL: this.baseUrl,
            timeout: 60000,
            responseType: "json",
            params: {
                source: this.source,
                uploader: this.uploader,
            }
        })
    }

    private recreateApiClient(){
        try{
            this.currencyRateApiClient = axios.create({
                baseURL: this.baseUrl,
                timeout: 60000,
                responseType: "json",
                params: {
                    source: this.source,
                    uploader: this.uploader,
                }
            })
        } catch(e){
            console.log('Failed To Create Axios Instance: ' + e);
        }
    }

    public getBaseUrl(): string {
        return this.baseUrl;
    }

    public getSource():string{
        return this.source;
    }

    public getUploader():string {
        return this.uploader;
    }

    public setBaseUrl(baseUrl: string): string {
        this.baseUrl = baseUrl;
        this.recreateApiClient();
        return this.baseUrl;
    }

    public setSource(source: string): string {
        this.source = source;
        this.recreateApiClient();
        return this.source;
    }

    public setUploader(uploader: string): string {
        this.uploader = uploader;
        this.recreateApiClient();
        return this.uploader;
    }

    private generateErrorMessageDto(error:any): ErrorMessageDTO{
        try{
            const axiosError = error instanceof AxiosError ? error : undefined;
            if (axiosError) {
                if (error.response.data && "message" in error.response.data) {
                    console.error("Failed to fetch latest currency rates:", error.response.data);
                    return error.response.data;
                }
            }
            return {
                message: error instanceof Error ? error.message : "Unknown error",
                details: error ? error.response: undefined,
            } as ErrorMessageDTO;
        } catch(error) {
            console.error("Failed to generate ErrorMessageDto:", error);
            return {message: "Unknown Error"} as ErrorMessageDTO;
        }
    }

    async getUploaderList(skip:number = 0, limit:number = 3):Promise<CurrencyRateResponseMessage<UploaderListDTO[]> | ErrorMessageDTO>{
        try {
            const axiosConfig = {
                method: 'get',
                url: `/uploaderList`,
                params: {
                    skip: skip,
                    limit: limit,
                }

            };

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<UploaderListDTO[]>>(axiosConfig);
            return response.data;
        } catch (error: any) {
            return this.generateErrorMessageDto(error);
        }
    }

    async getSourceList(skip:number = 0, limit:number = 3):Promise<CurrencyRateResponseMessage<SourceListDTO[]> | ErrorMessageDTO>{
        try {
            const axiosConfig = {
                method: 'get',
                url: `/sourceList`,
                params: {
                    skip: skip,
                    limit: limit,
                }
            };

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<SourceListDTO[]>>(axiosConfig);
            return response.data;
        } catch (error: any) {
            return this.generateErrorMessageDto(error);
        }
    }

    async getCurrencyList(skip:number = 0, limit:number = 3):Promise<CurrencyRateResponseMessage<CurrencyListDTO[]> | ErrorMessageDTO>{
        try {
            const axiosConfig = {
                method: 'get',
                url: `/currencyList`,
                params: {
                    skip: skip,
                    limit: limit,
                }
            };

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyListDTO[]>>(axiosConfig);
            return response.data;
        } catch (error: any) {
            return this.generateErrorMessageDto(error);
        }
    }

    async getAvailableUploaderAndSource(currencyCode:string, skip:number = 0, limit:number = 3):Promise<CurrencyRateResponseMessage<CurrencyRateUploaderAndSourceListDTO[]> | ErrorMessageDTO>{
        try {
            const axiosConfig = {
                method: 'get',
                url: `/findUploader&Source/${currencyCode}`,
                params: {
                    skip: skip,
                    limit: limit,
                }
            };
            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateUploaderAndSourceListDTO[]>>(axiosConfig);
            return response.data;
        } catch (error: any) {
            return this.generateErrorMessageDto(error);
        }
    }


    async getLatestCurrencyRates():Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]> | ErrorMessageDTO>{
        try {
            const axiosConfig = {
                method: 'get',
                url: `/all/latest`
            };

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]>>(axiosConfig);
            return response.data;
        } catch (error: any) {
            return this.generateErrorMessageDto(error);
        }
    }

    async getLatestCurrencyRate(currencyCode: string):Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO> | ErrorMessageDTO>{
        try {
            const axiosConfig = {
                method: 'get',
                url: `/${currencyCode}/latest`
            };

            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO>>(axiosConfig);
            return response.data;
        } catch (error: any) {
            return this.generateErrorMessageDto(error);
        }
    }

    async getCurrencyRate(currencyCode: string, date: string, skip:number = 0, limit: number = 3):Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]> | ErrorMessageDTO>{
        try {
            const axiosConfig = {
                method: 'get',
                url: `/${currencyCode}/${date}`,
                params: {
                    skip: skip,
                    limit: limit,
                }
            };
            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]>>(axiosConfig);
            return response.data;
        } catch (error: any) {
            return this.generateErrorMessageDto(error)
        }
    }

    async getCurrencyRateBetweenSpecifiedDate(currencyCode: string, fromDate: string, toDate:string, skip:number = 0, limit: number = 0):Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]> | ErrorMessageDTO>{
        try {
            const axiosConfig = {
                method: 'get',
                url: `/${currencyCode}/${fromDate}/${toDate}`,
                params: {
                    skip: skip,
                    limit: limit,
                }
            };
            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO[]>>(axiosConfig);
            return response.data;
        } catch (error: any) {
            return this.generateErrorMessageDto(error)
        }
    }

    async getHighestCurrencyRateForSelectedDate(currencyCode: string, date: string):Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO> | ErrorMessageDTO>{
        try {
            const axiosConfig = {
                method: 'get',
                url: `/${currencyCode}/${date}/highest`,
            };
            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO>>(axiosConfig);
            return response.data;
        } catch (error: any) {
            return this.generateErrorMessageDto(error)
        }
    }

    async getLowestCurrencyRateForSelectedDate(currencyCode: string, date: string):Promise<CurrencyRateResponseMessage<CurrencyRateResponseDTO> | ErrorMessageDTO>{
        try {
            const axiosConfig = {
                method: 'get',
                url: `/${currencyCode}/${date}/lowest`,
            };
            const response = await this.currencyRateApiClient<CurrencyRateResponseMessage<CurrencyRateResponseDTO>>(axiosConfig);
            return response.data;
        } catch (error: any) {
            return this.generateErrorMessageDto(error)
        }
    }

}


