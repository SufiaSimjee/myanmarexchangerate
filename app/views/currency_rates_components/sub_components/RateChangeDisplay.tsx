import {Text} from "react-native-paper";
import {StyleSheet, View} from "react-native";
import {MaterialCommunityIcons} from "@expo/vector-icons";
import React from "react";

export function renderRateChange(change?: string | number) {
    if (!change || change.toString() === "0" || change.toString() === "0.00" || change.toString() === "0.00%") {
        return <Text variant="bodyLarge" style={styles.noRateChange}>(No Change)</Text>;
    }

    const isNegative = change.toString().includes("-");
    const iconName = isNegative ? 'arrow-down' : 'arrow-up';
    const iconColor = isNegative ? styles.negativeRateChange.color : styles.positiveRateChange.color;




    return (
        <View style={styles.changeContainer}>
            <MaterialCommunityIcons
                name={iconName}
                size={16}
                color={iconColor}
                style={styles.icon}
            />
            <Text
                variant="bodyLarge"
                style={isNegative ? styles.negativeRateChange : styles.positiveRateChange}
            >
                {change?.toLocaleString('en-US')}
            </Text>
        </View>

    );
}


const styles = StyleSheet.create({
    negativeRateChange:{
        color:"red",
    },

    positiveRateChange:{
        color:"green",
    },

    noRateChange: {
        color: "grey",
    },

    changeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 4
    },
    icon: {
        marginRight: 1,
    },



});
