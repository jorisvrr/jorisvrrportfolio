/**
 * LANGUAGE — what both sides of the site need to know about it.
 *
 * The choice lives in one cookie, so the server can render the right language
 * from the first byte: nothing is swapped after the page has painted.
 */
export const LANGS = ["en", "nl"] as const;
export type Lang = (typeof LANGS)[number];

/** English on a first visit, whatever the browser asks for. */
export const DEFAULT_LANG: Lang = "en";

export const LANG_COOKIE = "lang";
export const LANG_COOKIE_AGE = 60 * 60 * 24 * 365;

/** Set by proxy.ts when an address names its language (?lang=nl). */
export const LANG_PARAM = "lang";
export const LANG_HEADER = "x-site-lang";

export const isLang = (v: unknown): v is Lang => LANGS.includes(v as Lang);

/** The address of a route in a language: Dutch has its own, so that it can be
 *  shared and indexed. Reading and switching never need it. */
export const pathIn = (path: string, lang: Lang) =>
  lang === DEFAULT_LANG ? path : `${path}?${LANG_PARAM}=${lang}`;
