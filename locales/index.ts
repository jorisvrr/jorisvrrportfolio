/**
 * THE WORDS, per language.
 *
 * English sets the shape: Dutch is typed against it, so a missing or renamed
 * key fails the type check rather than showing up empty on the page. Names,
 * links, years, technologies and images are not here; they are the same in
 * every language and live in content/.
 */
import type { Lang } from "@/lib/i18n/config";
import en from "./en";
import nl from "./nl";

export type Dictionary = typeof en;
export const DICTIONARIES: Record<Lang, Dictionary> = { en, nl };
