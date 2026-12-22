"use client";

import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { COLUMN, imageProps } from "@/content/work";

/**
 * THE RESULT — what it does now, and what was measured.
 *
 * A metric may not exist without the thing that measured it: every number
 * carries its source, and a project with nothing measured shows no numbers
 * rather than rounded ones.
 */
export function ProjectResult({ result, liveUrl }: { result: NonNullable<Project["result"]>; liveUrl?: string }) {
  return (
    <div className="result">
      {result.body?.length ? (
        <div className="case-prose">
          {result.body.map((line, i) => <p key={i}>{line}</p>)}
        </div>
      ) : null}

      {result.link && liveUrl ? (
        <p className="case-hero__links">
          <a href={liveUrl} target="_blank" rel="noreferrer noopener" data-cursor="view">
            {result.link}<ArrowUpRight size={11} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </p>
      ) : null}

      {result.metrics?.length ? (
        <dl className="result__metrics">
          {result.metrics.map((m, i) => (
            <div key={m.label} style={{ ["--i" as string]: i }}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
              <p className="result__source">{`// ${m.source}`}</p>
            </div>
          ))}
        </dl>
      ) : null}

      {result.media?.length ? (
        <div className="result__shots">
          {result.media.map((m) => {
            const src = imageProps(m.src, COLUMN);
            if (!src) return null;
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={m.src} {...src} alt={m.alt} loading="lazy" decoding="async" />
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
