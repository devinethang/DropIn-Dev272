import { createContext, useContext } from "react";

export const THEME_STORAGE_KEY = "dropin.colorScheme";

type ThemeContextValue = {
  isDark: boolean;
  setDarkMode: (dark: boolean) => void;
};

export const ThemeContext = createContext<ThemeContextValue>({
  isDark: false,
  setDarkMode: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}
