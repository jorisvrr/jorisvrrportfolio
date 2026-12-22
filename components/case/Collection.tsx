"use client";

import { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { COLLECTION, type Website } from "@/content/collection";
import { COLUMN, imageProps } from "@/content/work";
import { useLanguage } from "@/lib/i18n/client";
import { CaseHero } from "./CaseHero";
import { CaseShell } from "./CaseShell";
import { Gallery } from "./Gallery";

/**
 * THE WEB COLLECTION — a growing archive.
 *
 * Every website is one numbered section, in the frame a case study uses:
 * the site at full width first, then what it is beside how it looks on a
 * phone, then more of it. All of it follows from content/collection.ts.
 */
export function Collection({ slug }: { slug: string }) {
  const { t, lang } = useLanguage();
  const c = t.work.collection;

  const sections = useMemo(
    () => COLLECTION.map((w) => ({ id: w.id, label: w.name, node: <Site site={w} /> })),
    [],
  );

  return (
    <CaseShell
      slug={slug}
      arrival="direct"
      sections={sections}
      hero={
        <CaseHero
          arrival="direct"
          project={{
            slug,
            title: "Web Collection",
            subtitle: c.subtitle,
            type: t.home.work.items[slug].category,
            role: [c.role],
            year: years(COLLECTION, lang === "nl" ? "heden" : "Present"),
          }}
        />
      }
    />
  );
}

/** "2026", or the first year up to now once there is more than one. */
const years = (items: Website[], now: string) => {
  const all = [...new Set(items.map((w) => w.year).filter(Boolean))].sort() as string[];
  return all.length > 1 ? `${all[0]}–${now}` : all[0];
};

function Site({ site: w }: { site: Website }) {
  const { t, lang } = useLanguage();
  const c = t.work.collection;
  const text = w[lang];
  const lead = imageProps(w.lead.src, COLUMN);
  const phone = imageProps(w.phone?.src, "(max-width: 900px) 62vw, 300px");
  const facts = [
    [c.industry, text.industry],
    [c.contribution, text.contribution ?? c.role],
    [c.year, w.year],
    [c.technologies, w.technologies?.join(", ")],
  ].filter(([, v]) => v);

  return (
    <div className="site">
      {lead ? (
        <figure className="shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...lead} alt={w.lead[lang].alt} loading="lazy" decoding="async" />
          <figcaption>{w.lead[lang].caption}</figcaption>
        </figure>
      ) : null}

      <div className="site__about" data-phone={phone ? "" : undefined}>
        <div className="site__text">
          <div className="case-prose">
            {text.description.map((line, i) => <p key={i}>{line}</p>)}
          </div>
          <dl className="site__facts">
            {facts.map(([label, value], i) => (
              <div key={i}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          {w.url ? (
            <p className="case-hero__links">
              <a href={w.url} target="_blank" rel="noreferrer noopener" data-cursor="view">
                {`${c.visit} ${w.url.replace(/^https?:\/\/(www\.)?/, "")}`}
                <ArrowUpRight size={11} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </p>
          ) : null}
        </div>
        {phone && w.phone ? (
          <figure className="shot site__phone">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...phone} alt={w.phone[lang].alt} loading="lazy" decoding="async" />
            <figcaption>{w.phone[lang].caption}</figcaption>
          </figure>
        ) : null}
      </div>

      {w.gallery?.length ? <Gallery name={w.name} shots={w.gallery} /> : null}
    </div>
  );
}
