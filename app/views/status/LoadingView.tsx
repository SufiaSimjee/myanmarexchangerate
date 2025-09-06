import {ActivityIndicator, Dimensions, StyleSheet, View} from "react-native";
import {Text} from "react-native-paper";
import React from "react";

export function RenderLoadingFallBack(){
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size={50} color={"#8D6944"} />
            <Text>Loading...</Text>
        </View>

    );
}


const styles = StyleSheet.create({
    loadingContainer: {
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    },

});