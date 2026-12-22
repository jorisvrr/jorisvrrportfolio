"use client";

import { useT } from "@/lib/i18n/client";

export function SkipLink() {
  return <a className="skip-link" href="#about">{useT().common.skip}</a>;
}
