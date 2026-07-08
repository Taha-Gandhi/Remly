import { StyleSheet, Text, View } from "react-native";

export function MapHomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.mapMock}>
        <Text style={styles.mapText}>Remly Map</Text>
      </View>

      <View style={styles.sheet}>
        <Text style={styles.title}>12 memories nearby</Text>
        <Text style={styles.body}>
          Web preview is using a placeholder map. Use Expo Go on your phone for the real native map.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#dbeafe" },
  mapMock: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#bfdbfe"
  },
  mapText: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1e3a8a"
  },
  sheet: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 24,
    padding: 16,
    borderRadius: 8,
    backgroundColor: "rgba(15, 23, 42, 0.92)"
  },
  title: { color: "white", fontWeight: "800", fontSize: 18 },
  body: { color: "#cbd5e1", marginTop: 4 }
});