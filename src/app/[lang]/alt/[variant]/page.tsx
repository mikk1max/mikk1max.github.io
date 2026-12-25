import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { langs, type Lang } from "@/content/site";
import { getDict, isLang } from "@/lib/i18n";
import { variants } from "@/designs/registry";
import { DesignSwitcher } from "@/components/DesignSwitcher";

// Alternative designs of the whole page, reachable at /{lang}/alt/{variant}/.
// The main site (design "Index") stays at /{lang}/.
export const dynamicParams = false;

export function generateStaticParams() {
  return langs.flatMap((lang) => variants.map((v) => ({ lang, variant: v.id })));
}

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ lang: string; variant: string }> }) {
  const { lang, variant } = await params;
  const v = variants.find((x) => x.id === variant);
  if (!isLang(lang) || !v) notFound();
  const Design = v.Component;
  return (
    <>
      <Design lang={lang as Lang} dict={getDict(lang)} />
      <DesignSwitcher lang={lang as Lang} current={variant} />
    </>
  );
}
