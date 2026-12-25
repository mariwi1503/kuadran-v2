import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { TextLink } from "@/components/ui/text-link";
import { getContent } from "@/content/get-content";
import { ContactForm } from "./contact-form";
import { pickInquiryContent } from "./inquiry-content";
import { PackageContactForm } from "./package-contact-form";
import type { PackageOption } from "./package-contact-form";

interface ContactSectionProps {
  title?: string;
  /** Pilihan awal "Yang Anda butuhkan", mengikuti halaman tempat formulir berada. */
  defaultNeed?: string;
  /** Paket yang bisa dipilih lewat alamat. Hanya untuk halaman Paket Website. */
  packages?: readonly PackageOption[];
}

export async function ContactSection({ title, defaultNeed, packages }: ContactSectionProps) {
  const content = await getContent();
  const { inquiryIntro, site } = content;
  const form = {
    content: pickInquiryContent(content),
    defaultNeed: defaultNeed ?? content.undecidedNeed,
  };
  return (
    <section
      id="kontak"
      className="bg-graphite px-6 pt-19 pb-15 text-white tablet:pt-21 tablet:pb-18"
    >
      <Container className="grid items-start gap-x-18 gap-y-12 desktop:grid-cols-2">
        <div>
          <Heading size="display">{title ?? inquiryIntro.title}</Heading>
          <p className="mt-6 max-w-115 text-lead">{inquiryIntro.description}</p>
          <div className="mt-8 flex flex-col items-start gap-1.5 text-title font-semibold">
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
            <TextLink href={`tel:${site.whatsapp.replaceAll(" ", "")}`}>{site.whatsapp}</TextLink>
          </div>
        </div>
        {packages ? (
          <Suspense fallback={<ContactForm {...form} />}>
            <PackageContactForm {...form} packages={packages} />
          </Suspense>
        ) : (
          <ContactForm {...form} />
        )}
      </Container>
    </section>
  );
}
