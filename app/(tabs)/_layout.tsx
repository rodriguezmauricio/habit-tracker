import Octicons from "@expo/vector-icons/Octicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "coral",
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "home",
                    tabBarIcon: ({ color, focused }) =>
                        focused ? (
                            <Octicons name="home" size={24} color={color} />
                        ) : (
                            <Octicons name="home" size={24} color="grey" />
                        ),
                }}
            />
            <Tabs.Screen name="LoginScreen" options={{ title: "login" }} />
        </Tabs>
    );
}
