import { notFound } from "next/navigation";
import { Home } from "@/components/Home";
import { langs, type Lang } from "@/content/site";
import { getDict, isLang } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Home lang={lang as Lang} dict={getDict(lang)} />;
}
