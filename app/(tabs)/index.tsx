import React, { useEffect, useState } from "react";
import { View, ScrollView, Button, TextInput } from "react-native";
import { Text } from "@/components/ui/text";
import { useUploaderListViewModel } from "../../viewmodels/uploaderListViewModel";
import { useLatestCurrencyRatesViewModel } from "../../viewmodels/latestCurrencyRatesViewModel";
import CurrencyRateCard from "@/components/CurrencyRateCard";

export default function HomeScreen() {
    const {
        uploaderList,
        availableSources,
        availableCurrencies,
        sliceStatus: uploaderSliceStatus,
        sliceError: uploaderSliceError,
        defaultUploader,
        defaultSource,
        refreshAll,
        refreshUploaderList,
        refreshSourceList,
        refreshCurrencyList,
        setDefaultUploader,
        setDefaultSource,
    } = useUploaderListViewModel();

    const {
        sliceStatus: currencySliceStatus,
        sliceError: currencySliceError,
        latestCurrencyRateRecords,
        refreshCurrencyRateRecords,
        resetLatestCurrencyRateViewModel,
    } = useLatestCurrencyRatesViewModel();

    const [uploaderName, setUploaderName] = useState("");
    const [sourceName, setSourceName] = useState("");

    // Initial refresh
    useEffect(() => {
        refreshAll();
        refreshCurrencyRateRecords();
    }, []);

    // Debug logs
    useEffect(() => {
        console.log("Uploader List:", uploaderList);
        console.log("Sources:", availableSources);
        console.log("Currencies:", availableCurrencies);
        console.log("Default Uploader:", defaultUploader);
        console.log("Default Source:", defaultSource);
    }, [uploaderList, availableSources, availableCurrencies, defaultUploader, defaultSource]);

    useEffect(() => {
        console.log("Uploader Slice Status:", uploaderSliceStatus);
        console.log("Uploader Slice Error:", uploaderSliceError);
        console.log("Currency Slice Status:", currencySliceStatus);
        console.log("Currency Slice Error:", currencySliceError);
    }, [uploaderSliceStatus, uploaderSliceError, currencySliceStatus, currencySliceError]);

    const testAllMethods = () => {
        console.log("Testing all methods...");
        refreshAll();
        refreshUploaderList();
        refreshSourceList();
        refreshCurrencyList();
        refreshCurrencyRateRecords();

        if (uploaderName) setDefaultUploader(uploaderName);
        if (sourceName) setDefaultSource(sourceName);
    };

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <CurrencyRateCard/>
        </View>
    );
}
