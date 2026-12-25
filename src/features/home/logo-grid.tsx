"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { clients } from "@/content/clients";
import type { Client, Content } from "@/content/types";
import { cn } from "@/lib/cn";

const SMARTPHONE_COUNT = 9;

/** Di desktop semua logo tampil. Di layar kecil hanya logo utama sampai tombolnya ditekan. */
function hiddenClass({ primaryRank }: Client): string | undefined {
  if (primaryRank === undefined) return "max-desktop:hidden";
  return primaryRank > SMARTPHONE_COUNT ? "max-tablet:hidden" : undefined;
}

/** Lebar dihitung dari rasio gambar, jadi tempatnya sudah pas sebelum gambar dimuat. */
function logoStyle({ logo, primaryRank }: Client): CSSProperties {
  return {
    "--rank": primaryRank ?? 99,
    "--ratio": logo.width / logo.height,
  } as CSSProperties;
}

type LogoGridProps = Pick<Content["homeClients"], "moreLabel" | "lessLabel">;

export function LogoGrid({ moreLabel, lessLabel }: LogoGridProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const gridId = useId();

  return (
    <>
      <div
        id={gridId}
        className="grid grid-cols-3 items-center justify-items-center gap-x-5.5 gap-y-7.5 tablet:grid-cols-4 tablet:gap-x-9 tablet:gap-y-10 desktop:grid-cols-8"
      >
        {clients.map((client: Client) => (
          <Image
            key={client.name}
            src={client.logo.src}
            width={client.logo.width}
            height={client.logo.height}
            alt={client.name}
            sizes="160px"
            style={logoStyle(client)}
            className={cn(
              "order-(--rank) h-auto w-[min(160px,100%,64px*var(--ratio))] tablet:w-[min(160px,100%,76px*var(--ratio))] desktop:order-none",
              !isExpanded && hiddenClass(client),
            )}
          />
        ))}
      </div>
      <div className="mt-8 flex justify-center desktop:hidden">
        <Button
          variant="outline"
          size="regular"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          aria-expanded={isExpanded}
          aria-controls={gridId}
        >
          {isExpanded ? lessLabel : moreLabel}
        </Button>
      </div>
    </>
  );
}
