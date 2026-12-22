"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LangSwitch } from "@/components/site/LangSwitch";
import { useT } from "@/lib/i18n/client";
import { useReducedMotion } from "@/lib/motion";
import { NextProject } from "./NextProject";
import "./case.css";

export type Section = { id: string; label: string; node: ReactNode };

/**
 * THE FRAME OF A PROJECT PAGE — the scroll it owns, the index down the side,
 * the sections that resolve as they are reached, and the way on. A case study
 * and the web collection fill it differently and behave the same.
 */
export function CaseShell({
  slug,
  hero,
  sections,
  arrival,
  notice,
}: {
  slug: string;
  hero: ReactNode;
  sections: Section[];
  arrival: "carried" | "direct";
  notice?: ReactNode;
}) {
  const t = useT().work;
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  // the list of sections, not their words: a change of language is not a
  // reason to start observing again
  const ids = sections.map((s) => s.id).join(" ");

  // ---- which section is being read ----------------------------------------
  const [here, setHere] = useState(sections[0]?.id ?? "");
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const marks = [...el.querySelectorAll<HTMLElement>("[data-section]")];
    if (!marks.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.setAttribute("data-in", "");
        });
        // the topmost section still on screen is the one being read
        const seen = marks.filter((m) => {
          const r = m.getBoundingClientRect();
          return r.top < window.innerHeight * 0.45 && r.bottom > 0;
        });
        const last = seen[seen.length - 1];
        if (last) setHere(last.dataset.section ?? "");
      },
      { rootMargin: "-10% 0px -35% 0px", threshold: [0, 0.01, 0.2] },
    );
    marks.forEach((m) => io.observe(m));
    return () => io.disconnect();
  }, [ids]);

  // Reduced motion: everything is simply there.
  useEffect(() => {
    if (!reduced) return;
    root.current?.querySelectorAll("[data-section]").forEach((m) => m.setAttribute("data-in", ""));
  }, [reduced]);

  /**
   * Jumping to a section.
   *
   * The sections below the fold are not laid out until they are reached
   * (content-visibility), which means their offsets are estimates — and an
   * anchor would land in the wrong place. One deliberate jump is worth one
   * real layout pass: everything is laid out for the length of the scroll,
   * and `contain-intrinsic-size: auto` keeps the measured sizes afterwards,
   * so every later jump is already exact.
   */
  const jump = (id: string) => (e: React.MouseEvent) => {
    const scroller = root.current;
    const target = document.getElementById(id);
    if (!scroller || !target) return;
    e.preventDefault();
    scroller.setAttribute("data-jump", "");
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => scroller.removeAttribute("data-jump"), reduced ? 60 : 900);
    try { window.history.replaceState(null, "", `#${id}`); } catch {}
  };

  return (
    <article ref={root} className="case" data-arrival={arrival} data-reduced={reduced || undefined}>
      {notice}
      <LangSwitch className="case-lang" />
      {hero}

      {sections.length > 1 ? (
        <nav className="case-nav" aria-label={t.sectionsLabel}>
          <ol>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} data-current={s.id === here || undefined} onClick={jump(s.id)}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}

      <div className="case-body">
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className="case-section" data-section={s.id}>
            <header className="case-section__head">
              <span className="case-section__n">{String(i + 1).padStart(2, "0")}</span>
              <h2>{s.label}</h2>
              <span className="case-section__rule" aria-hidden="true" />
            </header>
            {s.node}
          </section>
        ))}
      </div>

      <NextProject after={slug} />
    </article>
  );
}
