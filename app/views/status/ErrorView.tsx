// @ts-nocheck

import {Dimensions, StyleSheet, View} from "react-native";
import {Icon, Text} from "react-native-paper";
import React from "react";

// @ts-ignore
export function RenderErrorFallBack({ErrorMessage}){
    return (
        <View style={styles.errorContainer}>
            <Icon source={"alert"} size={50} color={"red"}/>
            <Text>{ErrorMessage}</Text>
        </View>

    );
}

const styles = StyleSheet.create({

    errorContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        alignContent: "center",
        minWidth: Dimensions.get('window').width,
        minHeight: Dimensions.get('window').height,
    }

});

export default RenderErrorFallBack;