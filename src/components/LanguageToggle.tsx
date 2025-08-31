import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useI18n } from "../core/i18n";
import { theme } from "../theme";
import { createRtlHelper } from "../core/utils/rtlHelper";

export default function LanguageToggle() {
  const { t, lang, setLang, isRTL } = useI18n();

  // Create RTL helper 
  const rtlText = createRtlHelper(isRTL);

  return (
    <View style={{
      flexDirection: isRTL ? "row-reverse" : "row",
      gap: 8
    }}>
      <TouchableOpacity
        onPress={() => setLang("en")}
        style={{
          paddingHorizontal: 12,
          paddingVertical: 8,
          borderRadius: 10,
          backgroundColor: lang === "en" ? theme.colors.primary : theme.colors.border,
          ...rtlText.getPadding(12, 12)
        }}
      >
        <Text style={{
          color: theme.colors.text,
          ...rtlText.getTextAlign()
        }}>
          {t("english")}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setLang("ar")}
        style={{
          paddingHorizontal: 12,
          paddingVertical: 8,
          borderRadius: 10,
          backgroundColor: lang === "ar" ? theme.colors.primary : theme.colors.border,
          ...rtlText.getPadding(12, 12)
        }}
      >
        <Text style={{
          color: theme.colors.text,
          ...rtlText.getTextAlign()
        }}>
          {t("arabic")}
        </Text>
      </TouchableOpacity>
    </View>
  );
}