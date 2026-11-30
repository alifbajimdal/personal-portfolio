import { THEME_COLOR_STORAGE_KEY, ThemeOption, themeOptions } from "@/lib/theme-colors";

const listeners = new Set<() => void>();
let memoryTheme: ThemeOption = themeOptions[0];

function getStoredTheme(): ThemeOption {
  if (typeof window === "undefined") return themeOptions[0];

  try {
    const saved = window.localStorage.getItem(THEME_COLOR_STORAGE_KEY);
    if (saved) {
      const matched = themeOptions.find((theme) => theme.value === saved);
      if (matched) {
        memoryTheme = matched;
        return matched;
      }
    }
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.warn("Failed to read theme color from localStorage:", error);
    }
  }

  return memoryTheme;
}

function getServerSnapshot(): ThemeOption {
  return themeOptions[0];
}

function themeSubscribe(callback: () => void) {
  listeners.add(callback);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_COLOR_STORAGE_KEY || event.key === null) {
      if (event.newValue === null) {
        memoryTheme = themeOptions[0];
      }
      document.documentElement.style.setProperty("--primary", getStoredTheme().value);
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function setThemeColor(color: ThemeOption) {
  memoryTheme = color;

  try {
    window.localStorage.setItem(THEME_COLOR_STORAGE_KEY, color.value);
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.warn("Failed to save theme color to localStorage:", error);
    }
  }

  document.documentElement.style.setProperty("--primary", color.value);
  listeners.forEach((listener) => listener());
}

export {
  getStoredTheme,
  getServerSnapshot,
  themeSubscribe,
  setThemeColor
}