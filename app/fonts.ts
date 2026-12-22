import localFont from "next/font/local";

/**
 * Every face is a file in this repository. A build that asks Google Fonts for
 * them depends on the answer it happens to get, and one unusual answer is
 * enough to stop a deployment. These are Google's own latin files (both SIL
 * Open Font License), for the same characters.
 */

/**
 * ARCHIVO — the voice of the site.
 *
 * One variable family doing two jobs, because it carries a width axis: set
 * narrow and heavy it is the enormous display type the page is built on, and
 * at normal width and a light weight it is the body copy underneath it. A
 * width axis is what makes type this large readable — a wide grotesque at
 * 190px fits two words on a screen and reads as loud rather than as
 * editorial.
 */
export const sans = localFont({
  src: [{ path: "./fonts/Archivo-latin.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-archivo",
  display: "swap",
  declarations: [
    { prop: "font-stretch", value: "62% 125%" },
    // the characters Google serves this file for
    { prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" },
  ],
});

/**
 * 1955 — Alan Smithee Studio. Kept for one thing only: the wordmark. It is
 * the identity face from the previous site, and a name is the right place for
 * a face with character. Nothing else loads it.
 */
export const display = localFont({
  variable: "--font-1955",
  display: "swap",
  preload: false,
  src: [{ path: "./fonts/1955-Medium.woff2", weight: "500", style: "normal" }],
});

/** Geist Mono — metadata, numbering, status, anything the system says. */
export const mono = localFont({
  src: [{ path: "./fonts/GeistMono-latin.woff2", weight: "400 500", style: "normal" }],
  variable: "--font-geist-mono",
  display: "swap",
  declarations: [
    // the characters Google serves this file for
    { prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" },
  ],
});
