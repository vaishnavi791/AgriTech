import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

import { STORAGE_KEYS } from '@/constants/storage';
import i18n, {
  getDeviceLanguage,
  i18nReady,
  isLanguageCode,
  type LanguageCode,
} from '@/localization/i18n';

interface SettingsState {
  language: LanguageCode | null;
  displayLanguage: LanguageCode;
  welcomeComplete: boolean;
  isHydrated: boolean;
  error: string | null;
  hydrate: () => Promise<void>;
  previewLanguage: (language: LanguageCode) => Promise<void>;
  selectLanguage: (language: LanguageCode) => Promise<void>;
  completeWelcome: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  language: null,
  displayLanguage: getDeviceLanguage(),
  welcomeComplete: false,
  isHydrated: false,
  error: null,
  hydrate: async () => {
    try {
      await i18nReady;
      const [storedLanguage, storedWelcome] = await Promise.all([
        SecureStore.getItemAsync(STORAGE_KEYS.language),
        SecureStore.getItemAsync(STORAGE_KEYS.welcomeComplete),
      ]);
      const language = isLanguageCode(storedLanguage) ? storedLanguage : null;
      const displayLanguage = language ?? getDeviceLanguage();
      await i18n.changeLanguage(displayLanguage);
      set({
        language,
        displayLanguage,
        welcomeComplete: storedWelcome === 'true',
        isHydrated: true,
        error: null,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Could not load saved app settings.';
      set({ isHydrated: true, error: message });
    }
  },
  previewLanguage: async (language) => {
    await i18n.changeLanguage(language);
    set({ displayLanguage: language, error: null });
  },
  selectLanguage: async (language) => {
    await i18n.changeLanguage(language);
    await SecureStore.setItemAsync(STORAGE_KEYS.language, language);
    set({ language, displayLanguage: language, error: null });
  },
  completeWelcome: async () => {
    await SecureStore.setItemAsync(STORAGE_KEYS.welcomeComplete, 'true');
    set({ welcomeComplete: true, error: null });
  },
}));
