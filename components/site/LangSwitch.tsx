"use client";

import { LANGS } from "@/lib/i18n/config";
import { useLanguage } from "@/lib/i18n/client";

const NAMES = { en: "English", nl: "Nederlands" } as const;

/**
 * EN / NL. Two words in the voice of the navigation: the one in use is
 * underlined, the other stands back. Each is named in its own language, so
 * it can be found by somebody who cannot read the page.
 */
export function LangSwitch({ className }: { className?: string }) {
  const { lang, t, setLang } = useLanguage();
  return (
    <div className={`lang${className ? ` ${className}` : ""}`} role="group" aria-label={t.common.language}>
      {LANGS.map((l, i) => (
        <span key={l} className="lang__item">
          {i > 0 ? <span className="lang__slash" aria-hidden="true">/</span> : null}
          <button type="button" lang={l} aria-pressed={l === lang} onClick={() => setLang(l)}>
            <span aria-hidden="true">{l.toUpperCase()}</span>
            <span className="sr-only">{NAMES[l]}</span>
          </button>
        </span>
      ))}
    </div>
  );
}
