// @ts-nocheck

import React from "react";
import { Text, XStack, YStack, Card } from "tamagui";
import { CurrencyRateResponseDTO } from "../api/dto/CurrencyRateResponseDTO";
import { fmtDate, fmtMMK, fmtTime } from "../helpers/formatData";

export const mockCurrencyRates: CurrencyRateResponseDTO = {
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
    percentageChange: {
        buyRateChange: 0,
        buyRateChangeInPercentage: "0",
        sellRateChange: 0,
        sellRateChangeInPercentage: "0",
    },
};

function renderRateChange(change?: string | number) {
    if (!change || change.toString() === "0" || change.toString() === "0.00") {
        return <Text fontSize={16} color="gray">(No Change)</Text>;
    }

    const isNegative = change.toString().includes("-");
    return (
        <Text fontSize={16} color={isNegative ? "red" : "green"}>
            ({change})
        </Text>
    );
}

export default function CurrencyRateCard({ currencyRate }: { currencyRate?: CurrencyRateResponseDTO }) {
    const data = currencyRate || mockCurrencyRates;

    return (
        <Card elevate bordered borderRadius={20} padding="$4" backgroundColor="#fff" width="100%">
            {/* Header */}
            <XStack justifyContent="space-between" alignItems="center" marginBottom="$3">
                <XStack alignItems="center" space="$2">
                    <Text fontSize={18}>{data.currencyIcon}</Text>
                    <Text fontSize={18}>{data.currencyName}</Text>
                </XStack>

                <Text
                    fontSize={16}
                    backgroundColor="#f0f0f0"
                    borderRadius={12}
                    paddingHorizontal="$2"
                    paddingVertical="$1"
                >
                    {fmtTime(data.uploadedDate)}
                </Text>
            </XStack>

            {/* Buy Rate */}
            <XStack alignItems="center" justifyContent="space-between" marginBottom="$2">
                <Text fontSize={16} fontWeight="600" color="$black1">Buy</Text>
                <YStack alignItems="center" space="$1">
                    <Text fontSize={20} fontWeight="700">{fmtMMK(data.buyRate)}</Text>
                    {renderRateChange(data?.percentageChange?.buyRateChangeInPercentage)}
                </YStack>
            </XStack>

            {/* Sell Rate */}
            <XStack alignItems="center" justifyContent="space-between" marginBottom="$3">
                <Text fontSize={16} fontWeight="600" color="$black1">Sell</Text>
                <YStack alignItems="center" space="$1">
                    <Text fontSize={20} fontWeight="700">{fmtMMK(data.sellRate)}</Text>
                    {renderRateChange(data?.percentageChange?.sellRateChangeInPercentage)}
                </YStack>
            </XStack>

            {/* Footer */}
            <XStack
                justifyContent="space-between"
                alignItems="center"
                borderTopWidth={1}
                borderColor="#eee"
                paddingTop="$2"
            >
                <Text color="#666" fontSize={16}>{data.source}</Text>
                <Text color="#666" fontSize={16}>{fmtDate(data.updatedAt ?? data.uploadedDate)}</Text>
            </XStack>
        </Card>
    );
}
