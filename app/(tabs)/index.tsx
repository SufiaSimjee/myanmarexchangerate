import React, { useEffect, useState } from "react";
import { View, ScrollView, Button, TextInput } from "react-native";
import { Text } from "@/components/ui/text";
import { useUploaderListViewModel } from "../../viewmodels/uploaderListViewModel";

export default function HomeScreen() {
    const {
        uploaderList,
        availableSources,
        availableCurrencies,
        sliceStatus,
        sliceError,
        defaultUploader,
        defaultSource,
        refreshAll,
        refreshUploaderList,
        refreshSourceList,
        refreshCurrencyList,
        setDefaultUploader,
        setDefaultSource,
    } = useUploaderListViewModel();

    const [uploaderName, setUploaderName] = useState("");
    const [sourceName, setSourceName] = useState("");

    // Initial refresh
    useEffect(() => {
        refreshAll();
    }, []);

    // Log changes for debugging
    useEffect(() => {
        console.log("Uploader List:", uploaderList);
        console.log("Sources:", availableSources);
        console.log("Currencies:", availableCurrencies);
        console.log("Default Uploader:", defaultUploader);
        console.log("Default Source:", defaultSource);
    }, [uploaderList, availableSources, availableCurrencies, defaultUploader, defaultSource]);

    useEffect(() => {
        console.log("Slice Status:", sliceStatus);
        console.log("Slice Error:", sliceError);
    }, [sliceStatus, sliceError]);

    // Test all methods sequentially
    const testAllMethods = () => {
        console.log("Testing all methods...");

        refreshAll();
        refreshUploaderList();
        refreshSourceList();
        refreshCurrencyList();

        if (uploaderName) {
            const result = setDefaultUploader(uploaderName);
            console.log("Set default uploader result:", result);
        }

        if (sourceName) {
            const result = setDefaultSource(sourceName);
            console.log("Set default source result:", result);
        }
    };

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 20 }}>
                <Text selectable style={{ fontWeight: "bold", marginBottom: 8 }}>
                    Status: {sliceStatus}
                </Text>
                <Text selectable style={{ fontWeight: "bold", marginBottom: 8 }}>
                    Error: {sliceError}
                </Text>

                {/* Refresh Buttons */}
                <Button title="Refresh All" onPress={refreshAll} />
                <Button title="Refresh Uploaders" onPress={refreshUploaderList} />
                <Button title="Refresh Sources" onPress={refreshSourceList} />
                <Button title="Refresh Currencies" onPress={refreshCurrencyList} />

                {/* Default Uploader Setter */}
                <Text style={{ marginTop: 16, fontWeight: "bold" }}>Set Default Uploader</Text>
                <TextInput
                    placeholder="Enter uploader name"
                    value={uploaderName}
                    onChangeText={setUploaderName}
                    style={{
                        borderWidth: 1,
                        borderColor: "#ccc",
                        padding: 8,
                        marginVertical: 8,
                        borderRadius: 4,
                    }}
                />
                <Button title="Set Default Uploader" onPress={() => setDefaultUploader(uploaderName)} />

                {/* Default Source Setter */}
                <Text style={{ marginTop: 16, fontWeight: "bold" }}>Set Default Source</Text>
                <TextInput
                    placeholder="Enter source name"
                    value={sourceName}
                    onChangeText={setSourceName}
                    style={{
                        borderWidth: 1,
                        borderColor: "#ccc",
                        padding: 8,
                        marginVertical: 8,
                        borderRadius: 4,
                    }}
                />
                <Button title="Set Default Source" onPress={() => setDefaultSource(sourceName)} />

                {/* Test all methods */}
                <View style={{ marginTop: 16 }}>
                    <Button title="Test All Methods" onPress={testAllMethods} color="#007bff" />
                </View>

                {/* Debug Info */}
                <Text selectable style={{ fontWeight: "bold", marginTop: 16 }}>
                    Uploader List:
                </Text>
                <Text selectable>{JSON.stringify(uploaderList, null, 2)}</Text>

                <Text selectable style={{ fontWeight: "bold", marginVertical: 8 }}>
                    Sources:
                </Text>
                <Text selectable>{JSON.stringify(availableSources, null, 2)}</Text>

                <Text selectable style={{ fontWeight: "bold", marginVertical: 8 }}>
                    Currencies:
                </Text>
                <Text selectable>{JSON.stringify(availableCurrencies, null, 2)}</Text>

                <Text selectable style={{ fontWeight: "bold", marginVertical: 8 }}>
                    Default Uploader: {defaultUploader || "Not set"}
                </Text>
                <Text selectable style={{ fontWeight: "bold", marginVertical: 8 }}>
                    Default Source: {defaultSource || "Not set"}
                </Text>
            </ScrollView>
        </View>
    );
}
