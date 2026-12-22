"use client";

import { useT } from "@/lib/i18n/client";
import { LetterSwap } from "./LetterSwap";

/**
 * ABOUT — one scene.
 *
 * The word, the sentence it is there to say, the two paragraphs behind that
 * sentence and what he works with: all of it in a single screen, placed
 * rather than stacked. The word holds the left, the claim answers it from the
 * right, the detail sits under the claim as a quieter voice, and the
 * technologies run edge to edge along the floor of the composition.
 */
export function About() {
  const { about } = useT().home;
  return (
    <section className="screen about" id="about">
      <p className="m about__label" data-reveal>(01)</p>

      <h2 className="d about__word" data-reveal data-track>
        {about.heading.map((line, i) => (
          <span key={i} className="about__line"><LetterSwap text={line} /></span>
        ))}
      </h2>

      <div className="about__say">
        <p className="read read--lead about__lead" data-reveal style={{ ["--delay" as string]: "90ms" }}>
          <span className="prompt" aria-hidden="true">&gt;_</span>
          {about.lead}
        </p>
        <div className="about__body" data-track>
          {about.body.map((p, i) => (
            <p key={i} className="read" data-reveal style={{ ["--delay" as string]: `${180 + i * 90}ms` }}>{p}</p>
          ))}
        </div>
      </div>

      <ul className="stack" data-reveal aria-label={about.stackLabel}>
        {about.stack.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </section>
  );
}
