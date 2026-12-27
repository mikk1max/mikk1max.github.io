import type { Metadata } from "next";
import { site } from "@/content/site";
import "@/app/root.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Maksym Shepeta | React & React Native developer",
  description: "React and React Native developer in Warsaw.",
  alternates: {
    languages: {
      en: "/en/",
      pl: "/pl/",
      uk: "/uk/",
      "x-default": "/en/",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
