"use client";

import type { Media, Sequence } from "@/content/projects";
import { COLUMN, imageProps } from "@/content/work";

/**
 * A SEQUENCE — a few screens that belong to one moment, and what each of them
 * lets somebody do.
 *
 * A screen that is named in the content but has no image yet shows its place
 * in development, with the file it is waiting for, and nothing at all in
 * production: the page is never published with a hole or a stand-in in it.
 */
const DEV = process.env.NODE_ENV !== "production";

export function Shots({ sequence: s }: { sequence: Sequence }) {
  const shots = s.shots.filter((m) => DEV || imageProps(m.src, ""));
  return (
    <div className="seq" id={s.id}>
      <div className="seq__text">
        <h3>{s.title}</h3>
        <p>{s.body}</p>
      </div>
      {shots.length ? (
        <div className="seq__shots" data-layout={s.layout} data-count={shots.length}>
          {shots.map((m) => <Shot key={m.src} media={m} layout={s.layout} />)}
        </div>
      ) : null}
    </div>
  );
}

function Shot({ media: m, layout }: { media: Media; layout: Sequence["layout"] }) {
  const src = imageProps(m.src, layout === "phones" ? "(max-width: 900px) 62vw, 300px" : COLUMN);
  return (
    <figure className="shot">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img {...src} alt={m.alt} loading="lazy" decoding="async" />
      ) : (
        <div className="shot__pending" role="img" aria-label={m.alt}>{`media/work/${m.src}`}</div>
      )}
      {m.caption ? <figcaption>{m.caption}</figcaption> : null}
    </figure>
  );
}
