import {View, Text, Button, ActivityIndicator, Image} from "react-native";
import React from "react";
import {authClient} from "@/lib/auth-client";
import {router} from "expo-router";
import * as WebBrowser from "expo-web-browser";

const Profile = () => {
    const {data, isPending} = authClient.useSession();

    const handleFullLogout = async () => {
        const clientId = process.env.EXPO_PUBLIC_KC_CLIENT_ID as string;
        const logoutUrlBase = process.env.EXPO_PUBLIC_KC_LOGOUT_URL as string;
        const redirectUrl = process.env
            .EXPO_PUBLIC_KC_POST_LOGOUT_REDIRECT_URL as string;

        try {
            await authClient.signOut();

            const url =
                logoutUrlBase +
                `?client_id=${encodeURIComponent(clientId)}` +
                `&post_logout_redirect_uri=${encodeURIComponent(redirectUrl)}`;

            // Catch errors from the auth session itself so they don't show as
            // "Uncaught (in promise, id: X)"
            try {
                await WebBrowser.openAuthSessionAsync(url, redirectUrl);
            } catch (err) {
                console.warn("Keycloak logout auth session error:", err);
            }
        } finally {
            router.replace("/");
        }
    };

    if (isPending) {
        return <ActivityIndicator/>;
    }

    if (data != null) {
        return (
            <View>
                <View
                    style={{
                        padding: 10,
                        width: "100%",
                        backgroundColor: "#7d7dff",
                    }}
                >
                    <View>
                        {data.user.image && (
                            <Image
                                source={{uri: data.user.image}}
                                style={{width: 50, height: 50, borderRadius: 50}}
                            />
                        )}
                        <Text style={{fontSize: 25}}>Hello {data.user.name}!</Text>
                    </View>
                    <Text style={{fontSize: 15}}>Email: {data.user.email}</Text>
                    <Text style={{fontSize: 15}}>ID: {data.user.id}</Text>
                </View>

                <Button title="Sign Out" onPress={handleFullLogout}/>
            </View>
        );
    }

    return (
        <View>
            <Text>SORRY Auth did not work.</Text>
        </View>
    );
};

export default Profile;
