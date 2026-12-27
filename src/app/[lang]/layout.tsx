import type { Metadata, Viewport } from "next";
import { ThemeScript } from "@/components/ThemeScript";
import { langs, site } from "@/content/site";
import "@/app/root.css";
import "@/design/design.css";
import { fontClasses } from "@/design/fonts";
import { getDict } from "@/lib/i18n";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ecece8" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const d = getDict(lang);
  const locale = { en: "en_US", pl: "pl_PL", uk: "uk_UA" }[lang] ?? "en_US";
  const og = [
    { url: `/og-${lang}.png`, width: 1200, height: 630, alt: d.meta.title },
  ];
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
      alternateLocale: Object.values({
        en: "en_US",
        pl: "pl_PL",
        uk: "uk_UA",
      }).filter((x) => x !== locale),
      type: "website",
      images: og,
    },
    twitter: {
      card: "summary_large_image",
      title: d.meta.title,
      description: d.meta.description,
      images: og,
    },
  };
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <html lang={lang} className={fontClasses} suppressHydrationWarning>
      <head>
        <ThemeScript />
        <noscript>
          <style>{`[style*="opacity: 0"],[style*="opacity:0"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
