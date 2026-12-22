"use client";

import { useMemo, type ReactNode } from "react";
import { projectIn, type SectionId } from "@/content/projects";
import { COLUMN, imageProps } from "@/content/work";
import { useT } from "@/lib/i18n/client";
import { CaseHero } from "./CaseHero";
import { CaseShell, type Section } from "./CaseShell";
import { ArchitectureDiagram, DataDiagram } from "./Diagrams";
import { Decisions } from "./Decisions";
import { CodeBlock } from "./CodeBlock";
import { ChallengeLog } from "./ChallengeLog";
import { ProjectResult } from "./Result";
import { Shots } from "./Shots";

/**
 * A CASE STUDY — one project, read as engineering.
 *
 * Nothing here is a template with holes in it. Every section is built from
 * what the content actually holds for this project: a section with no
 * data is not rendered, its heading does not exist, and the index down the
 * side is generated from the sections that survived — so two case studies can
 * be completely different shapes without either looking unfinished.
 *
 * The visitor can arrive two ways, and the difference is only in time:
 *   "carried"  from the Work environment, whose surface became the hero
 *   "direct"   from a URL, so the hero arrives by itself, shortened
 */
export function CaseStudy({ slug, arrival = "direct" }: { slug: string; arrival?: "carried" | "direct" }) {
  const dictionary = useT();
  const t = dictionary.work;
  // Only a route that has a page renders this (app/work/[slug]).
  const p = useMemo(() => projectIn(dictionary, slug)!, [dictionary, slug]);

  // ---- the sections this project actually has ------------------------------
  const sections = useMemo(() => {
    const out: Section[] = [];
    const add = (id: SectionId, node: ReactNode) =>
      out.push({ id, label: p.labels?.[id] ?? t.sections[id], node });

    if (p.context?.length) {
      add("context", (
        <div className="case-prose">
          {p.context.map((line, i) => <p key={i}>{line}</p>)}
        </div>
      ));
    }
    if (p.problems?.length) {
      add("problem", (
        <ol className="case-problems">
          {p.problems.map((q, i) => {
            // A problem may carry its own evidence; most do not, and none is
            // invented to fill the space.
            const shot = imageProps(q.media?.src, COLUMN);
            return (
              <li key={i}>
                <span className="case-problems__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{q.title}</h3>
                <p>{q.body}</p>
                {shot ? (
                  <figure className="case-problems__shot">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img {...shot} alt={q.media?.alt ?? ""} loading="lazy" decoding="async" />
                    <figcaption>{q.media?.alt}</figcaption>
                  </figure>
                ) : null}
              </li>
            );
          })}
        </ol>
      ));
    }
    if (p.requirements?.functional?.length || p.requirements?.nonFunctional?.length) {
      add("requirements", (
        <div className="case-reqs">
          {p.requirements.functional?.length ? (
            <div>
              <p className="case-reqs__label">{`// ${t.requirements.functional}`}</p>
              <ul>{p.requirements.functional.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          ) : null}
          {p.requirements.nonFunctional?.length ? (
            <div>
              <p className="case-reqs__label">{`// ${t.requirements.constraints}`}</p>
              <ul>{p.requirements.nonFunctional.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          ) : null}
        </div>
      ));
    }
    if (p.product) {
      add("product", (
        <div className="case-stack">
          {p.product.body?.length ? (
            <div className="case-prose">{p.product.body.map((line, i) => <p key={i}>{line}</p>)}</div>
          ) : null}
          {p.product.media?.map((m) => {
            const src = imageProps(m.src, COLUMN);
            if (!src) return null;
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={m.src} className="case-shot" {...src} alt={m.alt} loading="lazy" decoding="async" />
            );
          })}
          {p.product.sequences?.map((q) => <Shots key={q.id} sequence={q} />)}
        </div>
      ));
    }
    if (p.architecture) add("architecture", <ArchitectureDiagram model={p.architecture} />);
    if (p.database) add("data", <DataDiagram model={p.database} />);
    if (p.engineeringDecisions?.length) {
      add("decisions", (
        <div className="case-stack">
          {p.decisionsIntro?.length ? (
            <div className="case-prose">{p.decisionsIntro.map((line, i) => <p key={i}>{line}</p>)}</div>
          ) : null}
          <Decisions items={p.engineeringDecisions} />
        </div>
      ));
    }
    if (p.codeExamples?.length) {
      add("code", (
        <div className="case-code">
          {p.codeExamples.map((ex) => <CodeBlock key={ex.filename + ex.code.length} example={ex} />)}
        </div>
      ));
    }
    if (p.challenges?.length) add("challenges", <ChallengeLog items={p.challenges} />);
    if (p.result) add("result", <ProjectResult result={p.result} liveUrl={p.liveUrl} />);
    return out;
  }, [p, t]);

  return (
    <CaseShell
      slug={slug}
      arrival={arrival}
      sections={sections}
      hero={<CaseHero project={p} arrival={arrival} />}
      /* Development material says what it is, on the page, every time. It
         cannot reach production, but in development it must never read as
         finished work. */
      notice={p.devOnly ? (
        <p className="case-dev" role="status">
          <span>{"// DEV PLACEHOLDER"}</span>
          Development case study, built from this repository to exercise the sections. Not published.
        </p>
      ) : null}
    />
  );
}
