import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { getContent } from "@/content/get-content";
import { cn } from "@/lib/cn";
import { DirectorBackdrop } from "./director-backdrop";

/** Ringkasan di Beranda, atau pesan lengkap di Tentang kami. */
const variants = {
  summary: { grid: "items-center", name: "mt-6" },
  full: { grid: "items-end desktop:items-center", name: "mt-7" },
} as const;

interface DirectorSectionProps {
  heading: ReactNode;
  children: ReactNode;
  action?: ReactNode;
  variant?: keyof typeof variants;
}

export async function DirectorSection({
  heading,
  children,
  action,
  variant = "summary",
}: DirectorSectionProps) {
  const { director } = await getContent();
  return (
    <section className="overflow-hidden bg-mist px-6">
      <Container
        className={cn(
          "grid gap-6 tablet:grid-cols-[6fr_5fr] desktop:grid-cols-[7fr_5fr] desktop:gap-14",
          variants[variant].grid,
        )}
      >
        <div className="pt-16 tablet:py-20 desktop:py-16">
          {heading}
          {children}
          <p className={variants[variant].name}>
            <strong className="block text-lead font-semibold">{director.name}</strong>
            {director.role}
          </p>
          {action}
        </div>
        {/* Di desktop foto rata dengan isi, berbeda dari desain atas persetujuan pemilik. */}
        <div className="-mx-6 tablet:ml-0 desktop:mr-0">
          <div className="relative ml-auto max-w-[470px]">
            <Image
              {...director.photo}
              alt={director.photo.alt}
              sizes="(min-width: 1101px) 470px, (min-width: 701px) 45vw, 100vw"
              className="h-auto w-full"
            />
            <DirectorBackdrop />
          </div>
        </div>
      </Container>
    </section>
  );
}
