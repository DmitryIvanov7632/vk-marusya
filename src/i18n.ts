import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import commonEn from './locales/en/common.json';
import languagesEn from './locales/en/languages.json';
import errorsEn from './locales/en/errors.json';
import genresEn from './locales/en/genres.json';
import interfaceEn from './locales/en/interface.json';

import commonRu from './locales/ru/common.json';
import languagesRu from './locales/ru/languages.json';
import errorsRu from './locales/ru/errors.json';
import genresRu from './locales/ru/genres.json';
import interfaceRu from './locales/ru/interface.json';

i18n.use(initReactI18next).init({
  resources: {
    en: { 
        common: commonEn,
        languages: languagesEn,
        errors: errorsEn,
        genres: genresEn,
        interface: interfaceEn,
     },
    ru: { 
        common: commonRu,
        languages: languagesRu,
        errors: errorsRu,
        genres: genresRu,
        interface: interfaceRu,
     },
  },
  lng: localStorage.getItem('language') || 'ru', 
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  pluralSeparator: '_'
});

export default i18n;