"use client";

import { useT } from "@/lib/i18n/client";
import { Message } from "./Message";

export function NotFound() {
  const t = useT().common.notFound;
  return (
    <Message label="(404)" heading={t.heading} body={t.body}>
      {/* a full navigation: the page it leaves has no route behind it */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className="action" href="/" data-cursor="link">{t.action}</a>
    </Message>
  );
}
