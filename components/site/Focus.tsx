"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/locales";
import { useT } from "@/lib/i18n/client";
import { Proximity } from "./Proximity";

/**
 * SKILLS & INTERESTS — a typographic landscape, not a list.
 *
 * The four areas are placed across the width of the screen rather than down
 * it: different lanes, different sizes, composed tightly enough to read as
 * one system. The one under the pointer comes forward, the rest recede, and
 * what it means appears attached to that word — nowhere else, and never
 * until it is asked for. Absolutely positioned, so nothing reflows.
 *
 * Hover, focus and click all make a word active, so a pointer, a keyboard
 * and a thumb all get the same thing.
 *
 * A THUMB IS NOT A POINTER, though, and the difference matters twice. Hover
 * is guarded to a real mouse, and focus to :focus-visible, because a tap
 * fires pointerenter AND focus AND click, and either of the first two would
 * open the word for the click to toggle shut again in the same gesture. And what a word means
 * cannot float over the landscape on a screen this size, so on a touch
 * device it is given its own place underneath instead; the panel below is
 * that place, and CSS decides which of the two is in use.
 */
export function Focus() {
  const { focus } = useT().home;
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const live = focus.items.find((i) => i.id === open);

  // The mark that trails the pointer — two properties, one frame. It trails
  // the pointer only WITHIN the live word: past its edges it is held at the
  // nearest point of that word, so it always reads as the word's own mark
  // rather than a second cursor loose in the composition.
  const frame = useRef(0);
  const pos = useRef<{ x: number; y: number } | null>(null);
  const place = () => {
    frame.current = 0;
    const el = root.current;
    if (!el) return;
    const word = el.querySelector<HTMLElement>(".focus__word[data-open] .focus__w");
    if (!word) return;
    const f = el.getBoundingClientRect();
    const w = word.getBoundingClientRect();
    const box = { l: w.left - f.left, r: w.right - f.left, t: w.top - f.top, b: w.bottom - f.top };
    // no pointer yet (a keyboard opened it): the start of the word
    const p = pos.current ?? { x: box.l, y: (box.t + box.b) / 2 };
    const x = Math.min(Math.max(p.x, box.l - 8), box.r + 8);
    const y = Math.min(Math.max(p.y, box.t), box.b);
    el.style.setProperty("--mx", `${x.toFixed(1)}px`);
    el.style.setProperty("--my", `${y.toFixed(1)}px`);
  };
  const track = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    pos.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (!frame.current) frame.current = requestAnimationFrame(place);
  };
  // a word that opens without the pointer moving — a key, or the pointer
  // arriving from another word — takes the mark with it
  useEffect(() => {
    if (open && !frame.current) frame.current = requestAnimationFrame(place);
  }, [open]);
  useEffect(() => () => { if (frame.current) cancelAnimationFrame(frame.current); }, []);

  return (
    <section className="focus" id="focus">
      <div className="focus__label" data-reveal>
        <span className="m">(02)</span>
        <h2 className="m">{focus.heading}</h2>
      </div>

      <div
        ref={root}
        className="focus__field"
        data-track
        data-live={open || undefined}
        onPointerMove={track}
        onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
      >
        <span className="focus__mark" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="23" stroke="currentColor" />
            <path d="M24 8v32M8 24h32" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
            <circle cx="24" cy="24" r="3.5" fill="currentColor" />
          </svg>
        </span>

        {focus.items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className="focus__word"
            data-area={item.id}
            data-open={open === item.id || undefined}
            data-reveal
            data-cursor="text"
            style={{ ["--i" as string]: i, ["--delay" as string]: `${i * 70}ms` }}
            aria-expanded={open === item.id}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.id)}
            // Keyboard focus opens a word; a TAP must not. Tapping focuses
            // the button first and clicks it second, so an unguarded focus
            // handler sets the word open and the click immediately toggles
            // it shut again — the first tap looked like it did nothing.
            // :focus-visible is the one thing that tells the two apart.
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setOpen(item.id); }}
            // changing the language is not leaving the word
            onBlur={(e) => { if (!e.relatedTarget?.closest(".lang")) setOpen(null); }}
            onClick={() => setOpen(open === item.id ? null : item.id)}
          >
            {/* the one hint on the site, carried by the first word so it
                stays on it wherever the composition places it */}
            {i === 0 ? <span className="focus__hint m" aria-hidden="true">↓ {focus.hint}</span> : null}
            <Proximity text={item.title} className="focus__w d" />
            {/* attached to its own word, and shown only while it is the live
                one — there is no permanent place for descriptions here */}
            <span className="focus__said">
              <span className="read focus__line">{item.line}</span>
              <Keys item={item} />
            </span>
          </button>
        ))}
      </div>

      {/* Where a word's meaning goes when there is no pointer to hold it
          with. It is below the landscape, never over it, and it is the same
          state driving it, so a tap moves it rather than stacking. */}
      <div className="focus__panel" data-open={live ? "" : undefined} aria-live="polite">
        {live ? (
          <>
            <p className="read focus__line">{live.line}</p>
            <Keys item={live} />
          </>
        ) : null}
      </div>
    </section>
  );
}

type Item = Dictionary["home"]["focus"]["items"][number];

/**
 * What an area holds, in rows that never blur together: what I use or come
 * from, what I am learning, and what I am only exploring, each labelled as
 * such. Spans throughout, because the hover version lives inside a button.
 */
function Keys({ item }: { item: Item }) {
  return (
    <>
      {item.rows.map((row, i) => (
        <span key={i} className="focus__keys">
          <span className="m focus__tag">{row.label}</span>
          {row.tags.map((k) => <span key={k} className="m">{k}</span>)}
        </span>
      ))}
    </>
  );
}
