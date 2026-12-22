"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { FEATURED, numberOf, routeOf } from "@/content/registry";
import { useT } from "@/lib/i18n/client";
import { Cover } from "./Cover";
import { WorkLive } from "./WorkLive";

/** the preview takes less than half the screen, and all of a phone */
const SIZES = "(max-width: 900px) 100vw, 46vw";

/**
 * SELECTED WORK.
 *
 * The marker stays pinned at the centre of the screen; the work travels past
 * it, the first project up the left of the composition and the second up the
 * right.
 *
 * At rest a project is a photograph and nothing else. No name, no line, no
 * metadata: the image is what makes somebody curious, so it is allowed to do
 * that on its own. Entering the image is what names the project, says one
 * thing about it and offers the way in; leaving takes all three back.
 *
 * THE IMAGE IS THE INTERACTIVE SURFACE, and it is the only one. Nothing
 * around it, including the name it reveals, is part of the boundary. The
 * state is held here rather than in CSS :hover, so nested elements cannot
 * fight over it and nothing can be left switched on.
 */
export function Work() {
  const [at, setAt] = useState(0);
  const [on, setOn] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const { work } = useT().home;

  // which project the marker is counting
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const marks = [...el.querySelectorAll<HTMLElement>("[data-project]")];
    const io = new IntersectionObserver(
      () => {
        const mid = window.innerHeight / 2;
        let i = 0;
        marks.forEach((m, k) => {
          if (m.getBoundingClientRect().top <= mid) i = k;
        });
        setAt(i);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: "-35% 0px -35% 0px" },
    );
    marks.forEach((m) => io.observe(m));
    return () => io.disconnect();
  }, []);

  /* ---- the lens: eased after the pointer, never snapped to it ----------- */
  const lens = useRef<{ el: HTMLElement; x: number; y: number; tx: number; ty: number }[]>([]);
  const frame = useRef(0);
  const ease = () => {
    frame.current = 0;
    let moving = false;
    lens.current.forEach((l) => {
      if (!l) return;
      l.x += (l.tx - l.x) * 0.16;
      l.y += (l.ty - l.y) * 0.16;
      if (Math.abs(l.tx - l.x) > 0.3 || Math.abs(l.ty - l.y) > 0.3) moving = true;
      l.el.style.setProperty("--lx", `${l.x.toFixed(1)}px`);
      l.el.style.setProperty("--ly", `${l.y.toFixed(1)}px`);
    });
    if (moving) frame.current = requestAnimationFrame(ease);
  };

  const track = (e: React.PointerEvent<HTMLElement>, i: number) => {
    if (e.pointerType !== "mouse") return;
    const figure = e.currentTarget;
    const box = figure.querySelector<HTMLElement>(".work__lens");
    if (!box) return;
    const r = figure.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const cur = lens.current[i] ?? { el: box, x, y, tx: x, ty: y };
    cur.el = box;
    cur.tx = x;
    cur.ty = y;
    lens.current[i] = cur;
    box.style.setProperty("--fw", `${Math.round(r.width)}px`);
    if (!frame.current) frame.current = requestAnimationFrame(ease);
  };

  const enter = (e: React.PointerEvent<HTMLElement>, i: number) => {
    if (e.pointerType !== "mouse") return;
    // the lens starts where the pointer came in, so it does not fly across
    const box = e.currentTarget.querySelector<HTMLElement>(".work__lens");
    const r = e.currentTarget.getBoundingClientRect();
    if (box) {
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      lens.current[i] = { el: box, x, y, tx: x, ty: y };
      box.style.setProperty("--lx", `${x}px`);
      box.style.setProperty("--ly", `${y}px`);
      box.style.setProperty("--fw", `${Math.round(r.width)}px`);
    }
    setOn(i);
  };

  useEffect(() => () => { if (frame.current) cancelAnimationFrame(frame.current); }, []);

  return (
    <section className="work" id="work" ref={root} aria-labelledby="work-title">
      <h2 className="sr-only" id="work-title">{work.marker}</h2>
      <div className="work__marker" aria-hidden="true">
        <span className="m">{work.marker}</span>
        <span className="m work__count">
          {FEATURED.map((p, i) => (
            <Fragment key={p.slug}>
              {i > 0 ? <span className="work__slash">/</span> : null}
              <span data-at={at === i || undefined}>{numberOf(p.slug)}</span>
            </Fragment>
          ))}
        </span>
      </div>

      {FEATURED.map((p, i) => {
        const text = work.items[p.slug];
        return (
          <article
            key={p.slug}
            className="work__project"
            data-project={i}
            data-side={i % 2 === 0 ? "left" : "right"}
            data-on={on === i || undefined}
          >
            <div className="work__zone">
              {/* the name, above the image, and only once the image is held */}
              <h3 className="work__label">
                <span className="d">{p.title}</span>
              </h3>

              <a
                className="work__view"
                href={routeOf(p)}
                aria-label={`${p.title}, ${text.category}. ${text.action}`}
                onPointerEnter={(e) => enter(e, i)}
                onPointerMove={(e) => track(e, i)}
                onPointerLeave={() => setOn(null)}
                onFocus={() => setOn(i)}
                onBlur={() => setOn(null)}
                data-track
              >
                <figure className="work__figure">
                  <Cover cover={p.cover} alt={text.alt} sizes={SIZES} />
                  {/* the real site, over the still, where it is worth running */}
                  {p.live ? <WorkLive src={p.live} title={p.title} /> : null}

                  {/* the lens: the same preview, inverted, clipped to a box */}
                  <span className="work__lens" aria-hidden="true">
                    <span className="work__lens-in">
                      <Cover cover={p.cover} alt="" sizes={SIZES} />
                    </span>
                    <span className="work__lens-label">{work.lens}</span>
                  </span>
                </figure>
              </a>
            </div>

            {/* what it is and the one line about it, across the side the
                image is not */}
            <div className="work__summary">
              <p className="m work__kind">{text.category}</p>
              <p className="read">{text.summary}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
