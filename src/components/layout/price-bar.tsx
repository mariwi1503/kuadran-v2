"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { websitePackages } from "@/content/packages";
import { formatPrice } from "@/lib/format-price";

export function PriceBar() {
  // Pengunjung halaman paket sudah melihat harganya, jadi pita tidak diulang di sana.
  if (usePathname() === websitePackages.href) return null;

  return (
    <aside>
      <Link
        href={websitePackages.href}
        className="flex min-h-11.5 flex-wrap items-center justify-center gap-x-4.5 bg-brand px-6 py-2 text-center text-[15px] leading-[1.4] text-white hover:bg-brand-dark tablet:text-base"
      >
        <span>
          Website mulai{" "}
          <strong className="font-semibold">{formatPrice(websitePackages.startingPrice)}</strong>
          <span className="hidden tablet:inline">, {websitePackages.offer}</span>
        </span>
        <span className="font-semibold underline underline-offset-4">Lihat paket</span>
      </Link>
    </aside>
  );
}
