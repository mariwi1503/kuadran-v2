import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ServiceLinkProps {
  href: string;
  name: string;
  tagline: string;
  icon: ReactNode;
  pathname: string;
  /** Latar abu dan ikon merah untuk pilihan yang disarankan. */
  isHighlighted?: boolean;
  onClick: () => void;
  className?: string;
}

export function ServiceLink({
  href,
  name,
  tagline,
  icon,
  pathname,
  isHighlighted = false,
  onClick,
  className,
}: ServiceLinkProps) {
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center gap-3.5",
        isActive && "text-brand-text",
        isHighlighted
          ? "bg-mist-light hover:bg-mist-dark"
          : "hover:bg-mist-light focus-visible:bg-mist-light",
        className,
      )}
    >
      <span className={cn("size-7.5 flex-none", isHighlighted && "text-brand")}>{icon}</span>
      <span className="leading-[1.35]">
        <span className="block font-semibold">{name}</span>
        <span className="block text-note leading-[1.35] font-normal text-muted">{tagline}</span>
      </span>
    </Link>
  );
}
