import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Reels = () => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <View style={styles.leftIcons}>
        <Ionicons
          name="heart-outline"
          size={30}
          color={"black"}
          style={{
            backgroundColor: "#F5F2EB",
            borderRadius: 20,
          }}
        />
        <Ionicons
          name="chatbubble-outline"
          size={30}
          color={"black"}
          style={{
            backgroundColor: "#F5F2EB",
            borderRadius: 20,
          }}
        />
        <Ionicons
          name="send-outline"
          size={30}
          color={"black"}
          style={{
            backgroundColor: "#F5F2EB",
            borderRadius: 20,
          }}
        />
        <Ionicons
          name="bookmark-outline"
          size={30}
          color={"black"}
          style={{
            backgroundColor: "#F5F2EB",
            borderRadius: 20,
          }}
        />
        <Ionicons
          name="information-outline"
          size={30}
          color={"black"}
          style={{
            backgroundColor: "#F5F2EB",
            borderRadius: 20,
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Reels;

const styles = StyleSheet.create({
  leftIcons: {
    position: "absolute",
    right: 16,
    bottom: 32,
    flexDirection: "column",
    gap: 30,
    alignItems: "center",
  },
});
