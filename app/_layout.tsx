import { Stack } from "expo-router";
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="Auth" />
      <Stack.Screen name="tabs" options={{ headerShown: false }} />
    </Stack>
  );
}
