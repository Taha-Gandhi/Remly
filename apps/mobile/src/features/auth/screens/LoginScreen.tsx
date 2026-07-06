import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { supabase } from "../../../lib/supabase";
import type { AuthStackParamList } from "../../../navigation/auth/AuthNavigator";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function login() {
    setIsSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setIsSubmitting(false);
    if (error) Alert.alert("Login failed", error.message);
  }

  async function continueAsGuest() {
    const { error } = await supabase.auth.signInAnonymously();
    if (error) Alert.alert("Guest mode failed", error.message);
  }

  async function loginWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google" });
    if (error) Alert.alert("Google login failed", error.message);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Remly</Text>
      <Text style={styles.subtitle}>Follow places. Discover what people left behind.</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" placeholder="Email" />
      <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="Password" />
      <Button title={isSubmitting ? "Signing in..." : "Log in"} onPress={login} disabled={isSubmitting} />
      <Button title="Continue with Google" onPress={loginWithGoogle} />
      <Button title="Create account" onPress={() => navigation.navigate("SignUp")} />
      <Button title="Reset password" onPress={() => navigation.navigate("ResetPassword")} />
      <Button title="Continue as guest" onPress={continueAsGuest} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 12 },
  title: { fontSize: 42, fontWeight: "800" },
  subtitle: { fontSize: 16, color: "#475569", marginBottom: 16 },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 8, padding: 14 }
});
