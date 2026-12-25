"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { getPathLocale, locales, localizePath } from "@/lib/locale";
import type { Locale } from "@/lib/locale";
import { useOutsidePress } from "@/lib/use-outside-press";
import { GlobeIcon } from "./globe-icon";

/** Nama bahasa ditulis dalam bahasanya sendiri, supaya dikenali pembacanya. */
const names = { id: "Bahasa Indonesia", en: "English" } as const satisfies Record<Locale, string>;

interface LanguageSwitchProps {
  label: string;
  pathname: string;
}

/** Tombol globe yang membuka pilihan bahasa untuk halaman yang sama. */
export function LanguageSwitch({ label, pathname }: LanguageSwitchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const current = getPathLocale(pathname);
  const close = () => setIsOpen(false);

  useOutsidePress(rootRef, isOpen, close);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !isOpen) return;
    close();
    buttonRef.current?.focus();
  };

  const handleBlur = (event: FocusEvent) => {
    // Safari tidak memberi fokus pada tautan yang diklik, jadi tujuan kosong diabaikan.
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
  };

  return (
    <div ref={rootRef} className="relative" onKeyDown={handleKeyDown} onBlur={handleBlur}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={`${label}: ${current.toUpperCase()}, ${names[current]}`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="inline-flex min-h-11 items-center gap-1.5 px-1 text-note leading-[normal] font-semibold uppercase hover:text-brand aria-expanded:text-brand desktop:text-base"
      >
        <GlobeIcon className="size-5 flex-none" />
        {current}
      </button>
      <ul
        id={panelId}
        hidden={!isOpen}
        className="absolute top-full right-0 z-10 w-56 border border-t-3 border-line-panel border-t-brand bg-white py-1.5 text-base font-medium"
      >
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={localizePath(pathname, locale)}
              hrefLang={locale}
              lang={locale}
              onClick={close}
              aria-current={locale === current ? "true" : undefined}
              className={cn(
                "flex min-h-11 items-center justify-between px-4 hover:bg-mist-light focus-visible:bg-mist-light",
                locale === current && "font-semibold text-brand-text",
              )}
            >
              {names[locale]}
              <span aria-hidden="true" className="text-note uppercase">
                {locale}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
