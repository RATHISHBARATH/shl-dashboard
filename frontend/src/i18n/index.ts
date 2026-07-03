import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          "backToHome": "Back to Home",
          "processing": "SHL is processing...",
        }
      },
      es: {
        translation: {
          "backToHome": "Volver al inicio",
          "processing": "SHL está procesando...",
        }
      }
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false }
  });

export default i18n;