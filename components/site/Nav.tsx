"use client";

import { usePathname } from "next/navigation";
import { IDENTITY } from "@/content/portfolio";
import { useT } from "@/lib/i18n/client";
import { LangSwitch } from "./LangSwitch";

const SECTIONS = ["about", "work", "contact"] as const;

/**
 * The whole interface: a stacked wordmark, three words and
 * the language. It blends against
 * whatever is under it, so the same element reads on paper and on black.
 *
 * A link does not jump. It asks the page to travel there, through the same
 * weighted scroll everything else moves with (components/site/Weight), and
 * updates the address so the position can be linked to and gone back to.
 *
 * Off the index there is nothing to travel to, so the same three words become
 * ordinary links back to it and the wordmark goes home. That is the whole of
 * the way back from /contact: the navigation IS the back button, rather than
 * a second one appearing beside it.
 */
export function Nav() {
  const home = usePathname() === "/";
  const { nav } = useT().common;

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!home) return;                        // a real navigation, not a scroll
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const id = href.slice(1);
    const target = id === "top" ? document.body : document.getElementById(id);
    if (!target) return;                      // no section, no interception
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("site:goto", { detail: { id } }));
    history.replaceState(null, "", id === "top" ? location.pathname : href);
  };

  return (
    <header className="nav">
      <a
        className="nav__mark"
        href={home ? "#top" : "/"}
        onClick={(e) => go(e, "#top")}
        aria-label={`${IDENTITY.name}, ${home ? nav.toTop : nav.toIndex}`}
      >
        <span>{IDENTITY.first}</span>
        <span>{IDENTITY.last}</span>
      </a>
      <div className="nav__end">
        <nav className="nav__links" aria-label={nav.label}>
          {SECTIONS.map((id) => (
            <a key={id} href={home ? `#${id}` : `/#${id}`} onClick={(e) => go(e, `#${id}`)}>{nav[id]}</a>
          ))}
        </nav>
        <LangSwitch />
      </div>
    </header>
  );
}
