"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Website } from "@/content/collection";
import { imageProps } from "@/content/work";
import { useLanguage } from "@/lib/i18n/client";

/**
 * MORE OF A WEBSITE — a strip that is scrolled, not a viewer that takes over.
 *
 * Every image has the same height and keeps its own width, so a desktop view
 * and a phone stand next to each other at the scale they have in life. It is
 * the browser's own scrolling: a swipe, a trackpad, the arrow keys while it
 * has focus, or the two buttons.
 */
export function Gallery({ name, shots }: { name: string; shots: NonNullable<Website["gallery"]> }) {
  const { t, lang } = useLanguage();
  const c = t.work.collection;
  const strip = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const items = shots.filter((s) => imageProps(s.src, ""));

  /** The first image whose left edge is in view; the last, at the end. */
  const read = () => {
    const el = strip.current;
    if (!el) return;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) return setAt(items.length - 1);
    const left = el.getBoundingClientRect().left;
    const i = [...el.children].findIndex((x) => x.getBoundingClientRect().left >= left - 24);
    if (i >= 0) setAt(i);
  };
  const go = (i: number) => {
    const el = strip.current;
    const to = el?.children[i];
    if (!el || !to) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: to.getBoundingClientRect().left - el.getBoundingClientRect().left,
      behavior: still ? "auto" : "smooth",
    });
  };
  const label = `${c.gallery} ${name}`;

  return (
    <div className="gallery" role="group" aria-label={label}>
      <ul ref={strip} className="gallery__strip" tabIndex={0} aria-label={label} onScroll={read}>
        {items.map((s) => {
          const img = imageProps(s.src, "(max-width: 900px) 90vw, 800px")!;
          return (
          <li key={s.src}>
            <figure className="shot" style={{ "--r": img.width / img.height } as CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...img} alt={s[lang].alt} loading="lazy" decoding="async" />
              <figcaption>{s[lang].caption}</figcaption>
            </figure>
          </li>
          );
        })}
      </ul>
      {items.length > 1 ? (
        <div className="gallery__bar">
          <span className="gallery__n" aria-live="polite">{`${at + 1} / ${items.length}`}</span>
          {/* aria-disabled, so the button a keyboard is on does not vanish
              from under it at either end */}
          <button type="button" aria-label={c.previous} aria-disabled={at === 0} onClick={() => go(Math.max(0, at - 1))}>
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button type="button" aria-label={c.next} aria-disabled={at === items.length - 1} onClick={() => go(Math.min(items.length - 1, at + 1))}>
            <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
