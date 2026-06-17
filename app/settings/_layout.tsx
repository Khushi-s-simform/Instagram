import { Stack } from "expo-router";
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="Settings" options={{ headerShown: false }} />
      <Stack.Screen
        name="account/modal"
        options={{ headerShown: false, presentation: "modal" }}
      />
      <Stack.Screen
        name="account/AccountCenter"
        options={{ headerShown: false, presentation: "modal" }}
      />
      <Stack.Screen
        name="account/ConnectedExperience"
        options={{ headerShown: false, presentation: "modal" }}
      />
      <Stack.Screen name="use/Saved" options={{ headerShown: false }} />
      <Stack.Screen name="use/Activity" options={{ headerShown: false }} />
      <Stack.Screen name="use/Archive" options={{ headerShown: false }} />
    </Stack>
  );
}
