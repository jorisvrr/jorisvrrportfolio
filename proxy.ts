import { NextResponse, type NextRequest } from "next/server";
import { LANG_COOKIE, LANG_COOKIE_AGE, LANG_HEADER, LANG_PARAM, isLang } from "@/lib/i18n/config";

/**
 * /…?lang=nl — an address that names its language.
 *
 * Visitors never need this: their choice is a cookie. It exists for what has
 * no cookie, a shared link and a search engine, so the Dutch titles and
 * previews can actually be reached. It runs only for such an address.
 */
export function proxy(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get(LANG_PARAM);
  if (!isLang(lang)) return NextResponse.next();
  const headers = new Headers(request.headers);
  headers.set(LANG_HEADER, lang);
  const response = NextResponse.next({ request: { headers } });
  response.cookies.set(LANG_COOKIE, lang, { path: "/", maxAge: LANG_COOKIE_AGE, sameSite: "lax" });
  return response;
}

export const config = {
  matcher: [{ source: "/((?!_next/|work/.*\\.|.*\\.(?:webp|png|jpg|ico|xml|txt)$).*)", has: [{ type: "query", key: "lang" }] }],
};
