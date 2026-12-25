"use client";

import { useId, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, PointerEvent } from "react";
import { cn } from "@/lib/cn";
import { useOutsidePress } from "@/lib/use-outside-press";
import { ChevronIcon } from "./chevron-icon";
import { isServicesPath } from "./is-services-path";
import { activeUnderline } from "./nav-link";
import type { NavigationContent } from "./navigation-content";
import { ServiceLinks } from "./service-links";

interface ServicesMenuProps {
  content: NavigationContent;
  pathname: string;
}

export function ServicesMenu({ content, pathname }: ServicesMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isHovered = useRef(false);
  const panelId = useId();

  // Di layar sentuh tidak ada pointerleave, jadi ketukan di luar menu yang menutupnya.
  useOutsidePress(rootRef, isOpen, () => setIsOpen(false));

  const handleHover = (event: PointerEvent, hovered: boolean) => {
    if (event.pointerType !== "mouse") return;
    isHovered.current = hovered;
    setIsOpen(hovered);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !isOpen) return;
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const handleBlur = (event: FocusEvent) => {
    if (!isHovered.current && !event.currentTarget.contains(event.relatedTarget)) {
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={(event) => handleHover(event, true)}
      onPointerLeave={(event) => handleHover(event, false)}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        // Menu sudah terbuka karena disorot, jadi klik tidak boleh langsung menutupnya.
        onClick={() => setIsOpen((open) => isHovered.current || !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={cn(
          "inline-flex min-h-11 items-center gap-2 text-base leading-[normal]",
          isServicesPath(pathname, content) && activeUnderline,
        )}
      >
        {content.navigation.servicesLabel}
        <ChevronIcon />
      </button>
      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute top-full right-0 w-87.5 border border-t-3 border-line-panel border-t-brand bg-white pb-2.5"
      >
        <ServiceLinks
          content={content}
          layout="dropdown"
          pathname={pathname}
          onNavigate={() => setIsOpen(false)}
        />
      </div>
    </div>
  );
}
