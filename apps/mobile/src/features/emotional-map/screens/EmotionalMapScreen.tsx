import { StyleSheet, Text, View } from "react-native";

export function EmotionalMapScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Emotional Map</Text>
      <Text style={styles.copy}>Mood-powered overlays will reveal romantic, nostalgic, inspiring, and adventurous places.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 64 },
  heading: { fontSize: 28, fontWeight: "800" },
  copy: { marginTop: 12, color: "#64748b", fontSize: 16 }
});
