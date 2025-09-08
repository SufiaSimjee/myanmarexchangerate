import {ActivityIndicator, Dimensions, StyleSheet, View} from "react-native";
import {Text} from "react-native-paper";
import React from "react";

export function RenderLoadingFallBack(){
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size={50} color={"#8D6944"} />
        </View>

    );
}


const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        minWidth: Dimensions.get('window').width,
        minHeight: Dimensions.get('window').height,
    },

});