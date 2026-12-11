import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { en } from '@/localization/resources/en';
import { hi } from '@/localization/resources/hi';

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
  },
  lng: 'en',
  fallbackLng: 'en',
  supportedLngs: ['en', 'hi'],
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
