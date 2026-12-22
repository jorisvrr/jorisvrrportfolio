"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { entryOf, numberOf } from "@/content/registry";
import { COLUMN, imageProps } from "@/content/work";
import { useT } from "@/lib/i18n/client";
import { useReducedMotion } from "@/lib/motion";

/**
 * THE HERO — what the Work surface becomes.
 *
 * Arriving from the environment, the media is already on screen and in place:
 * this rectangle is where it lands, so the hero must not re-animate it, only
 * take it over. Arriving from a URL there is nothing to take over, so the
 * same rectangle resolves by itself, shortened.
 */
export function CaseHero({
  project: p,
  arrival,
  onBack,
}: {
  project: Project;
  arrival: "carried" | "direct";
  onBack?: () => void;
}) {
  const reduced = useReducedMotion();
  const fig = useRef<HTMLElement>(null);
  const t = useT().work;
  const media = p.heroMedia;
  const src = imageProps(media?.src, COLUMN);
  const number = numberOf(p.slug);

  /**
   * Carried arrival: the Work surface has just grown to fill the screen, and
   * this figure is standing in the same pixels. Measure where the figure
   * belongs, start it from the full screen, and let it settle into the page —
   * the image never moves at the moment of handover, only afterwards.
   */
  useLayoutEffect(() => {
    if (arrival !== "carried" || reduced) return;
    const el = fig.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const s = Math.max(window.innerWidth / r.width, window.innerHeight / r.height);
    const dx = window.innerWidth / 2 - (r.left + r.width / 2);
    const dy = window.innerHeight / 2 - (r.top + r.height / 2);
    const anim = el.animate(
      [{ transform: `translate(${dx}px, ${dy}px) scale(${s})` }, { transform: "none" }],
      { duration: 780, easing: "cubic-bezier(0.45, 0, 0.2, 1)", fill: "both" },
    );
    const done = () => anim.cancel();
    anim.finished.then(done, () => {});
    return () => anim.cancel();
  }, [arrival, reduced]);

  return (
    <header className="case-hero" data-arrival={arrival}>
      <div className="case-hero__bar">
        {/* There is no environment behind this any more: leaving a case study
            goes back to the work on the home page. */}
        <Link className="case-back" href="/#work" onClick={onBack}>
          <ArrowLeft size={12} strokeWidth={1.6} aria-hidden="true" />
          {t.back}
        </Link>
        <p className="case-hero__system">
          {t.system[entryOf(p.slug)?.kind ?? "case"]}
          {number ? <> <span aria-hidden="true">·</span> {number}</> : null}
        </p>
      </div>

      <div className="case-hero__identity">
        <h1 className="case-hero__title">{p.title}</h1>
        {p.subtitle ? <p className="case-hero__sub">{p.subtitle}</p> : null}
        <dl className="case-hero__meta">
          <div><dt>{t.meta.type}</dt><dd>{p.type}</dd></div>
          {p.role?.length ? <div><dt>{t.meta.role}</dt><dd>{p.role.join(" / ")}</dd></div> : null}
          {p.year ? <div><dt>{t.meta.year}</dt><dd>{p.year}</dd></div> : null}
        </dl>
        {p.technologies?.length ? (
          <ul className="case-hero__stack" aria-label={t.meta.stack}>
            {p.technologies.map((t) => <li key={t}>{t}</li>)}
          </ul>
        ) : null}
        {p.liveUrl || p.githubUrl ? (
          <p className="case-hero__links">
            {p.liveUrl ? (
              <a href={p.liveUrl} target="_blank" rel="noreferrer noopener" data-cursor="view">
                {p.live ?? t.live}<ArrowUpRight size={11} strokeWidth={1.6} aria-hidden="true" />
              </a>
            ) : null}
            {p.githubUrl ? (
              <a href={p.githubUrl} target="_blank" rel="noreferrer noopener" data-cursor="view">
                {t.source}<ArrowUpRight size={11} strokeWidth={1.6} aria-hidden="true" />
              </a>
            ) : null}
          </p>
        ) : null}
      </div>

      {/* The surface. Nothing invented in its place: a project without media
          simply has none here either. */}
      {src ? (
        <figure ref={fig} className="case-hero__media" style={{ aspectRatio: `${src.width} / ${src.height}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...src}
            alt={media?.alt ?? ""}
            decoding="async"
            draggable={false}
          />
          {media?.isPlaceholder ? <figcaption>{`// ${t.placeholder}`}</figcaption> : null}
        </figure>
      ) : null}
    </header>
  );
}
