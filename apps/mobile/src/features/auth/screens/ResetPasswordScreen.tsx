import { useState } from "react";
import { Alert, Button, StyleSheet, TextInput, View } from "react-native";
import { supabase } from "../../../lib/supabase";

export function ResetPasswordScreen() {
  const [email, setEmail] = useState("");

  async function resetPassword() {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) Alert.alert("Reset failed", error.message);
    else Alert.alert("Reset sent", "Check your email for a password reset link.");
  }

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" placeholder="Email" />
      <Button title="Send reset link" onPress={resetPassword} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 12 },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 8, padding: 14 }
});
