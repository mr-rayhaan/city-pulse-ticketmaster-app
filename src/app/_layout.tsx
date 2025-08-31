import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Stack } from "expo-router";
import { useRouter } from "expo-router";
import { useAuthState } from "../core/hooks/useAuth";
import { useFavorites } from "../core/hooks/useFavorites";
import { useI18n, useI18nStore } from "../core/i18n";
import { theme } from "../theme";

export default function Layout() {
  const [isAppReady, setIsAppReady] = useState(false);
  const authState = useAuthState();
  const favorites = useFavorites();
  const router = useRouter();
  const { isInitialized, isRTL, lang } = useI18n();

  // Initialize everything on app start
  useEffect(() => {
    const initializeApp = async () => {
      console.log("Starting app initialization...");
      
      // Initialize i18n first
      await useI18nStore.getState().initialize();
      
      // Then initialize other services
      authState.hydrate();
      favorites.hydrate();
      
      setIsAppReady(true);
      console.log("App initialization complete");
    };
    
    initializeApp();
  }, []);

  // Handle navigation after app is ready
  useEffect(() => {
    if (!isAppReady || authState.isLoading || !authState.initialized) {
      return;
    }

    console.log("Handling navigation, isLoggedIn:", authState.isLoggedIn);

    if (!authState.isLoggedIn) {
      router.replace("/login");
    }
  }, [authState.isLoggedIn, authState.isLoading, authState.initialized, isAppReady]);

  // Log RTL changes for debugging
  useEffect(() => {
    console.log("RTL state changed:", { isRTL, lang });
  }, [isRTL, lang]);

  // Show loading screen while initializing
  if (!isAppReady || !isInitialized) {
    return (
      <View style={{ 
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center",
        backgroundColor: theme.colors.bg 
      }}>
        <Text style={{ 
          color: theme.colors.text,
          fontSize: 18,
          marginBottom: 16 
        }}>
          Loading...
        </Text>
        <View style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          borderWidth: 3,
          borderColor: theme.colors.primary,
          borderTopColor: "transparent"
        }} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen name="splash" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ title: "City Pulse | Home" }} />
        <Stack.Screen name="login" options={{ title: "City Pulse | Login" }} />
        <Stack.Screen name="profile" options={{ title: "City Pulse | Profile" }} />
        <Stack.Screen name="event-details" options={{ title: "City Pulse | Event Details" }} />
      </Stack>
    </GestureHandlerRootView>
  );
}