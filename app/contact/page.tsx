import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/ContactPage";
import { LanguageSync } from "@/lib/i18n/client";
import { getDictionary, getLang } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getDictionary();
  return pageMetadata({ lang, t, path: "/contact", ...t.contact.meta });
}

export default async function Page() {
  return (
    <>
      <LanguageSync rendered={await getLang()} />
      <ContactPage />
    </>
  );
}
