import { useState, useEffect } from "react";

interface Settings {
  searchDelayEnabled: boolean;
  categoryDelayEnabled: boolean;
  dataLoadingDelayEnabled: boolean;
}

interface UseSettingsReturn {
  settings: Settings;
  updateSettings: (newSettings: Settings) => void;
}

const STORAGE_KEY = "catalog-settings";

const DEFAULT_SETTINGS: Settings = {
  searchDelayEnabled: true,
  categoryDelayEnabled: true,
  dataLoadingDelayEnabled: true,
};

export const useSettings = (): UseSettingsReturn => {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);

  useEffect(() => {
    try {
      const storedSettings = localStorage.getItem(STORAGE_KEY);
      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        if (parsedSettings && typeof parsedSettings === "object") {
          setSettings({ ...DEFAULT_SETTINGS, ...parsedSettings });
        }
      }
    } catch (error) {
      console.warn("Failed to load settings from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.warn("Failed to save settings to localStorage:", error);
    }
  }, [settings]);

  const updateSettings = (newSettings: Settings) => {
    setSettings(newSettings);
  };

  return {
    settings,
    updateSettings,
  };
};
