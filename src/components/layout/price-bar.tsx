"use client";

import Link from "next/link";
import type { Content } from "@/content/types";
import { formatPrice } from "@/lib/format-price";
import { usePagePath } from "@/lib/use-page-path";

type PriceBarProps = Pick<Content, "priceBar" | "websitePackages">;

export function PriceBar({ priceBar, websitePackages }: PriceBarProps) {
  const { pathname, locale } = usePagePath();

  // Pengunjung halaman paket sudah melihat harganya, jadi pita tidak diulang di sana.
  if (pathname === websitePackages.href) return null;

  return (
    <aside>
      <Link
        href={websitePackages.href}
        className="flex min-h-11.5 flex-wrap items-center justify-center gap-x-4.5 bg-brand px-6 py-2 text-center text-note leading-[1.4] text-white hover:bg-brand-dark tablet:text-base"
      >
        <span>
          {priceBar.title}{" "}
          <strong className="font-semibold">
            {formatPrice(websitePackages.startingPrice, locale)}
          </strong>
          <span className="hidden tablet:inline">, {websitePackages.offer}</span>
        </span>
        <span className="font-semibold underline underline-offset-4">{priceBar.action}</span>
      </Link>
    </aside>
  );
}
