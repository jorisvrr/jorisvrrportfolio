"use client";

import type { Challenge } from "@/content/projects";
import { useT } from "@/lib/i18n/client";

/**
 * THE DEV LOG — what went wrong, and what it taught.
 *
 * Written as entries in a log rather than a success story: the approach that
 * failed keeps its own line, marked, because that is the part worth reading.
 * Every field but the problem is optional.
 */
export function ChallengeLog({ items }: { items: Challenge[] }) {
  const { log } = useT().work;
  return (
    <ol className="log" aria-label={log.label}>
      {items.map((c, i) => (
        <li key={i} className="log__entry" style={{ ["--i" as string]: i }}>
          <p className="log__stamp">{`// ${log.stamp} · ${String(i + 1).padStart(2, "0")}`}</p>
          <h3 className="log__title">{c.title}</h3>
          <dl className="log__rows">
            <div><dt>{log.problem}</dt><dd>{c.problem}</dd></div>
            {c.approach ? <div><dt>{log.approach}</dt><dd>{c.approach}</dd></div> : null}
            {c.wrong ? <div data-wrong><dt>{log.wrong}</dt><dd>{c.wrong}</dd></div> : null}
            {c.solution ? <div><dt>{log.solution}</dt><dd>{c.solution}</dd></div> : null}
            {c.learned ? <div data-learned><dt>{log.learned}</dt><dd>{c.learned}</dd></div> : null}
          </dl>
        </li>
      ))}
    </ol>
  );
}
