// @ts-nocheck

import {Dimensions, StyleSheet, View} from "react-native";
import {Icon, MD3Colors, Text} from "react-native-paper";
import React from "react";

// @ts-ignore
export function RenderErrorFallBack({ErrorMessage}){
    return (
        <View style={styles.errorContainer}>
            <Icon source={"alert"} size={50} color={MD3Colors.error0}/>
            <Text>Error: {ErrorMessage}</Text>
        </View>

    );
}

const styles = StyleSheet.create({
    errorContainer: {
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height - 20,
    }
});