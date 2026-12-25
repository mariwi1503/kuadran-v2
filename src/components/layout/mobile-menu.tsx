"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { ChevronIcon } from "./chevron-icon";
import { isServicesPath } from "./is-services-path";
import { MenuIcon } from "./menu-icon";
import { activeUnderline, NavLink } from "./nav-link";
import type { NavigationContent } from "./navigation-content";
import { ServiceLinks } from "./service-links";

/** Seluruh lebar baris bisa diketuk. */
const row = "min-h-[61px] border-t border-line py-2";

interface MobileMenuProps {
  content: NavigationContent;
  pathname: string;
}

export function MobileMenu({ content, pathname }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const servicesId = useId();
  const { home, portfolio, about, consultation } = content.site.nav;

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
        aria-label={content.navigation.menuLabel}
        aria-expanded={isOpen}
        aria-controls={menuId}
        className="group -mr-2.5 inline-flex size-12 items-center justify-center rounded-sm hover:text-brand"
      >
        <MenuIcon isOpen={isOpen} />
      </button>
      {/* Turun menutupi isi halaman, dan bisa digulir sendiri kalau layarnya pendek. */}
      <div
        id={menuId}
        hidden={!isOpen}
        onKeyDown={handleKeyDown}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--spacing-navbar))] overflow-y-auto overscroll-contain border-b-3 border-brand bg-white px-6 pb-6 text-base font-medium nav:hidden"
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
              isServicesPath(pathname, content) && activeUnderline,
            )}
          >
            {content.navigation.servicesLabel}
            <ChevronIcon />
          </button>
          <div
            id={servicesId}
            className={cn("pb-2 tablet:grid-cols-2", isServicesOpen ? "tablet:grid" : "hidden")}
          >
            <ServiceLinks
              content={content}
              layout="mobile"
              pathname={pathname}
              onNavigate={close}
            />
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
