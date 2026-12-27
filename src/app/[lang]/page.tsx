import { notFound } from "next/navigation";
import { langs, site, type Lang } from "@/content/site";
import { Home } from "@/design/Home";
import { getDict, isLang } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const dict = getDict(lang);
  // Structured data: who this is and what the site offers, for search engines.
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#me`,
        name: site.name,
        jobTitle: "React & React Native developer",
        description: dict.meta.description,
        image: `${site.url}/me.webp`,
        url: `${site.url}/${lang}/`,
        sameAs: [site.github, site.linkedin],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Warsaw",
          addressCountry: "PL",
        },
        knowsLanguage: ["en", "pl", "uk", "ru"],
        knowsAbout: [
          "React",
          "React Native",
          "Expo",
          "TypeScript",
          "Next.js",
          "Supabase",
          "Progressive web apps",
        ],
        worksFor: {
          "@type": "Organization",
          name: "Iterators",
          url: "https://www.iteratorshq.com",
        },
      },
      {
        "@type": "ProfessionalService",
        name: `${site.name}, ${dict.hero.title}`,
        url: `${site.url}/${lang}/`,
        provider: { "@id": `${site.url}/#me` },
        areaServed: ["PL", "UA", "EU"],
        serviceType: [
          "Website development",
          "Web app development",
          "Mobile app development",
          "Website redesign",
          "Support and maintenance",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#site`,
        url: `${site.url}/${lang}/`,
        name: site.name,
        inLanguage: lang,
        publisher: { "@id": `${site.url}/#me` },
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ld).replace(/</g, "\\u003c"),
        }}
      />
      <Home lang={lang as Lang} dict={dict} />
    </>
  );
}
