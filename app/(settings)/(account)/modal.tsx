import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Modal() {
  return (
    <View style={styles.container}>
      <Text>Account Center</Text>
      <Button
        title="Password and Security"
        onPress={() => router.navigate("/(settings)/(account)/AccountCenter")}
      />
      <Button
        title="Connected Experience"
        onPress={() =>
          router.navigate("/(settings)/(account)/ConnectedExperience")
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
