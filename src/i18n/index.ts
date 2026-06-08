import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import es from "./locales/es.json";
import ca from "./locales/ca.json";
import nl from "./locales/nl.json";

// Future languages: fr, de, it — drop a JSON file in ./locales and add it
// to `resources` and SUPPORTED_LANGUAGES below. The UI selector reads from
// SUPPORTED_LANGUAGES so adding the entry there exposes it instantly.
export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
  { code: "ca", label: "CAT" },
  { code: "nl", label: "NL" },
] as const;

export type LangCode = (typeof SUPPORTED_LANGUAGES)[number]["code"];

const STORAGE_KEY = "loqora.lang";

function detectInitial(): LangCode {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(STORAGE_KEY) as LangCode | null;
  if (stored && SUPPORTED_LANGUAGES.some((l) => l.code === stored)) return stored;
  return "en";
}

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      es: { translation: es },
      ca: { translation: ca },
      nl: { translation: nl },
    },
    lng: detectInitial(),
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    returnObjects: true,
  });

  i18n.on("languageChanged", (lng) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, lng);
      document.documentElement.lang = lng;
    }
  });
}

export default i18n;
