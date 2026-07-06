import { StyleSheet, Text, View } from "react-native";

export function GhostModeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Ghost Mode</Text>
      <Text style={styles.copy}>A timeline slider will let visitors move through a place's emotional history by year.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 64 },
  heading: { fontSize: 28, fontWeight: "800" },
  copy: { marginTop: 12, color: "#64748b", fontSize: 16 }
});
