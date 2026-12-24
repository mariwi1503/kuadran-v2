import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { notFoundPage } from "@/content/not-found";
import { site } from "@/content/site";
import { ContactSection } from "@/features/contact/contact-section";

export const metadata: Metadata = { title: notFoundPage.title };

export default function NotFound() {
  return (
    <>
      <Section spacing="spacious">
        <Heading as="h1" size="display">
          {notFoundPage.title}
        </Heading>
        <p className="mt-6 mb-8.5 text-lead">{notFoundPage.description}</p>
        <Button href={site.nav.home.href}>{notFoundPage.action}</Button>
      </Section>
      {/* Tombol "Konsultasi gratis" di navbar menuju formulir ini. */}
      <ContactSection />
    </>
  );
}
