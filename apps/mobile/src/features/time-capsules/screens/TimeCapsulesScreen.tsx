import { StyleSheet, Text, View } from "react-native";

export function TimeCapsulesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Time Capsules</Text>
      <Text style={styles.copy}>Countdowns, future openings, location capsules, and capsule statistics will live here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 64 },
  heading: { fontSize: 28, fontWeight: "800" },
  copy: { marginTop: 12, color: "#64748b", fontSize: 16 }
});
