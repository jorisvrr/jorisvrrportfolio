"use client";

import type { ReactNode } from "react";
import { Crosshair } from "./Crosshair";
import { Nav } from "./Nav";

/** One screen that says one thing: a page that is not there, or broke. */
export function Message({ label, heading, body, children }: { label: string; heading: string[]; body: string; children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="screen message">
        <p className="m">{label}</p>
        <h1 className="d message__h">
          {heading.map((l, i) => <span key={i}>{l}</span>)}
        </h1>
        <div className="message__say">
          <p className="read">{body}</p>
          <p>{children}</p>
        </div>
      </main>
      <Crosshair />
    </>
  );
}
