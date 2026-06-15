import Ionicons from "@expo/vector-icons/build/Ionicons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="Home"
        options={{
          tabBarShowLabel: false,
          headerShown: false,
          tabBarIcon: () => <Ionicons name="home-outline" size={24} color={"black"} />,
        }}
      />
      <Tabs.Screen
        name="Reels"
        options={{
          tabBarShowLabel: false,
          headerShown: false,
          tabBarIcon: () => <Ionicons name="videocam-outline" size={24} color={"black"} />,
        }}
      />
      <Tabs.Screen
        name="Message"
        options={{
          tabBarShowLabel: false,
          headerShown: false,
          tabBarIcon: () => <Ionicons name="send-outline" size={24} color={"black"} />,
        }}
      />
      <Tabs.Screen
        name="Search"
        options={{
          tabBarShowLabel: false,
          headerShown: false,
          tabBarIcon: () => <Ionicons name="search" size={24} color={"black"} />,
        }}
      />
      <Tabs.Screen
        name="Profile"
        options={{
          tabBarShowLabel: false,
          headerShown: false,
          tabBarIcon: () => <Ionicons name="person-outline" size={24} color={"black"} />,
        }}
      />
    </Tabs>
  );
}
