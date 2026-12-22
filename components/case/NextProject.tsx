"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { nextAfter, numberOf, routeOf } from "@/content/registry";
import { useT } from "@/lib/i18n/client";
import { Cover } from "@/components/site/Cover";

/**
 * MORE WORK — the end of a project is a way into another one.
 *
 * Not a footer button: it takes the screen, the next project's surface stands
 * in the same 3D space the environment used, and approaching it brings it
 * closer. Which project that is comes from content/registry.ts, so it is
 * always one that is published, and never the page it stands on.
 */
export function NextProject({ after }: { after: string }) {
  const ref = useRef<HTMLElement>(null);
  const t = useT();
  const p = nextAfter(after);
  if (!p) return null;

  // The surface leans towards the pointer — written to two variables so
  // nothing re-renders.
  const track = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5).toFixed(3)));
    el.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5).toFixed(3)));
  };
  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  return (
    <section ref={ref} className="next" data-ready>
      <Link className="next__link" href={routeOf(p)} data-cursor="view" onPointerMove={track} onPointerLeave={reset}>
        <span className="next__system">{t.work.more}</span>
        <span className="next__identity">
          <span className="next__n">{numberOf(p.slug)}</span>
          <span className="next__title">{p.title}</span>
        </span>
        <span className="next__type">{t.home.work.items[p.slug]?.category}</span>
        <span className="next__go">
          {t.work.open[p.kind]}
          <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <span className="next__media" aria-hidden="true">
          <Cover cover={p.cover} alt="" sizes="(max-width: 900px) 100vw, min(42vw, 420px)" />
        </span>
      </Link>
    </section>
  );
}
