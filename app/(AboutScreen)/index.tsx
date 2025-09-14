import React from "react";
import { ScrollView, StyleSheet, Image } from "react-native";
import { Appbar, Text, Card, Divider } from "react-native-paper";
import { router } from "expo-router";

export default function AboutScreen() {
    return (
        <>
            <Appbar.Header mode="small" style={styles.appBar}>
                <Appbar.BackAction color="white" size={28} onPress={() => router.dismiss()} />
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
                <Text variant="bodyMedium" style={styles.version}>Version 1.0 (Under Development)</Text>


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
                            It offers a convenient way to check rates in one place. Rates are for informational purposes only and not guaranteed. The developer is not responsible for any inaccuracies or outcomes from using this data.
                        </Text>
                    </Card.Content>
                </Card>
                <Divider style={styles.divider} />

                {/* Privacy Policy */}
                <Card style={styles.card}>
                    <Card.Title title="Privacy Policy" />
                    <Card.Content>
                        <Text variant="bodyMedium">
                            Pout Zay does not collect, store, or share any personal user data.{"\n\n"}
                            The only permission requested is for sending notifications, which are solely used to keep you informed about exchange rate updates or important changes.{"\n\n"}
                            Your privacy is fully respected.
                        </Text>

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
});
