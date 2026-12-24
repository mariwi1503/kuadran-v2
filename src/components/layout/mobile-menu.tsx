"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ChevronIcon } from "./chevron-icon";
import { isServicesPath } from "./is-services-path";
import { MenuIcon } from "./menu-icon";
import { activeUnderline, NavLink } from "./nav-link";
import { ServiceLinks } from "./service-links";

/** Seluruh lebar baris bisa diketuk. */
const row = "min-h-[61px] border-t border-line py-2";

export function MobileMenu({ pathname }: { pathname: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const servicesId = useId();
  const { home, portfolio, about, consultation } = site.nav;

  const close = () => {
    setIsOpen(false);
    setIsServicesOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape") return;
    close();
    buttonRef.current?.focus();
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        onKeyDown={handleKeyDown}
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        className="group -mr-2.5 inline-flex size-12 items-center justify-center rounded-sm hover:text-brand nav:hidden"
      >
        <MenuIcon isOpen={isOpen} />
      </button>
      {/* Smartphone: mendorong isi halaman. Tablet: turun menutupi hero. */}
      <div
        id={menuId}
        hidden={!isOpen}
        onKeyDown={handleKeyDown}
        className="w-full text-base font-medium tablet:absolute tablet:inset-x-0 tablet:top-full tablet:border-b-3 tablet:border-brand tablet:bg-white tablet:px-6 tablet:pb-6 nav:hidden"
      >
        <NavLink {...home} pathname={pathname} onClick={close} className={row} />
        <div className="border-t border-line">
          <button
            type="button"
            onClick={() => setIsServicesOpen((open) => !open)}
            aria-expanded={isServicesOpen}
            aria-controls={servicesId}
            className={cn(
              "flex min-h-13 w-full items-center justify-between leading-[normal] tablet:min-h-15",
              isServicesPath(pathname) && activeUnderline,
            )}
          >
            Layanan
            <ChevronIcon />
          </button>
          <div
            id={servicesId}
            className={cn("pb-2 tablet:grid-cols-2", isServicesOpen ? "tablet:grid" : "hidden")}
          >
            <ServiceLinks layout="mobile" pathname={pathname} onNavigate={close} />
          </div>
        </div>
        <NavLink {...portfolio} pathname={pathname} onClick={close} className={row} />
        <NavLink {...about} pathname={pathname} onClick={close} className={row} />
        <Button
          href={consultation.href}
          variant="dark"
          size="block"
          className="hover:bg-brand"
          onClick={close}
        >
          {consultation.label}
        </Button>
      </div>
    </>
  );
}
