export interface PercentageChange{
    buyRateChangeInPercentage: string | number,
    buyRateChange: string | number,
    sellRateChangeInPercentage: string | number,
    sellRateChange: string | number,
}

export interface CurrencyRateResponseDTO {
    _id?: string,
    currencyName?: string,
    currencyCode: string,
    currencyIcon?: string,
    unit: number,
    buyRate: number,
    sellRate: number,
    source: string,
    uploadedDate: string | Date,
    uploadedBy: string,
    percentageChange?: PercentageChange | object | undefined
    createdAt?: string | Date,
    updatedAt?: string | Date
}

export interface UploaderListDTO {
    uploadedBy: string;
}

export interface SourceListDTO {
    source: string,
}

export interface CurrencyListDTO {
    currencyCode: string,
    currencyName: string
}

export interface CurrencyRateUploaderAndSourceListDTO {
    currencyCode: string,
    currencyName: string,
    uploadedBy: string,
    source: string,
}

export interface CurrencyRateResponseMessage<T> {
    message: string,
    fromCached: boolean | undefined | null,
    uploader?: string,
    source?: string,
    totalCount: number,
    skip: number | undefined,
    limit: number | undefined,
    data: CurrencyRateResponseDTO | UploaderListDTO | SourceListDTO | CurrencyListDTO| CurrencyRateUploaderAndSourceListDTO |T
}