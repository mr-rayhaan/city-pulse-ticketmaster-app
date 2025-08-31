import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import * as Localization from "expo-localization";
import en from "./en.json";
import ar from "./ar.json";
import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

type I18nState = {
  lang: "en" | "ar";
  isRTL: boolean;
  isInitialized: boolean;
  setLang: (lang: "en" | "ar") => Promise<void>;
  initialize: () => Promise<void>;
};

export const useI18nStore = create<I18nState>((set, get) => ({
  lang: "en",
  isRTL: false,
  isInitialized: false,
  
  setLang: async (lang) => {
    const isRTL = lang === "ar";
    
    // Update state immediately for UI reactivity
    set({ lang, isRTL });
    
    // Save to storage
    await AsyncStorage.setItem("@lang", lang);
    
    // Update i18next
    await i18n.changeLanguage(lang);
  },

  initialize: async () => {
    try {
      // Load persisted settings
      const savedLang = await AsyncStorage.getItem("@lang");

      let targetLang: "en" | "ar" = "en";

      if (savedLang === "ar" || savedLang === "en") {
        targetLang = savedLang;
      } else {
        // Use device default
        const deviceLang = (Localization?.getLocales?.()[0]?.languageCode ?? "en") === "ar" ? "ar" : "en";
        targetLang = deviceLang;
      }

      const isRTL = targetLang === "ar";

      console.log("Initializing i18n with:", { targetLang, isRTL });

      // Update state
      set({ 
        lang: targetLang, 
        isRTL, 
        isInitialized: true 
      });

      // Update i18next
      await i18n.changeLanguage(targetLang);

    } catch (error) {
      console.warn("Error initializing i18n:", error);
      // Set default state even if loading fails
      set({ 
        lang: "en", 
        isRTL: false, 
        isInitialized: true 
      });
    }
  }
}));

// Initialize i18next
i18n.use(initReactI18next).init({
  compatibilityJSON: "v4",
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export function useI18n() {
  const { t } = useTranslation();
  const lang = useI18nStore((s) => s.lang);
  const isRTL = useI18nStore((s) => s.isRTL);
  const isInitialized = useI18nStore((s) => s.isInitialized);

  const setLang = async (next: "en" | "ar") => {
    console.log("Setting language to:", next);
    await useI18nStore.getState().setLang(next);
  };

  return { t, lang, isRTL, isInitialized, setLang };
}