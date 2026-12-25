"use client";

import { useSearchParams } from "next/navigation";
import type { WebsitePackage } from "@/content/types";
import { ContactForm } from "./contact-form";
import type { InquiryContent } from "./inquiry-content";

export type PackageOption = Pick<WebsitePackage, "id" | "name">;

interface PackageContactFormProps {
  content: InquiryContent;
  defaultNeed: string;
  packages: readonly PackageOption[];
}

/** Formulir yang mengisi nama paket dari alamat, misalnya ?paket=lite. */
export function PackageContactForm({ content, defaultNeed, packages }: PackageContactFormProps) {
  const selectedId = useSearchParams().get("paket");
  const selected = packages.find((item) => item.id === selectedId);

  return (
    <ContactForm
      content={content}
      defaultNeed={defaultNeed}
      defaultNeedLabel={selected && `${defaultNeed} ${selected.name}`}
    />
  );
}
