export const theme = {
  spacing: (n: number) => n * 8,
  colors: {
 
    bg: "#0a0e1a",
    bgSecondary: "#0f1419",
    card: "#1a1f2e",
    cardElevated: "#212735",
    text: "#ffffff",
    textSecondary: "#e2e8f0",
    subtext: "#94a3b8",
    subtextLight: "#64748b",
    primary: "#3b82f6",
    primaryLight: "#60a5fa",
    primaryDark: "#2563eb",
    accent: "#f59e0b",
    accentLight: "#fbbf24",
    border: "#334155",
    borderLight: "#475569",
    success: "#10b981",
    danger: "#ef4444",
    warning: "#f59e0b",
    // Gradient colors
    gradientStart: "#1e293b",
    gradientEnd: "#0f172a",
    // Glass effect
    glass: "rgba(30, 41, 59, 0.8)",
    glassBorder: "rgba(148, 163, 184, 0.2)",
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 999,
  },
  shadows: {
    sm: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    md: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    lg: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.35,
      shadowRadius: 16,
      elevation: 12,
    },
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: "800" as const,
      lineHeight: 40,
    },
    h2: {
      fontSize: 24,
      fontWeight: "700" as const,
      lineHeight: 32,
    },
    h3: {
      fontSize: 20,
      fontWeight: "600" as const,
      lineHeight: 28,
    },
    body: {
      fontSize: 16,
      fontWeight: "400" as const,
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      fontWeight: "500" as const,
      lineHeight: 20,
    },
    small: {
      fontSize: 12,
      fontWeight: "400" as const,
      lineHeight: 16,
    },
  },
  rtl: {
    getMargin: (isRTL: boolean, left: number, right: number) => ({
      marginLeft: isRTL ? right : left,
      marginRight: isRTL ? left : right,
    }),
    getPadding: (isRTL: boolean, left: number, right: number) => ({
      paddingLeft: isRTL ? right : left,
      paddingRight: isRTL ? left : right,
    }),
  },
};
