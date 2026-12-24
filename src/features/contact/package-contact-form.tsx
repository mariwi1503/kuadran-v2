"use client";

import { useSearchParams } from "next/navigation";
import { websitePackages } from "@/content/packages";
import type { WebsitePackage } from "@/content/types";
import { ContactForm } from "./contact-form";

export type PackageOption = Pick<WebsitePackage, "id" | "name">;

/** Formulir yang mengisi nama paket dari alamat, misalnya ?paket=lite. */
export function PackageContactForm({ packages }: { packages: readonly PackageOption[] }) {
  const selectedId = useSearchParams().get("paket");
  const selected = packages.find((item) => item.id === selectedId);

  return (
    <ContactForm
      defaultNeed={websitePackages.name}
      defaultNeedLabel={selected && `${websitePackages.name} ${selected.name}`}
    />
  );
}
