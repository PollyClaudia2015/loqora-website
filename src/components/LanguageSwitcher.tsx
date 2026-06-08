import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES, type LangCode } from "@/i18n";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const current = (i18n.resolvedLanguage ?? i18n.language ?? "en").slice(0, 2) as LangCode;

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="hidden sm:flex items-center gap-0.5 glass rounded-full px-1 py-1 text-[11px] font-semibold tracking-wider"
    >
      {(["ca", "es", "en"] as const)
        .map((code) => SUPPORTED_LANGUAGES.find((l) => l.code === code)!)
        .map((l, i) => {
        const active = current === l.code;
        return (
          <div key={l.code} className="flex items-center">
            {i > 0 && <span className="text-muted-foreground/40 mx-0.5">|</span>}
            <button
              type="button"
              onClick={() => i18n.changeLanguage(l.code)}
              aria-pressed={active}
              className={`px-2 py-0.5 rounded-full transition-colors ${
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </button>
          </div>
        );
      })}
    </div>
  );
}
