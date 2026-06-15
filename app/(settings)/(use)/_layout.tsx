import { Stack } from "expo-router";
export default function RootLayout() {
  return (
    <Stack screenOptions={{headerShown:false}}>
      <Stack.Screen name="Activity" options={{headerShown:false}} />
      <Stack.Screen name="Archive" options={{ headerShown: false }} />
      <Stack.Screen name="Saved" options={{ headerShown: false }} />
    </Stack>
  );
}
