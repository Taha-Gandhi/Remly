import { StyleSheet, Text, View } from "react-native";

export function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Explore</Text>
      <Text style={styles.copy}>Trending locations, emotional memories, hidden gems, and global discoveries will live here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 64 },
  heading: { fontSize: 28, fontWeight: "800" },
  copy: { marginTop: 12, color: "#64748b", fontSize: 16 }
});
