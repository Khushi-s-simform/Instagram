import DATA from "@/data/Data";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      {/* Header */}
      <View style={styles.header}>
        <Ionicons
          name="add"
          size={32}
          color={"black"}
          onPress={() => router.navigate("/Add")}
        />
        <Text style={styles.headerText}>Instagram</Text>
        <Ionicons
          name="heart-outline"
          size={30}
          color={"black"}
          onPress={() => router.navigate("/(notifications)/Notification")}
        />
      </View>
      <View>
        {/* Stories */}
        <View>
          <FlatList
            data={DATA}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 10 }}
            renderItem={({ item }) => (
              <View style={styles.storyContainer}>
                <Image source={{ uri: item.image }} style={styles.storyImage} />
                <Text
                  numberOfLines={1}
                  style={[styles.storyText, { color: "black" }]}
                >
                  {item.name}
                </Text>
              </View>
            )}
          />
        </View>

        <View>
          {/* POSTS */}
          <FlatList
            data={DATA}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            onEndReachedThreshold={0.5}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.card,
                  {
                    backgroundColor: "wgite",
                    borderColor: "white",
                  },
                ]}
              >
                {/* HEADER */}
                <View style={styles.cardHeader}>
                  <View>
                    <Text style={[styles.name, { color: "black" }]}>
                      {item.name}
                    </Text>
                    <Text style={[styles.location, { color: "black" }]}>
                      {item.location}
                    </Text>
                  </View>
                  <Ionicons
                    name="information-outline"
                    size={24}
                    color={"black"}
                    style={{
                      backgroundColor: "#F5F2EB",
                      borderRadius: 20,
                      padding: 6,
                    }}
                  />
                </View>
                {/* IMAGE */}
                <Pressable onPress={()=>router.push(`/posts/${item.id}`)}>
                  <View>
                    <Image
                      source={{ uri: item.image }}
                      style={styles.postImage}
                    />
                  </View>
                </Pressable>

                {/* ACTIONS */}
                <View style={styles.actions}>
                  <View style={styles.leftIcons}>
                    <Ionicons
                      name="heart-outline"
                      size={24}
                      color={"black"}
                      style={{
                        backgroundColor: "#F5F2EB",
                        borderRadius: 20,
                      }}
                    />
                    <Ionicons
                      name="chatbubble-outline"
                      size={24}
                      color={"black"}
                      style={{
                        backgroundColor: "#F5F2EB",
                        borderRadius: 20,
                      }}
                    />
                    <Ionicons
                      name="send-outline"
                      size={24}
                      color={"black"}
                      style={{
                        backgroundColor: "#F5F2EB",
                        borderRadius: 20,
                      }}
                    />
                  </View>

                  <Ionicons
                    name="bookmark-outline"
                    size={24}
                    color={"black"}
                    style={{
                      backgroundColor: "#F5F2EB",
                      borderRadius: 20,
                    }}
                  />
                </View>
                <Text>Liked by....</Text>
                <Text>Comment by ....</Text>
              </View>
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 600,
    fontStyle: "italic",
  },
  container: {
    flex: 1,
  },
  storyContainer: {
    alignItems: "center",
    marginHorizontal: 8,
  },

  storyImage: {
    width: 90,
    height: 90,
    borderRadius: 60,
    margin: 5,
    borderColor: "#D463A5",
    borderWidth: 2,
    padding: 4,
  },

  storyText: {
    fontSize: 14,
    marginTop: 4,
    maxWidth: 80,
  },

  card: {
    borderRadius: 16,
    marginHorizontal: 12,
    marginVertical: 8,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    elevation: 4,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 15,
    fontWeight: "normal",
    margin: 5,
  },

  location: {
    fontSize: 13,
    opacity: 0.6,
    marginLeft: 5,
  },

  postImage: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 10,
    marginVertical: 10,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  leftIcons: {
    flexDirection: "row",
    gap: 12,
  },
});
