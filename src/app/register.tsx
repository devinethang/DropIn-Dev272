import { colors, styles } from "@/components/universal";
import { getSupabase } from "@/lib/supabase";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export default function RegisterScreen() {
  const supabase = getSupabase();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert("Missing Fields", "Please complete all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Password Mismatch",
        "Please make sure your passwords match.",
      );
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            username: username.trim(),
          },
        },
      });

      if (error) {
        Alert.alert("Registration Failed", error.message);
        return;
      }

      if (!data.session) {
        Alert.alert(
          "Check Your Email",
          "Please confirm your email address before signing in.",
          [
            {
              text: "OK",
              onPress: () => router.replace("/sign-in"),
            },
          ],
        );
        return;
      }
    } catch {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.WelcomeContainer}
    >
      <ScrollView
        contentContainerStyle={styles.LoginContainer}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require("../../assets/images/drop-in-logo.png")}
          style={styles.LoginLogo}
          resizeMode="contain"
        />

        <Text style={styles.LoginTitle}>DROP IN</Text>
        <Text style={styles.LoginSubtitle}>Find your game. Join the fun.</Text>

        <View style={styles.LoginCard}>
          <Text style={styles.WelcomeTitle}>Create Account</Text>

          <Text style={styles.LoginLabel}>Username</Text>
          <TextInput
            style={styles.LoginInput}
            placeholder="Enter your username"
            placeholderTextColor={colors.muted}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.LoginLabel}>Email Address</Text>
          <TextInput
            style={styles.LoginInput}
            placeholder="name@example.com"
            placeholderTextColor={colors.muted}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.LoginLabel}>Password</Text>
          <TextInput
            style={styles.LoginInput}
            placeholder="Create your password"
            placeholderTextColor={colors.muted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <Text style={styles.LoginLabel}>Confirm Password</Text>
          <TextInput
            style={styles.LoginInput}
            placeholder="Confirm your password"
            placeholderTextColor={colors.muted}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          <Pressable
            style={styles.LoginButton}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>Register</Text>
            )}
          </Pressable>

          <Pressable
            style={styles.RegisterButton}
            onPress={() => router.replace("/sign-in")}
            disabled={loading}
          >
            <Text style={styles.RegisterButtonText}>Back to Sign In</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
