import { notFound } from "next/navigation";
import { langs, type Lang } from "@/content/site";
import { DesignSwitcher } from "@/components/DesignSwitcher";
import { Home } from "@/design/Home";
import { getDict, isLang } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <Home lang={lang as Lang} dict={getDict(lang)} />
      <DesignSwitcher lang={lang as Lang} current="0" />
    </>
  );
}
