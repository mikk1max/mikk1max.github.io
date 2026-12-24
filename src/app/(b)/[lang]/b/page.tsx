import { notFound } from "next/navigation";
import { langs, type Lang } from "@/content/site";
import { DesignB } from "@/designs/b/DesignB";
import { getDict, isLang } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <DesignB lang={lang as Lang} dict={getDict(lang)} />;
}
