"use client";

import { Nav } from "@/components/site/Nav";
import { Scroll } from "@/components/site/Scroll";
import { Crosshair } from "@/components/site/Crosshair";
import { Weight } from "@/components/site/Weight";
import { Footer } from "@/components/site/Footer";
import { CHANNELS } from "@/content/contact";
import { useT } from "@/lib/i18n/client";
import { ContactForm } from "./ContactForm";
import { Fields } from "./Fields";
import { ScrollCue } from "./ScrollCue";
import "./contact.css";

/**
 * /contact — the same site, one room further in.
 *
 * Three compositions and then the close. The first two are on paper; the
 * third, where the message is actually written, is inside `.descent` and so
 * is carried into the dark by exactly the machinery the index uses, through
 * the same empty stretch. It is not a second website with a dark form on it:
 * it is this one, later.
 */
export function ContactPage() {
  const t = useT();
  const c = t.contact;
  return (
    <>
      <Nav />
      <main className="reach">
        {/* 01 — the question, and why anyone would ask it */}
        <section className="screen reach__open">
          <p className="m reach__label">(04)</p>
          <h1 className="d reach__h">
            {c.heading.map((l, i) => (
              <span key={i} className="mask" data-reveal>
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <p className="read read--lead reach__lead" data-reveal style={{ ["--delay" as string]: "180ms" }}>
            {c.lead}
          </p>
        </section>

        {/* 02 — what to write about, and what happens to it. One scene: the
            two halves of the same answer. */}
        <section className="screen reach__work">
          <h2 className="m reach__label" data-reveal>{c.fields.label}</h2>
          <Fields />

          <div className="reach__expect" data-reveal>
            <h2 className="m reach__label">{c.expect.label}</h2>
            <ol className="reach__steps">
              {c.expect.steps.map((s, i) => (
                <li key={i} style={{ ["--delay" as string]: `${i * 110}ms` }}>
                  <span className="m reach__step-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="reach__step-t">{s}</span>
                </li>
              ))}
            </ol>
            <p className="read reach__note">{c.expect.note}</p>
          </div>
        </section>

        <div className="descent">
          {/* the page turns here, exactly as it does on the index */}
          <div className="fall" data-fall aria-hidden="true" />

          {/* 03 — the message, and every other way to reach me, in one frame */}
          <section className="screen reach__say" id="write">
            <div className="reach__body">
              <div className="reach__direct" data-reveal>
                <h2 className="m reach__label">{c.direct}</h2>
                <ul className="reach__channels">
                  {CHANNELS.map((ch) => (
                    <li key={ch.id}>
                      <a
                        href={ch.href}
                        data-cursor="link"
                        {...(ch.href.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer noopener" }
                          : {})}
                      >
                        <span className="m">{t.home.channels[ch.id]}</span>
                        <span className="reach__channel-v">{ch.value}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="m reach__from">{c.location}</p>
              </div>

              <div className="reach__sheet" data-reveal style={{ ["--delay" as string]: "90ms" }}>
                <h2 className="m reach__label">{c.form.label}</h2>
                <ContactForm />
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </main>
      <ScrollCue />
      <Scroll />
      <Crosshair />
      <Weight />
    </>
  );
}
