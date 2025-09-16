import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import kn from './locales/kn.json';
import hi from './locales/hi.json';

const resources = {
  en: { translation: en },
  kn: { translation: kn },
  hi: { translation: hi },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',          // default language
    fallbackLng: 'en',  // fallback language
    interpolation: {
      escapeValue: false, // react already safe from XSS
    },
  });

export default i18n;
window.i18next = i18n;
