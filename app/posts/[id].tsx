import { useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

import DATA from "../../data/Data";

export default function PostDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const post = DATA.find((item: { id: string }) => item.id === id);

  if (!post) {
    return (
      <View style={styles.center}>
        <Text>Post not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{post.name}</Text>
      <Text style={styles.location}>{post.location}</Text>
      <Image source={{ uri: post.image }} style={styles.image} />
      <Text style={styles.name}>Reviews : </Text>
      <Text style={styles.comment}>{ post.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: 600,
    margin:10
  },
  location: {
    marginLeft:10
  },
  comment: {
    textAlign: 'justify',
    margin:10
  },
  image: {
    width: "100%",
    height: 300,
    borderRadius: 12,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 12,
    margin:10
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
