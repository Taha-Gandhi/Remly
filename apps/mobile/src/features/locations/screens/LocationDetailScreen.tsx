import { StyleSheet, Text, View } from "react-native";

export function LocationDetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Location</Text>
      <Text style={styles.copy}>Location pages show cover imagery, followers, memory count, mood analytics, timelines, and nearby places.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 64 },
  heading: { fontSize: 28, fontWeight: "800" },
  copy: { marginTop: 12, color: "#64748b", fontSize: 16 }
});
