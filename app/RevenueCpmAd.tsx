import React, {useCallback, useEffect, useRef, useState} from "react";
import {StyleSheet, ScrollView} from "react-native";
import { Card, Text, Button } from "react-native-paper";


export const RevenueCpmAd = () => {
    const containerRef = useRef(null);

    const [visible, setVisible] = useState(true);

    const closeAdDialog = useCallback(() => {
        try{
            setVisible(false);
        } catch (error: any) {
            console.error(error?.message);
        }

    }, []);

    useEffect(() => {
        try{
            const timer = setTimeout(() => {
                closeAdDialog();
            }, 300000);

            return () => clearTimeout(timer);
        } catch (error: any) {
            console.error(error?.message);
        }

    }, [closeAdDialog]);

    useEffect(() => {
        try{
            if (containerRef.current) {
                containerRef.current.innerHTML = "";
            }

            const script = document.createElement("script");
            script.async = true;
            script.setAttribute("data-cfasync", "false");
            script.src =
                "https://honestlyremarks.com/31c7c44bad28f833c604af72b8e654ee/invoke.js";

            if (containerRef.current) {
                containerRef.current.appendChild(script);
            }

        } catch (error: any){
            console.error(error?.message);
        }

    }, []);

    if (!visible) {
        return null;
    }



    return (
        <Card style={styles.card}>
            <Card.Title title="Sponsored Ad's" />
            <Card.Content>
                <ScrollView
                    scrollEnabled={true}
                    ref={containerRef}
                    contentContainerStyle={styles.adContainer}
                    id="container-31c7c44bad28f833c604af72b8e654ee"
                >
                    <Text>Loading ad…</Text>
                </ScrollView>
            </Card.Content>

            <Card.Actions>
                <Button buttonColor={styles.closeBtn.buttonColor} textColor={styles.closeBtn.textColor} mode="contained" onPress={() => closeAdDialog()} style={styles.closeBtn}>
                    Dismiss Ad
                </Button>
            </Card.Actions>
        </Card>
    );
};


const styles = StyleSheet.create({

    card: {
        backgroundColor: "#F7F2EE",
        paddingRight: 2,
        paddingLeft: 2,
        paddingTop: 3,
        paddingBottom: 3,
        marginTop: 6,
        marginBottom: 6,
        alignSelf: "center",
        width: "96%"
    },
    adContainer: {
        backgroundColor: "#F7F2EE",
        alignItems: "center",
        justifyContent: "center",
        alignContent: "center",
    },

    closeBtn: {
        textColor: "white",
        buttonColor: "green",
        width: "100%",
        marginTop: 8,
    },
});


