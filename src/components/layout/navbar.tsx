"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { usePagePath } from "@/lib/use-page-path";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import type { NavigationContent } from "./navigation-content";
import { ServicesMenu } from "./services-menu";

/** Menempel di atas layar. Pita harga di atasnya tetap ikut tergulir. */
export function Navbar({ content }: { content: NavigationContent }) {
  const { pathname } = usePagePath();
  const { site, navigation } = content;
  const { home, portfolio, about, consultation } = site.nav;
  const [isStuck, setIsStuck] = useState(false);
  const markerRef = useRef<HTMLDivElement>(null);

  // Penanda di atas navbar keluar layar tepat saat navbar mulai menempel.
  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setIsStuck(!entry.isIntersecting);
    });
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={markerRef} aria-hidden="true" className="-mb-px h-px" />
      {/* Saat menunya terbuka, navbar naik ke atas tombol asisten. */}
      <header className="sticky top-0 z-20 has-aria-expanded:z-30">
        <nav
          aria-label={navigation.mainLabel}
          className={cn(
            "relative bg-white px-6 py-2 nav:py-5",
            isStuck && "shadow-[0_1px_0_var(--color-line)]",
          )}
        >
          {/* Kolom kiri dan kanan sama lebar, jadi menunya tepat di tengah. */}
          <Container className="flex items-center justify-between gap-3 nav:grid nav:grid-cols-[1fr_auto_1fr] nav:gap-6">
            <Link href={home.href} className="justify-self-start">
              <Image
                src="/images/brand/logo-kuadran.png"
                alt={site.name}
                width={900}
                height={243}
                sizes="178px"
                loading="eager"
                className="h-10 w-auto nav:h-12"
              />
            </Link>
            <div className="hidden items-center gap-6 text-note font-medium nav:flex desktop:gap-9 desktop:text-base">
              <NavLink {...home} pathname={pathname} />
              <ServicesMenu content={content} pathname={pathname} />
              <NavLink {...portfolio} pathname={pathname} />
              <NavLink {...about} pathname={pathname} />
            </div>
            <div className="hidden items-center gap-4 justify-self-end text-note font-medium nav:flex desktop:gap-6 desktop:text-base">
              <LanguageSwitch label={navigation.languageLabel} pathname={pathname} />
              <Button
                href={consultation.href}
                variant="dark"
                size="compact"
                className="hover:bg-brand"
              >
                {consultation.label}
              </Button>
            </div>
            <div className="flex items-center gap-3 nav:hidden">
              <LanguageSwitch label={navigation.languageLabel} pathname={pathname} />
              <MobileMenu content={content} pathname={pathname} />
            </div>
          </Container>
        </nav>
      </header>
    </>
  );
}
