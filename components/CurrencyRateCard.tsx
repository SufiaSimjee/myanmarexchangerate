import React, { useEffect, useState } from "react";
import { Text, XStack, YStack, Heading, H1, H2, H3, H4, H5, H6, Input, Image, Button, Label, Card, } from 'tamagui'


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
    createdAt?: string | Date,
    updatedAt?: string | Date
}

export const mockCurrencyRates: CurrencyRateResponseDTO[] = [
    {
        _id: "1",
        currencyName: "United States Dollar",
        currencyCode: "USD",
        currencyIcon: "🇺🇸",
        unit: 1,
        buyRate: 4245,
        sellRate: 4330,
        source: "Myanmar Market Price",
        uploadedDate: new Date(),
        uploadedBy: "admin123",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        _id: "2",
        currencyName: "Euro",
        currencyCode: "EUR",
        currencyIcon: "🇪🇺",
        unit: 1,
        buyRate: 4965,
        sellRate: 5065,
        source: "Myanmar Market Price",
        uploadedDate: new Date(),
        uploadedBy: "admin123",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        _id: "3",
        currencyName: "British Pound",
        currencyCode: "GBP",
        currencyIcon: "🇬🇧",
        unit: 1,
        buyRate: 5745,
        sellRate: 5850,
        source: "Myanmar Market Price",
        uploadedDate: new Date(),
        uploadedBy: "admin123",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        _id: "4",
        currencyName: "Thai Baht",
        currencyCode: "THB",
        currencyIcon: "🇹🇭",
        unit: 100,
        buyRate: 115,
        sellRate: 120,
        source: "Myanmar Market Price",
        uploadedDate: new Date(),
        uploadedBy: "admin123",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        _id: "5",
        currencyName: "Singapore Dollar",
        currencyCode: "SGD",
        currencyIcon: "🇸🇬",
        unit: 1,
        buyRate: 3100,
        sellRate: 3180,
        source: "Myanmar Market Price",
        uploadedDate: new Date(),
        uploadedBy: "admin123",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];

// @ts-ignore
export default function CurrencyRateCard(props: CardProps  ){
    // @ts-ignore
    return (
        <>
            <Card elevate size="$4">
                <Card.Header padded>
                    <H5>{mockCurrencyRates[0].uploadedDate.toString()}</H5>
                </Card.Header>

                <Card.Footer padded>
                    <XStack flex={1} />
                    <Button borderRadius="$10">Purchase</Button>
                </Card.Footer>
            </Card>
        </>
    )
}