"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { DICTIONARIES, type Dictionary } from "@/locales";
import { LANG_COOKIE, LANG_COOKIE_AGE, LANG_PARAM, isLang, type Lang } from "./config";

type Value = { lang: Lang; t: Dictionary; setLang: (l: Lang) => void };
const Language = createContext<Value | null>(null);

const saved = (): Lang | null => {
  const v = document.cookie.match(new RegExp(`(?:^|; )${LANG_COOKIE}=([^;]*)`))?.[1];
  return isLang(v) ? v : null;
};

/**
 * THE LANGUAGE, IN PLACE.
 *
 * Switching replaces the words and nothing else. Every component that says
 * something reads it from here, so React updates text nodes and leaves the
 * elements, and with them the scroll position, the open panel, the gallery
 * and whatever has been typed, exactly where they were.
 */
export function LanguageProvider({ initial, children }: { initial: Lang; children: React.ReactNode }) {
  const [lang, set] = useState<Lang>(initial);

  const setLang = useCallback((next: Lang) => {
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=${LANG_COOKIE_AGE}; samesite=lax`;
    // An address that names its language would undo the choice on a refresh.
    const url = new URL(window.location.href);
    if (url.searchParams.has(LANG_PARAM)) {
      url.searchParams.delete(LANG_PARAM);
      // null, not the current state: that is how the router hears about it,
      // and otherwise its next refresh would ask for the old address again
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    set(next);
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  // A page restored by the back button carries the language it was left in,
  // which may not be the one chosen since.
  useEffect(() => {
    const back = (e: PageTransitionEvent) => {
      const s = saved();
      if (e.persisted && s) set(s);
    };
    window.addEventListener("pageshow", back);
    return () => window.removeEventListener("pageshow", back);
  }, []);

  const value = useMemo(() => ({ lang, t: DICTIONARIES[lang], setLang }), [lang, setLang]);
  return <Language.Provider value={value}>{children}</Language.Provider>;
}

export function useLanguage(): Value {
  const v = useContext(Language);
  if (!v) throw new Error("useLanguage needs a LanguageProvider above it");
  return v;
}

export const useT = () => useLanguage().t;

/**
 * The one thing the client cannot translate by itself is the document head,
 * which belongs to the server. When a route was rendered in another language
 * than the one now in use, right after a switch or on the way back to an
 * older page, it is asked for again. A refresh keeps all client state.
 */
export function LanguageSync({ rendered }: { rendered: Lang }) {
  const { lang } = useLanguage();
  const router = useRouter();
  useEffect(() => {
    // Offline, a refresh would end in a full navigation and lose the form.
    if (lang !== rendered && navigator.onLine) router.refresh();
  }, [lang, rendered, router]);
  return null;
}
