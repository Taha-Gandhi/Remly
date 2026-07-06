import { FlatList, StyleSheet, Text, View } from "react-native";

const seedMemories = [
  { id: "1", title: "The first walk after graduation", mood: "Proud", place: "University steps" },
  { id: "2", title: "Coffee before the rain", mood: "Nostalgic", place: "Old city cafe" }
];

export function MemoryFeedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Memory Feed</Text>
      <FlatList
        data={seedMemories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>{item.place} - {item.mood}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 64 },
  heading: { fontSize: 28, fontWeight: "800", marginBottom: 16 },
  card: { borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 8, padding: 16, marginBottom: 12 },
  title: { fontSize: 17, fontWeight: "700" },
  meta: { marginTop: 6, color: "#64748b" }
});
