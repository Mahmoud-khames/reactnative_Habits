import { useAuth } from "@/lib/auth-context";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";

export default function AuthScreen() {
  const [isSignup, setIsSignup] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const { signIn, signUp } = useAuth();
  const router = useRouter();
  const handleAuth = async () => {
    setError(null);

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    // Handle authentication logic here
    console.log("Auth successful!");
    setError(null);
    try {
      if (isSignup) {
        const error = await signUp(email, password);
        if (error) {
          setError(error);
        }
      } else {
        const error = await signIn(email, password);
        if (error) {
          setError(error);
        }
      }
    } catch (error) {
    } finally {
      router.replace("/");
    }
  };

  const handleSwitchMode = () => {
    setIsSignup((prev) => !prev);
    setError(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.content}>
        <Text style={styles.title}>
          {isSignup ? "Create Account" : "Welcome Back"}
        </Text>

        <TextInput
          style={styles.input}
          label="Email"
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          mode="outlined"
          value={email}
          onChangeText={setEmail}
          left={<TextInput.Icon icon="email" />}
        />

        <TextInput
          style={styles.input}
          label="Password"
          placeholder="Enter your password"
          secureTextEntry={!showPassword}
          mode="outlined"
          value={password}
          onChangeText={setPassword}
          left={<TextInput.Icon icon="lock" />}
          right={
            <TextInput.Icon
              icon={showPassword ? "eye-off" : "eye"}
              onPress={() => setShowPassword(!showPassword)}
            />
          }
        />

        {error && <Text style={styles.error}>{error}</Text>}

        <Button mode="contained" style={styles.button} onPress={handleAuth}>
          {isSignup ? "Sign Up" : "Sign In"}
        </Button>

        <Button mode="text" onPress={handleSwitchMode}>
          {isSignup
            ? "Already have an account? Log In"
            : "Don't have an account? Sign Up"}
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    backgroundColor: "#fff",
  },
  error: {
    color: "#d32f2f",
    textAlign: "center",
    backgroundColor: "#ffebee",
    padding: 10,
    borderRadius: 8,
  },
  button: {
    marginTop: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
});
