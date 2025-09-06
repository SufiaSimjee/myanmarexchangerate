// @ts-nocheck

import React from 'react'
import {ScrollView,View, StyleSheet, Dimensions} from "react-native";

import {Text, Checkbox, Icon, Divider, Dialog, Portal, Menu, Appbar} from "react-native-paper";



export function Settings(){
    const [gender, setGender] = React.useState({
        value: '',
        list: [
            { _id: '1', value: 'MALE' },
            { _id: '2', value: 'FEMALE' },
            { _id: '3', value: 'OTHERS' },
        ],
        selectedList: [],
        error: '',
    });

    const [colors, setColors] = React.useState({
        value: '',
        list: [
            { _id: '1', value: 'BLUE' },
            { _id: '2', value: 'RED' },
            { _id: '3', value: 'GREEN' },
            { _id: '4', value: 'YELLOW' },
            { _id: '5', value: 'BROWN' },
            { _id: '6', value: 'BLACK' },
            { _id: '7', value: 'WHITE' },
            { _id: '8', value: 'CYAN' },
        ],
        selectedList: [],
        error: '',
    });

    return (
        <ScrollView>
            <Appbar.Header mode={"small"} style={styles.appBar}>
                <Appbar.Content title="Setting" color={"white"}/>
            </Appbar.Header>

            <View style={{ flex: 1 }}>
            </View>

        </ScrollView>

    )
}

const styles = StyleSheet.create({
    appBar: {
        backgroundColor: '#A4C484'
    },

});



export default Settings;