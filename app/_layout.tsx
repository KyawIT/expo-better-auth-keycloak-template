import {Stack} from "expo-router";
import {SafeAreaProvider} from "react-native-safe-area-context";
import {StatusBar} from "react-native";
import {authClient} from "@/lib/auth-client";

export default function RootLayout() {
    const {data: isAuthenticated} = authClient.useSession();
    return (
        <SafeAreaProvider>
            <StatusBar hidden={true}/>
            <Stack>
                <Stack.Protected guard={isAuthenticated !== null}>
                    <Stack.Screen name={"(tabs)"} options={{headerShown: false}}/>
                </Stack.Protected>
                <Stack.Protected guard={isAuthenticated === null}>
                    <Stack.Screen name={"index"} options={{headerShown: false}}/>
                </Stack.Protected>
            </Stack>
        </SafeAreaProvider>
    );
}
