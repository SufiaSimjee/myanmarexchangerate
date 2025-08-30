import React from "react";
import { View } from "react-native";
import { Text } from "@/components/ui/text";
import { useSelector, useDispatch } from "react-redux";
import { fetchCurrencyRates, addCurrencyToWatchList } from "@/models/currencyWatchListSlice";

export default function HomeScreen() {
    const { value, status, watchList, error } = useSelector(
        (state: any) => state.currencyWatchList
    );
    const dispatch = useDispatch();

    React.useEffect(() => {
        // Fetch CNY by default
        // @ts-ignore
        dispatch(addCurrencyToWatchList("CNY"))
        // @ts-ignore
        dispatch(fetchCurrencyRates(watchList));
    }, [watchList]);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            {status === "loading" && <Text>Loading...</Text>}
            {status === "failed" && <Text>Error: {error}</Text>}
            {
                <Text>
                    {JSON.stringify(value)}
                </Text>
            }
        </View>
    );
}
