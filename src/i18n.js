import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: "en", // اللغة الافتراضية الآن هي العربية
  fallbackLng: "en", // اللغة البديلة عند عدم وجود ترجمة
  interpolation: {
    escapeValue: false,
  },
});

// تعيين الاتجاه الافتراضي عند التحميل الأولي بناءً على اللغة الافتراضية
document.documentElement.lang = "en";
document.documentElement.dir = "ltr";

export default i18n;
