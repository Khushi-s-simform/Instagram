import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Search = () => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <View style={style.SearchBar}>
        <Ionicons name="search-circle-outline" size={24} color={"black"} />
        <TextInput
          placeholder="Search With Meta AI"
          style={style.SearchBarText}
        />
      </View>
    </SafeAreaView>
  );
};

export default Search;
const style = StyleSheet.create({
  SearchBar: {
    marginLeft: 20,
    marginRight: 20,
    padding: 10,
    flexDirection: "row",
    backgroundColor: "#E6E6E6",
    borderRadius: 30,
    alignItems: "center",
  },
  SearchBarText: {
    marginLeft: 5,
    fontSize: 16,
  },
});
