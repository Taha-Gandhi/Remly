import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker, UrlTile } from "react-native-maps";

const fallbackRegion = {
  latitude: 37.5665,
  longitude: 126.978,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08
};

export function MapHomeScreen() {
  const [region, setRegion] = useState(fallbackRegion);

  useEffect(() => {
    Location.requestForegroundPermissionsAsync().then(async ({ status }) => {
      if (status !== "granted") return;
      const current = await Location.getCurrentPositionAsync({});
      setRegion({
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
        latitudeDelta: 0.04,
        longitudeDelta: 0.04
      });
    });
  }, []);

  return (
    <View style={styles.container}>
      <MapView style={StyleSheet.absoluteFillObject} initialRegion={region} region={region}>
        <UrlTile urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maximumZ={19} />
        <Marker coordinate={{ latitude: region.latitude, longitude: region.longitude }} title="You are here" />
      </MapView>
      <View style={styles.sheet}>
        <Text style={styles.title}>12 memories nearby</Text>
        <Text style={styles.body}>Hidden memories, capsules, and emotional trails will appear as you explore.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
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
