import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

export function CreateMemoryScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function saveDraft() {
    Alert.alert("Memory draft", "Phase 1 shell is ready. Supabase create flow comes next.");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Leave a memory</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Title" />
      <TextInput
        style={[styles.input, styles.textarea]}
        value={description}
        onChangeText={setDescription}
        placeholder="What happened here?"
        multiline
      />
      <Button title="Save memory draft" onPress={saveDraft} disabled={!title.trim()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 64, gap: 12 },
  heading: { fontSize: 28, fontWeight: "800", marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 8, padding: 14 },
  textarea: { minHeight: 140, textAlignVertical: "top" }
});
