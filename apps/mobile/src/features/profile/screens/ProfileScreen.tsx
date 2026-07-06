import { Button, StyleSheet, Text, View } from "react-native";
import { supabase } from "../../../lib/supabase";

export function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Profile</Text>
      <Text style={styles.stat}>0 memories</Text>
      <Text style={styles.stat}>0 countries visited</Text>
      <Text style={styles.stat}>0 locations followed</Text>
      <Button title="Sign out" onPress={() => supabase.auth.signOut()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 64, gap: 12 },
  heading: { fontSize: 28, fontWeight: "800" },
  stat: { fontSize: 16, color: "#475569" }
});
