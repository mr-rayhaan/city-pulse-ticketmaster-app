import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as LocalAuthentication from "expo-local-authentication";

type User = {
  username: string;
  displayName: string;
  email?: string;
};

type AuthState = {
  user: User | null;
  initialized: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  biometricLogin: () => Promise<boolean>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
};

export const useAuth = create<AuthState>((set, get) => ({
  user: null,
  initialized: false,
  isLoading: true, // Start with loading true
  login: async (username, password) => {
    // Mock auth; accept any non-empty
    if (username && password) {
      const user = { username, displayName: username.toUpperCase() };
      set({ user });
      await AsyncStorage.setItem("@user", JSON.stringify(user));
      return true;
    }
    return false;
  },
  biometricLogin: async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    if (!hasHardware || !enrolled) return false;
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Biometric Login"
    });
    if (result.success) {
      const user = { username: "biometric", displayName: "Biometric User" };
      set({ user });
      await AsyncStorage.setItem("@user", JSON.stringify(user));
      return true;
    }
    return false;
  },
  logout: async () => {
    set({ user: null });
    await AsyncStorage.removeItem("@user");
  },
  hydrate: async () => {
    set({ isLoading: true });
    const raw = await AsyncStorage.getItem("@user");
    set({ 
      user: raw ? JSON.parse(raw) : null, 
      initialized: true,
      isLoading: false 
    });
  }
}));

// computed properties as a separate hook
export const useAuthState = () => {
  const auth = useAuth();
  return {
    ...auth,
    isLoggedIn: !!auth.user,
    isLoading: !auth.initialized
  };
};