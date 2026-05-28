import { Redirect, Slot } from 'expo-router';
import { ActivityIndicator, View } from "react-native";
import { useAuth } from "../context/AuthContext";
export default function RootNavigator() {
    const {user, loading} = useAuth();

    if(loading){
        return (
            <View style={{flex: 1, justifyContent: "center"}}>
                <ActivityIndicator size="large" />
            </View>
        )
    }

    if(!user){
        return <Redirect href="/(auth)/sign_in" />
    }

    return <Slot />

    // return user ? <_layoutAuth /> : <_layout />
}