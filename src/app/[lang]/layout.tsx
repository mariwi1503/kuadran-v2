import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Assistant } from "@/components/layout/assistant";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { PriceBar } from "@/components/layout/price-bar";
import { getContent, getLocale } from "@/content/get-content";
import { locales } from "@/lib/locale";
import { poppins, unbounded } from "../fonts";
import "../globals.css";

const openGraphLocales = { id: "id_ID", en: "en_US" } as const;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { site } = await getContent();
  const title = `${site.homeTitle} | ${site.name}`;
  // Gambar pratinjau tautan harus diambil dari tempat situs ini benar-benar tayang,
  // bukan dari domain resmi yang mungkin masih mengarah ke server lain.
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : site.website.href);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${site.name}` },
    description: site.description,
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      siteName: site.name,
      images: {
        url: `/images/og/${locale}.png`,
        width: 1200,
        height: 630,
        alt: `${site.name}, ${site.homeTitle}`,
      },
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const content = await getContent();
  // Komponen client hanya menerima bagian yang dipakainya, bukan seluruh isi website.
  const { site, navigation, consultation, appServices, websitePackages, priceBar } = content;
  const { assistant, assistantMenu, assistantTopics } = content;

  return (
    <html lang={locale} className={`${poppins.variable} ${unbounded.variable}`}>
      <body>
        <PriceBar priceBar={priceBar} websitePackages={websitePackages} />
        <Navbar content={{ site, navigation, consultation, appServices, websitePackages }} />
        <main>{children}</main>
        <Footer />
        {assistant.isEnabled && (
          <Assistant content={{ assistant, assistantMenu, assistantTopics, site }} />
        )}
      </body>
    </html>
  );
}
