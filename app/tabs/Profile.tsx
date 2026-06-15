import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <View style={style.header}>
        <Ionicons
          name="add"
          size={30}
          color={"black"}
          onPress={() => router.navigate("/(add)/Add")}
        />
        <View style={style.username}>
        <Ionicons
          name="lock-closed-outline"
          size={20}
          color={"black"}
          onPress={() => router.navigate("/(add)/Add")}
          style={{padding:6}}
        />
        <Text style={style.headerText}>Khushi__Sh288</Text>
        </View>
        <Ionicons
          name="at"
          size={30}
          color={"black"}
          /*  onPress={() => router.navigate("/(add)/Add")} */
        />
        <Ionicons
          name="menu"
          size={30}
          color={"black"}
           onPress={() => router.navigate("/(settings)/Settings")}
        />
      </View>
    </SafeAreaView>
  );
};

export default Profile;
const style = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-around",
/*     padding: 5, */
/*     backgroundColor: 'red', */
    alignItems:'center'
  },
  headerText: {
    textAlign: "center",
    padding: 6,
    fontSize: 16,
    fontWeight:600
  },
  username: {
    flexDirection: 'row',
    padding: 4,
  }
});
