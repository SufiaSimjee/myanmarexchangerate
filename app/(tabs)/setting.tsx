import React from "react";
import {StatusBar} from 'expo-status-bar';
import { View} from '@tamagui/core';
import {SettingList} from "@/app/ui_component/settings_components/SettingList";


export default function SettingScreen() {


    return (
        <View style={{ flex: 1, padding: 0 }}>
            <StatusBar style="dark" />
            <SettingList/>
        </View>
    );
}