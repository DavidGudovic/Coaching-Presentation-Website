import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslation from '@/locales/en/translation.json';
import srTranslation from '@/locales/sr/translation.json';

const resources = {
    en: {
        translation: enTranslation,
    },
    sr: {
        translation: srTranslation,
    },
};

i18n
    .use(LanguageDetector) // Detect user language
    .use(initReactI18next) // Pass i18n instance to react-i18next
    .init({
        resources,
        fallbackLng: 'sr',
        debug: import.meta.env.DEV,
        interpolation: {
            escapeValue: false, // React already escapes  values
        },
    }).then(r => console.log('i18n initialized', r));

export default i18n;
