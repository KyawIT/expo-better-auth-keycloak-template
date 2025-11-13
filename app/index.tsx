import {Button, Text, View} from "react-native";
import {authClient} from "@/lib/auth-client";
import {router, useNavigationContainerRef} from "expo-router";
import {useEffect} from "react";

export default function Index() {
    const {data: isAuthenticated} = authClient.useSession();
    const navContainerRef = useNavigationContainerRef();

    useEffect(() => {
        if (isAuthenticated) {
            if (navContainerRef.isReady()) {
                router.push("/(tabs)/profile");
            }
        }
    }, [isAuthenticated, navContainerRef]);

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Text>Home Screen</Text>
            <Button title={"Login with Github"}
                    onPress={() => {
                        authClient.signIn.social({
                            provider: "github",
                            callbackURL: "/(tabs)",
                        });
                    }}
            ></Button>

            <Button
                title={"Login with Keycloak"}
                onPress={() => {
                    authClient.signIn.oauth2({
                        providerId: "keycloak",
                        callbackURL: "/(tabs)",
                    });
                }}
            />

            <Button
                title="Link Keycloak Accounts"
                onPress={() => {
                    authClient.oauth2.link({
                        providerId: "keycloak",
                        callbackURL: "/(tabs)/profile",
                    });
                    console.log("Linked accounts")
                }}
            />
        </View>
    );
}
