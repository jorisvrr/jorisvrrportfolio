"use client";

import { Message } from "@/components/site/Message";
import { useT } from "@/lib/i18n/client";

export default function Failed({ retry }: { error: Error; retry: () => void }) {
  const t = useT().common.failed;
  return (
    <Message label="(500)" heading={t.heading} body={t.body}>
      <button type="button" className="action" onClick={retry} data-cursor="link">{t.action}</button>
    </Message>
  );
}
