import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useAuthState } from "../core/hooks/useAuth";
import { theme } from "../theme";
import { useI18n } from "../core/i18n";
import { createRtlHelper } from "../core/utils/rtlHelper";

export default function ProfileScreen() {
  const { user, logout } = useAuthState();
  const { t, lang, setLang, isRTL } = useI18n();
  const router = useRouter();

  // Create RTL helper
  const rtlText = createRtlHelper(isRTL);

  const handleLogout = async () => {
    await logout();
    router.dismissAll();
    router.replace("/login");
  };

  const toggleLanguage = () => {
    setLang(lang === "en" ? "ar" : "en");
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: theme.colors.bg,
      padding: 16,
      ...rtlText.getPadding(16, 16)
    }}>
      <Text style={{
        color: theme.colors.text,
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 24,
        ...rtlText.getTextAlign()
      }}>
        {t("profile")}
      </Text>

      <Text style={{
        color: theme.colors.text,
        fontSize: 18,
        marginBottom: 8,
        ...rtlText.getTextAlign()
      }}>
        {user?.displayName || "User"}
      </Text>

      <Text style={{
        color: theme.colors.subtext,
        marginBottom: 24,
        ...rtlText.getTextAlign()
      }}>
        {user?.email || user?.username}
      </Text>

      <TouchableOpacity
        onPress={toggleLanguage}
        style={{
          backgroundColor: theme.colors.border,
          padding: 16,
          borderRadius: 10,
          marginBottom: 12,
          ...rtlText.getPadding(16, 16)
        }}
      >
        <Text style={{
          color: theme.colors.text,
          textAlign: "center",
          ...rtlText.getTextAlign()
        }}>
          Switch to {lang === "en" ? "العربية" : "English"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleLogout}
        style={{
          backgroundColor: "tomato",
          padding: 16,
          borderRadius: 10,
          ...rtlText.getPadding(16, 16)
        }}
      >
        <Text style={{
          color: "white",
          fontWeight: "bold",
          textAlign: "center",
          ...rtlText.getTextAlign()
        }}>
          {t("logout")}
        </Text>
      </TouchableOpacity>
    </View>
  );
}