import React from "react";
import {ScrollView, StyleSheet, Image, View, Linking} from "react-native";
import {Appbar, Text, Card, Divider, Button} from "react-native-paper";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

export default function AboutScreen() {

    const fbLink = React.useRef<string>("https://www.facebook.com/share/14J9Zp4YHaT/");
    const tiktokLink = React.useRef<string>("https://www.tiktok.com/@dollarpoutzay?_t=ZS-8zm7PpXEjgX&_r=1");

    const openFbLink = React.useCallback(() => {
        try {
            if (fbLink.current) {
                try{
                    Haptics?.notificationAsync(
                        Haptics?.NotificationFeedbackType?.Success
                    )
                } catch (error: any) {
                    console.error(error?.message);
                }

                Linking?.openURL(fbLink.current);
            } else {
                console.warn("Facebook link is not defined");
            }
        } catch (error) {
            console.error("Failed to open Facebook link:", error);
        }
    }, []);

    const openTikTokLink = React.useCallback(() => {
        try {
            if (tiktokLink.current) {

                try{
                    Haptics?.notificationAsync(
                        Haptics?.NotificationFeedbackType?.Success
                    )
                } catch (error: any) {
                    console.error(error?.message);
                }

                Linking?.openURL(tiktokLink.current);
            } else {
                console.warn("TikTok link is not defined");
            }
        } catch (error) {
            console.error("Failed to open TikTok link:", error);
        }
    }, []);

    const goBack = React.useCallback(() => {
        try {
            try{
                Haptics?.notificationAsync(
                    Haptics?.NotificationFeedbackType?.Success
                )
            } catch (error: any) {
                console.error(error?.message);
            }
            router.dismiss();
        } catch (error) {
            console.error("Error dismissing the router:", error);
        }
    }, []);


    return (
        <>
            <Appbar.Header mode="small" style={styles.appBar}>
                <Appbar.BackAction color="white" size={28} onPress={()=>{goBack()}} />
                <Appbar.Content title="About" color="white" />
            </Appbar.Header>

            <ScrollView contentContainerStyle={styles.container}>
                {/* App Icon */}
                <Image
                    source={require("../../assets/images/icon.png")}
                    style={styles.icon}
                />

                {/* App Name and Version */}
                <Text variant="titleLarge" style={styles.title}>Pout Zay</Text>
                <Text variant="bodyMedium" style={styles.version}>Version 1.0.1</Text>


                {/* About This App */}
                <Text variant="bodyMedium" style={styles.aboutText}>
                    Pout Zay provides Myanmar currency exchange rates from multiple sources, including market rates, private banks, and the Central Bank.
                </Text>
                <Divider style={styles.divider} />

                {/* Convenience + Disclaimer in Card */}
                <Card style={styles.card}>
                    <Card.Title title="Note" />
                    <Card.Content>
                        <Text variant="bodyMedium">
                            It offers a convenient way to check exchange rates in one place. Exchange Rates are for informational purposes only and not guaranteed. The developer is not responsible for any inaccuracies or outcomes from using this data.
                        </Text>
                    </Card.Content>
                </Card>

                <Divider style={styles.divider} />

                {/* Privacy Policy */}
                <Card style={styles.card}>
                    <Card.Title title="Privacy Policy" />
                    <Card.Content>
                        <Text variant="bodyMedium">
                            Pout Zay does not collect, store, or share any personal data.{"\n\n"}
                            The only permission requested is for sending notifications, which are solely used to keep you informed about exchange rate updates or important changes.{"\n\n"}
                            Your privacy is fully respected.
                        </Text>

                    </Card.Content>
                </Card>

                <Divider style={styles.divider} />


                {/* Social Media */}
                <Card style={styles.card}>
                    <Card.Title title="Contact Info" />
                    <Card.Content>
                        <Text variant="bodyMedium">
                            Feel free to contact us on social media for any feedback, including feature requests, suggestions, or anything else you’d like to share.{"\n\n"}
                        </Text>

                            <View style={styles.iconRow}>
                                <Button icon="facebook" mode="contained-tonal" textColor="#FFFFFF" buttonColor={"#1877F2"} onPress={() => openFbLink()} compact={true} style={styles.socialMediaButton}>
                                    {fbLink.current}
                                </Button>
                            </View>

                            <View style={styles.iconRow}>
                                <Button mode="contained-tonal" textColor="#FFFFFF" buttonColor={"#333333"} onPress={() => openTikTokLink()} compact={true} style={styles.socialMediaButton}>
                                    {tiktokLink.current}
                                </Button>
                            </View>


                    </Card.Content>
                </Card>

                {/* Developer Info */}
                <Text variant="labelMedium" style={styles.developer}>
                    Developed by Anonymous
                </Text>
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    appBar: {
        backgroundColor: "#2E6F40",
    },
    container: {
        padding: 20,
        alignItems: "center",
    },
    icon: {
        width: 100,
        height: 100,
        resizeMode: "contain",
        marginBottom: 16,
    },
    title: {
        fontWeight: "bold",
        marginBottom: 4,
    },
    version: {
        color: "gray",
        marginBottom: 12,
    },
    aboutText: {
        marginTop: 4,
        textAlign: "center",
        paddingHorizontal: 10,
        color: "#444",
    },
    divider: {
        width: "100%",
        marginVertical: 20,
    },
    card: {
        width: "100%",
        marginBottom: 16,
    },
    developer: {
        marginTop: 20,
        color: "gray",
    },
    iconRow: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        alignContent: "center",
        marginTop: 8,
        marginBottom: 8,
    },

    socialMediaButton: {
        width: "100%",
    }

});
