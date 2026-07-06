import { StyleSheet, Text, View } from "react-native";

type ScreenPlaceholderProps = {
  title: string;
  body: string;
};

export function ScreenPlaceholder({ title, body }: ScreenPlaceholderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{title}</Text>
      <Text style={styles.copy}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 64 },
  heading: { fontSize: 28, fontWeight: "800" },
  copy: { marginTop: 12, color: "#64748b", fontSize: 16 }
});
