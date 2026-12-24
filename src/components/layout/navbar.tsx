"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { ServicesMenu } from "./services-menu";

/** Menempel di atas layar. Pita harga di atasnya tetap ikut tergulir. */
export function Navbar() {
  const pathname = usePathname();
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
          aria-label="Utama"
          className={cn(
            "relative bg-white px-6 py-5",
            isStuck && "shadow-[0_1px_0_var(--color-line)]",
          )}
        >
          <Container className="flex flex-wrap items-center justify-between gap-3 tablet:gap-x-8 tablet:gap-y-4">
            <Link href={home.href}>
              <Image
                src="/images/brand/logo-kuadran.png"
                alt={site.name}
                width={900}
                height={243}
                sizes="178px"
                loading="eager"
                className="h-[clamp(38px,12vw,48px)] w-auto tablet:h-12"
              />
            </Link>
            <div className="hidden items-center gap-6 text-[15px] font-medium nav:flex desktop:gap-9 desktop:text-base">
              <NavLink {...home} pathname={pathname} />
              <ServicesMenu pathname={pathname} />
              <NavLink {...portfolio} pathname={pathname} />
              <NavLink {...about} pathname={pathname} />
              <Button
                href={consultation.href}
                variant="dark"
                size="compact"
                className="hover:bg-brand"
              >
                {consultation.label}
              </Button>
            </div>
            <MobileMenu pathname={pathname} />
          </Container>
        </nav>
      </header>
    </>
  );
}
