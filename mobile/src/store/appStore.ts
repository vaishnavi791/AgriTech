import * as Localization from 'expo-localization';
import { create } from 'zustand';

import { STORAGE_KEYS } from '@/constants/storage';
import i18n from '@/localization/i18n';
import { secureStorage } from '@/services/secureStorage';

export type SupportedLanguage = 'en' | 'hi';

type AppState = {
  language: SupportedLanguage | null;
  isHydrated: boolean;
  hydrateLanguage: () => Promise<void>;
  setLanguage: (language: SupportedLanguage) => Promise<void>;
};

function deviceLanguage(): SupportedLanguage {
  const code = Localization.getLocales()[0]?.languageCode;
  return code === 'hi' ? 'hi' : 'en';
}

export const useAppStore = create<AppState>((set) => ({
  language: null,
  isHydrated: false,

  hydrateLanguage: async () => {
    const saved = await secureStorage.get(STORAGE_KEYS.LANGUAGE);
    const language =
      saved === 'en' || saved === 'hi' ? saved : null;

    if (language) {
      await i18n.changeLanguage(language);
    } else {
      await i18n.changeLanguage(deviceLanguage());
    }

    set({ language, isHydrated: true });
  },

  setLanguage: async (language) => {
    await secureStorage.set(STORAGE_KEYS.LANGUAGE, language);
    await i18n.changeLanguage(language);
    set({ language });
  },
}));
