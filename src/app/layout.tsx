import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Assistant } from "@/components/layout/assistant";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { PriceBar } from "@/components/layout/price-bar";
import { assistant } from "@/content/assistant";
import { site } from "@/content/site";
import { poppins, unbounded } from "./fonts";
import "./globals.css";

// Gambar pratinjau tautan harus diambil dari tempat situs ini benar-benar tayang,
// bukan dari domain resmi yang mungkin masih mengarah ke server lain.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : site.website.href);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.homeTitle} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", locale: "id_ID", siteName: site.name },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${poppins.variable} ${unbounded.variable}`}>
      <body>
        <PriceBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
        {assistant.isEnabled && <Assistant />}
      </body>
    </html>
  );
}
