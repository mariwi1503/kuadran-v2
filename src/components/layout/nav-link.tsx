import Link from "next/link";
import { cn } from "@/lib/cn";
import { getPathLocale, localizePath } from "@/lib/locale";

/** Garis merah di bawah menu yang sedang dibuka. */
export const activeUnderline = "underline decoration-brand decoration-2 underline-offset-8";

interface NavLinkProps {
  label: string;
  href: string;
  pathname: string;
  onClick?: () => void;
  className?: string;
}

export function NavLink({ label, href, pathname, onClick, className = "min-h-11" }: NavLinkProps) {
  const isHome = href === localizePath("/", getPathLocale(href));
  // Halaman detail, misalnya /portofolio/[slug], tetap menandai menu induknya.
  const isActive = pathname === href || (!isHome && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn("flex items-center", isActive && activeUnderline, className)}
    >
      {label}
    </Link>
  );
}
