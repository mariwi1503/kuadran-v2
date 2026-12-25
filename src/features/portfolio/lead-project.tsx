import Image from "next/image";
import Link from "next/link";
import { CaseResult } from "@/components/shared/case-result";
import { Button } from "@/components/ui/button";
import { getContent } from "@/content/get-content";
import type { Project } from "@/content/types";

/** Proyek utama. Tautan ke cerita lengkap hanya tampil kalau ceritanya ada. */
export async function LeadProject({ project }: { project: Project }) {
  const { findStory, getCategoryName, projectList, site } = await getContent();
  const { slug, categories, client, title, description, result, image } = project;
  const href = findStory(slug) && `${site.nav.portfolio.href}/${slug}`;
  const picture = (
    <Image
      {...image}
      alt={image.alt}
      sizes="(min-width: 1101px) 733px, (min-width: 701px) 55vw, 100vw"
      className="aspect-800/446 w-full bg-art-ground object-cover"
    />
  );

  return (
    <article className="mb-18 grid items-start gap-11 tablet:grid-cols-[7fr_5fr] tablet:gap-x-8 tablet:gap-y-12 desktop:items-center desktop:gap-14">
      {href ? (
        <Link href={href} aria-label={projectList.openLabel(title)} className="block">
          {picture}
        </Link>
      ) : (
        picture
      )}
      <div>
        <p className="flex flex-wrap gap-x-4.5 gap-y-0.5">
          <span className="font-semibold text-brand-text">
            {categories.map(getCategoryName).join(", ")}
          </span>
          <span className="font-semibold">{client}</span>
        </p>
        <h2 className="mt-2 text-title-lg leading-[1.3] font-semibold">{title}</h2>
        <p className="mt-3 text-body leading-[1.6]">{description}</p>
        {result && <CaseResult {...result} variant="lead" />}
        {href && (
          <p className="mt-6">
            <Button href={href} variant="dark" size="small">
              {projectList.storyLabel}
            </Button>
          </p>
        )}
      </div>
    </article>
  );
}
