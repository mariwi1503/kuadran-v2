import Image from "next/image";
import { Container } from "@/components/ui/container";
import { getContent } from "@/content/get-content";

/** Menyambung ContactSection di atasnya: latarnya sama dan garis putih menjadi pemisahnya. */
export async function Footer() {
  const { site } = await getContent();
  return (
    <footer className="bg-graphite px-6 pb-25 text-white tablet:pb-21">
      {/* Kolom ketiga melebar seperlunya supaya alamat website tidak terpotong di tablet kecil. */}
      <Container className="grid items-start gap-8 border-t border-white pt-9 tablet:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(max-content,1fr)] tablet:gap-x-7 desktop:gap-x-8">
        <Image
          src="/images/brand/logo-kuadran-putih.png"
          alt={site.name}
          width={900}
          height={243}
          sizes="208px"
          className="h-14 w-auto"
        />
        <address className="not-italic">
          <strong className="font-semibold">{site.legalName}</strong>
          {site.address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
        <p>
          <strong className="font-semibold">{site.callCenterLabel}</strong>
          <br />
          {site.callCenter}
          <br />
          <a href={site.website.href} className="underline underline-offset-4">
            {site.website.label}
          </a>
        </p>
      </Container>
    </footer>
  );
}
