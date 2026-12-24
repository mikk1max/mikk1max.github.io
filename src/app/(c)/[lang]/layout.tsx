import { DesignSwitcher } from "@/components/DesignSwitcher";
import { ThemeScript } from "@/components/ThemeScript";
import { langs, type Lang } from "@/content/site";
import "@/designs/c/c.css";
import { fontClasses } from "@/designs/c/fonts";
import { variantMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return variantMetadata(lang, "c");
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
      <body>
        {children}
        <DesignSwitcher lang={lang as Lang} current="c" />
      </body>
    </html>
  );
}
