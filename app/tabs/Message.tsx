import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Message = () => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >                                                                                               
      <View style={style.header}>
        <Text style={style.headerText}>Khushi </Text>
        <Ionicons
          name="pencil-sharp"
          size={24}
          color={"black"}
          onPress={() => router.navigate("/(add)/Add")}
        />
      </View>
      <View style={style.SearchBar}>
        <Ionicons name="search-circle-outline" size={24} color={"black"} />
        <TextInput placeholder="Search Chat" style={style.SearchBarText} />
      </View>
    </SafeAreaView>
  );
};

export default Message;

const style = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 600,
    fontStyle: "normal",
    justifyContent: "center",
  },
  SearchBar: {
    marginLeft: 20,
    marginRight: 20,
    padding: 10,
    flexDirection: "row",
    backgroundColor: "#E6E6E6",
    borderRadius: 30,
  },
  SearchBarText: {
    marginLeft: 5,
    fontSize: 16,
  },
});
