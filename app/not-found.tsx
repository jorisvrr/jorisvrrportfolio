import type { Metadata } from "next";
import { NotFound } from "@/components/site/NotFound";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.common.notFound.metaTitle };
}

export default function Page() {
  return <NotFound />;
}
