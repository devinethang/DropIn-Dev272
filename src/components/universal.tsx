import { Appearance, StyleSheet } from "react-native";

// Light and dark palettes. The app starts in the phone's appearance, and the
// Dark Mode switch on the Profile screen overrides it (saved on the device).
const lightColors = {
  bg: "#F8FAFF",
  border: "#C4CBD9",
  error: "#B91C1C",
  surface: "#FFFFFF",
  text: "#10265C",
  primary: "#2455D6",
  secondary: "#536B99",
  accent: "#A9C7FF",
  burgundy: "#10265C",
  teal: "#2455D6",
  blue: "#A9C7FF",
  slate: "#536B99",
  white: "#FFFFFF",
  muted: "#667899",
  silver: "#C4CBD9",
  ice: "#E9EEFA",
};

const darkColors: typeof lightColors = {
  bg: "#0F1420",
  border: "#2E3850",
  error: "#F87171",
  surface: "#1A2233",
  text: "#E6ECFA",
  primary: "#4F7BEF",
  secondary: "#A3B1CC",
  accent: "#3A5BA8",
  burgundy: "#E6ECFA",
  teal: "#4F7BEF",
  blue: "#2B3F6E",
  slate: "#A3B1CC",
  white: "#FFFFFF",
  muted: "#8593AE",
  silver: "#3A4560",
  ice: "#22304F",
};

export type ColorScheme = "light" | "dark";

let currentScheme: ColorScheme =
  Appearance.getColorScheme() === "dark" ? "dark" : "light";

// One shared object, updated in place when the theme changes, so every file
// that imports `colors` sees the new values after the app re-renders.
export const colors: typeof lightColors = {
  ...(currentScheme === "dark" ? darkColors : lightColors),
};

const themedSheets: { target: object; factory: () => object }[] = [];

// Wrap a StyleSheet.create call so its colors update when the theme changes.
export function themedStyles<T extends object>(factory: () => T): T {
  const target = factory();
  themedSheets.push({ target, factory });
  return target;
}

export function getColorScheme(): ColorScheme {
  return currentScheme;
}

export function applyColorScheme(scheme: ColorScheme) {
  currentScheme = scheme;
  Object.assign(colors, scheme === "dark" ? darkColors : lightColors);
  for (const sheet of themedSheets) {
    Object.assign(sheet.target, sheet.factory());
  }
}

export const styles = themedStyles(() =>
  StyleSheet.create({
    main: {
      flex: 1,
      backgroundColor: colors.bg,
    },

    container: {
      flex: 1,
      padding: 20,
      gap: 16,
      backgroundColor: colors.bg,
    },

    title: {
      fontSize: 30,
      fontWeight: "700",
      textAlign: "left",
      color: colors.text,
    },

    list: {
      padding: 8,
      gap: 12,
    },

    row: {
      padding: 16,
      backgroundColor: colors.surface,
      flexDirection: "column",
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      gap: 6,
    },

    rowTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: colors.text,
    },

    searchBar: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 10,
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 8,
    },

    searchButton: {
      backgroundColor: colors.primary,
      borderRadius: 10,
      paddingVertical: 12,
      paddingHorizontal: 16,
      alignItems: "center",
      justifyContent: "center",
    },

    editButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.blue,
      borderRadius: 10,
      padding: 10,
    },

    item: {
      fontSize: 20,
      textAlign: "center",
      padding: 8,
      color: colors.text,
    },

    input: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      alignSelf: "stretch",
      backgroundColor: colors.surface,
      color: colors.text,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 16,
      minHeight: 50,
    },

    inputError: {
      borderColor: colors.error,
    },

    error: {
      color: colors.error,
      fontSize: 13,
    },

    label: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.text,
    },

    form: {
      flexGrow: 1,
      padding: 20,
      gap: 16,
      backgroundColor: colors.bg,
    },

    timeInput: {
      flex: 1,
    },

    fieldRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },

    dataDisplay: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 16,
      gap: 10,
      borderWidth: 1,
      borderColor: colors.border,
    },

    center: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
    },

    link: {
      color: colors.primary,
      fontWeight: "600",
    },

    button: {
      backgroundColor: colors.primary,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 12,
      alignSelf: "flex-start",
      alignItems: "center",
      justifyContent: "center",
    },

    buttonText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: "600",
    },

    card: {
      padding: 18,
      borderRadius: 14,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      gap: 8,
    },

    cardMain: {
      gap: 6,
    },

    cardTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.text,
    },

    cardSub: {
      fontSize: 14,
      color: colors.muted,
    },

    listButton: {
      justifyContent: "center",
      padding: 18,
      marginVertical: 6,
      backgroundColor: colors.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border,
      gap: 6,
    },

    LoginButton: {
      height: 50,
      backgroundColor: colors.primary,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 8,
    },

    LoginInput: {
      height: 50,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      paddingHorizontal: 14,
      marginBottom: 16,
      fontSize: 16,
      backgroundColor: colors.surface,
      color: colors.text,
    },

    WelcomeTitle: {
      fontSize: 28,
      fontWeight: "700",
      marginBottom: 24,
      textAlign: "center",
      color: colors.text,
    },

    WelcomeContainer: {
      flex: 1,
      justifyContent: "center",
      paddingHorizontal: 24,
      backgroundColor: colors.bg,
    },

    LoginContainer: {
      flexGrow: 1,
      justifyContent: "center",
      paddingVertical: 32,
    },

    LoginLogo: {
      width: 82,
      height: 82,
      alignSelf: "center",
      marginBottom: 10,
    },

    LoginTitle: {
      fontSize: 38,
      fontWeight: "800",
      letterSpacing: 3,
      textAlign: "center",
      color: colors.primary,
    },

    LoginSubtitle: {
      fontSize: 14,
      textAlign: "center",
      color: colors.secondary,
      marginTop: 8,
      marginBottom: 26,
    },

    LoginCard: {
      backgroundColor: colors.surface,
      borderRadius: 24,
      padding: 28,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.secondary,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 5,
    },

    LoginLabel: {
      fontSize: 14,
      fontWeight: "500",
      color: colors.secondary,
      marginBottom: 8,
    },

    RegisterButton: {
      height: 50,
      backgroundColor: colors.blue,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 12,
    },

    RegisterButtonText: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "600",
    },

    ProfileContainer: {
      flexGrow: 1,
      padding: 20,
      paddingTop: 60,
      gap: 20,
      backgroundColor: colors.bg,
    },

    ProfileHeader: {
      alignItems: "center",
      gap: 10,
      paddingVertical: 20,
    },

    ProfileAvatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors.surface,
    },

    ProfileUsername: {
      fontSize: 26,
      fontWeight: "700",
      color: colors.text,
      marginTop: 8,
    },

    ProfileButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 10,
    },

    ProfileAccountRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 12,
    },

    ProfileAccountText: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.text,
    },

    ProfileDivider: {
      height: 1,
      backgroundColor: colors.border,
    },

    ProfileDeleteText: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.error,
    },

    ProfileDeleteArrow: {
      color: colors.error,
      fontSize: 22,
    },
  }),
);
