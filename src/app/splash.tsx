import React, { useEffect } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useAuthState } from "../core/hooks/useAuth";
import { theme } from "../theme";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const { isLoggedIn, isLoading, initialized } = useAuthState();
  const router = useRouter();

  useEffect(() => {
    if (!initialized) return;

    const timer = setTimeout(() => {
      if (isLoggedIn) {
        router.replace("/");
      } else {
        router.replace("/login");
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [isLoggedIn, initialized]);

  return (
    <LinearGradient
      colors={[theme.colors.bg, theme.colors.bgSecondary, theme.colors.primary]}
      locations={[0, 0.7, 1]}
      style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
    >
      {/* Logo/Brand Circle */}
      <View style={{
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: theme.colors.glass,
        borderWidth: 2,
        borderColor: theme.colors.glassBorder,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 32,
        ...theme.shadows.lg
      }}>
        <Text style={{
          fontSize: 36,
          fontWeight: "800",
          color: theme.colors.primary,
          textAlign: "center"
        }}>
          CP
        </Text>
      </View>

      {/* App Title */}
      <Text style={{
        ...theme.typography.h1,
        color: theme.colors.text,
        marginBottom: 8,
        textAlign: "center",
        letterSpacing: 1
      }}>
        City Pulse
      </Text>

      <Text style={{
        ...theme.typography.caption,
        color: theme.colors.subtext,
        marginBottom: 48,
        textAlign: "center"
      }}>
        Discover Events Around You
      </Text>

      {/* Loading Indicator */}
      <View style={{
        alignItems: "center",
        justifyContent: "center",
        height: 60
      }}>
        <ActivityIndicator size="large" color={theme.colors.primaryLight} />
        <Text style={{
          ...theme.typography.small,
          color: theme.colors.subtextLight,
          marginTop: 12,
          opacity: 0.8
        }}>
          Initializing...
        </Text>
      </View>
    </LinearGradient>
  );
}