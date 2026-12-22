import { cookies, headers } from "next/headers";
import { DICTIONARIES } from "@/locales";
import { DEFAULT_LANG, LANG_COOKIE, LANG_HEADER, isLang, type Lang } from "./config";

/** The language this request is rendered in: the address, then the cookie. */
export async function getLang(): Promise<Lang> {
  const named = (await headers()).get(LANG_HEADER);
  if (isLang(named)) return named;
  const saved = (await cookies()).get(LANG_COOKIE)?.value;
  return isLang(saved) ? saved : DEFAULT_LANG;
}

export async function getDictionary() {
  const lang = await getLang();
  return { lang, t: DICTIONARIES[lang] };
}
