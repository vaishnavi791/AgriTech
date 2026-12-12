import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './resources/en';
import hi from './resources/hi';

export type LanguageCode = 'en' | 'hi';

const deviceLanguage = getLocales()[0]?.languageCode?.toLowerCase();
const initialLanguage: LanguageCode = deviceLanguage === 'hi' ? 'hi' : 'en';

export const i18nReady = i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, hi: { translation: hi } },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnNull: false,
});

export function isLanguageCode(value: string | null): value is LanguageCode {
  return value === 'en' || value === 'hi';
}

export function getDeviceLanguage(): LanguageCode {
  return initialLanguage;
}

export default i18n;
