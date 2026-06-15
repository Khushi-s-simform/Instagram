import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const Settings = () => {
  return (
    <View>
      {/* search bar */}
      <View style={style.SearchBar}>
        <Ionicons name="search-outline" size={24} color={"black"} />
        <TextInput placeholder="Search" style={style.SearchBarText} />
      </View>

      <View style={style.Section}>
        <Text> Your Account </Text>
        <Button
          title="Account center"
          onPress={() => router.navigate("/(settings)/(account)/modal")}
        />
      </View>

      <View style={style.Section}>
        <Text> How you Use Instagram </Text>
        <Button
          title="Saved"
          onPress={() => router.navigate("/(settings)/(use)/Saved")}
        />
        <Button
          title="Archive"
          onPress={() => router.navigate("/(settings)/(use)/Archive")}
        />
        <Button
          title="Activity"
          onPress={() => router.navigate("/(settings)/(use)/Activity")}
        />
      </View>
    </View>
  );
};

export default Settings;
const style = StyleSheet.create({
  SearchBar: {
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
    padding: 10,
    flexDirection: "row",
    backgroundColor: "#E6E6E6",
    borderRadius: 10,
  },
  SearchBarText: {
    marginLeft: 5,
    fontSize: 16,
  },
  Section: {
    marginLeft: 20,
    marginTop: 20,
  },
});
