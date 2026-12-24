import type { Metadata } from "next";
import { langs, site } from "@/content/site";
import { getDict } from "@/lib/i18n";
import { onest } from "@/lib/fonts";
import { DesignSwitcher } from "@/components/DesignSwitcher";
import { ThemeScript } from "@/components/ThemeScript";
import type { Lang } from "@/content/site";
import "@/app/globals.css";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const d = getDict(lang);
  const locale = { en: "en_US", pl: "pl_PL", uk: "uk_UA" }[lang] ?? "en_US";
  return {
    metadataBase: new URL(site.url),
    title: d.meta.title,
    description: d.meta.description,
    alternates: {
      canonical: `/${lang}/`,
      languages: { en: "/en/", pl: "/pl/", uk: "/uk/", "x-default": "/en/" },
    },
    openGraph: {
      title: d.meta.title,
      description: d.meta.description,
      url: `/${lang}/`,
      siteName: site.name,
      locale,
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: d.meta.title, description: d.meta.description, images: ["/og.png"] },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <html lang={lang} className={onest.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
        <noscript>
          <style>{`[style*="opacity: 0"],[style*="opacity:0"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <DesignSwitcher lang={lang as Lang} current="a" />
      </body>
    </html>
  );
}
