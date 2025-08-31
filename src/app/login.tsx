import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useAuthState } from "../core/hooks/useAuth";
import { theme } from "../theme";
import { useI18n } from "../core/i18n";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login, biometricLogin } = useAuthState();
  const { t } = useI18n();
  const router = useRouter();

  const handleLogin = async () => {
    const success = await login(username, password);
    if (success) {
      router.replace("/");
    } else {
      Alert.alert("Login Failed", "Please check your credentials");
    }
  };

  const handleBiometricLogin = async () => {
    const success = await biometricLogin();
    if (success) {
      router.replace("/");
    } else {
      Alert.alert("Biometric Login Failed", "Unable to authenticate");
    }
  };

  return (
    <LinearGradient
      colors={[theme.colors.bg, theme.colors.bgSecondary]}
      style={{ flex: 1 }}
    >
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={{ 
          flex: 1, 
          justifyContent: "center", 
          paddingHorizontal: 24,
          paddingVertical: 32
        }}>
          {/* Header */}
          <View style={{ alignItems: "center", marginBottom: 48 }}>
            <View style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: theme.colors.glass,
              borderWidth: 1,
              borderColor: theme.colors.glassBorder,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 24,
              ...theme.shadows.md
            }}>
              <Text style={{
                fontSize: 28,
                fontWeight: "800",
                color: theme.colors.primary
              }}>
                CP
              </Text>
            </View>
            
            <Text style={{
              ...theme.typography.h2,
              color: theme.colors.text,
              marginBottom: 8
            }}>
              Welcome Back
            </Text>
            
            <Text style={{
              ...theme.typography.caption,
              color: theme.colors.subtext,
              textAlign: "center"
            }}>
              Sign in to continue discovering events
            </Text>
          </View>

          {/* Login Form */}
          <View style={{
            backgroundColor: theme.colors.glass,
            borderRadius: theme.radius.xl,
            borderWidth: 1,
            borderColor: theme.colors.glassBorder,
            padding: 24,
            marginBottom: 24,
            ...theme.shadows.lg
          }}>
            <TextInput
              value={username}
              onChangeText={setUsername}
              placeholder="Username"
              placeholderTextColor={theme.colors.subtextLight}
              style={{ 
                ...theme.typography.body,
                color: theme.colors.text,
                backgroundColor: theme.colors.cardElevated,
                borderRadius: theme.radius.md,
                paddingHorizontal: 16,
                paddingVertical: 14,
                marginBottom: 16,
                borderWidth: 1,
                borderColor: theme.colors.border
              }}
            />
            
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry
              placeholderTextColor={theme.colors.subtextLight}
              style={{ 
                ...theme.typography.body,
                color: theme.colors.text,
                backgroundColor: theme.colors.cardElevated,
                borderRadius: theme.radius.md,
                paddingHorizontal: 16,
                paddingVertical: 14,
                marginBottom: 20,
                borderWidth: 1,
                borderColor: theme.colors.border
              }}
            />
            
            {/* Primary Login Button */}
            <TouchableOpacity 
              onPress={handleLogin}
              style={{ 
                backgroundColor: theme.colors.primary,
                paddingVertical: 16,
                borderRadius: theme.radius.md,
                marginBottom: 12,
                ...theme.shadows.sm
              }}
            >
              <Text style={{ 
                ...theme.typography.body,
                color: "white", 
                fontWeight: "600", 
                textAlign: "center" 
              }}>
                Sign In
              </Text>
            </TouchableOpacity>
            
            {/* Divider */}
            <View style={{ 
              flexDirection: "row", 
              alignItems: "center", 
              marginVertical: 20 
            }}>
              <View style={{ 
                flex: 1, 
                height: 1, 
                backgroundColor: theme.colors.border 
              }} />
              <Text style={{
                ...theme.typography.small,
                color: theme.colors.subtext,
                marginHorizontal: 16
              }}>
                or
              </Text>
              <View style={{ 
                flex: 1, 
                height: 1, 
                backgroundColor: theme.colors.border 
              }} />
            </View>
            
            {/* Biometric Login Button */}
            <TouchableOpacity 
              onPress={handleBiometricLogin}
              style={{ 
                backgroundColor: theme.colors.cardElevated,
                borderWidth: 2,
                borderColor: theme.colors.accent,
                paddingVertical: 14,
                borderRadius: theme.radius.md,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                ...theme.shadows.sm
              }}
            >
              <Text style={{
                fontSize: 20,
                marginRight: 8
              }}>
                🔒
              </Text>
              <Text style={{ 
                ...theme.typography.caption,
                color: theme.colors.accent, 
                fontWeight: "600"
              }}>
                Biometric Login
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <Text style={{
            ...theme.typography.small,
            color: theme.colors.subtextLight,
            textAlign: "center",
            opacity: 0.8
          }}>
            Use any username and password to continue
          </Text>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}