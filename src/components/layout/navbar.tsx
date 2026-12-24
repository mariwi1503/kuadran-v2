"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/content/site";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { ServicesMenu } from "./services-menu";

export function Navbar() {
  const pathname = usePathname();
  const { home, portfolio, about, consultation } = site.nav;

  return (
    <header>
      <nav aria-label="Utama" className="relative z-10 bg-white px-6 py-5">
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
  );
}
