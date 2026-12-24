import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { TextLink } from "@/components/ui/text-link";
import { inquiryIntro, undecidedNeed } from "@/content/inquiry";
import type { InquiryNeed } from "@/content/inquiry";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";
import { PackageContactForm } from "./package-contact-form";
import type { PackageOption } from "./package-contact-form";

interface ContactSectionProps {
  title?: string;
  /** Pilihan awal "Yang Anda butuhkan", mengikuti halaman tempat formulir berada. */
  defaultNeed?: InquiryNeed;
  /** Paket yang bisa dipilih lewat alamat. Hanya untuk halaman Paket Website. */
  packages?: readonly PackageOption[];
}

export function ContactSection({
  title = inquiryIntro.title,
  defaultNeed = undecidedNeed,
  packages,
}: ContactSectionProps) {
  return (
    <section
      id="kontak"
      className="bg-graphite px-6 pt-19 pb-15 text-white tablet:pt-21 tablet:pb-18"
    >
      <Container className="grid items-start gap-x-18 gap-y-12 desktop:grid-cols-2">
        <div>
          <Heading size="display">{title}</Heading>
          <p className="mt-6 max-w-115 text-lead">{inquiryIntro.description}</p>
          <div className="mt-8 flex flex-col items-start gap-1.5 text-title font-semibold">
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
            <TextLink href={`tel:${site.whatsapp.replaceAll(" ", "")}`}>{site.whatsapp}</TextLink>
          </div>
        </div>
        {packages ? (
          <Suspense fallback={<ContactForm defaultNeed={defaultNeed} />}>
            <PackageContactForm packages={packages} />
          </Suspense>
        ) : (
          <ContactForm defaultNeed={defaultNeed} />
        )}
      </Container>
    </section>
  );
}
