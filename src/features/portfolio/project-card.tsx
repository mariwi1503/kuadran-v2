import Image from "next/image";
import { getContent } from "@/content/get-content";
import type { Project } from "@/content/types";
import { CaseResult } from "@/components/shared/case-result";

/** Kartu proyek di daftar portofolio. */
export async function ProjectCard({ project }: { project: Project }) {
  const { getCategoryName } = await getContent();
  const { categories, client, title, description, result, image } = project;

  return (
    <article>
      <Image
        {...image}
        alt={image.alt}
        sizes="(min-width: 1101px) 628px, (min-width: 701px) 48vw, 100vw"
        className="aspect-800/446 w-full bg-art-ground object-cover"
      />
      <p className="mt-6 flex flex-wrap gap-x-4.5 gap-y-0.5">
        <span className="font-semibold text-brand-text">
          {categories.map(getCategoryName).join(", ")}
        </span>
        <span className="font-semibold">{client}</span>
      </p>
      <h2 className="mt-2 text-title leading-[1.3] font-semibold">{title}</h2>
      <p className="mt-2.5 max-w-[540px]">{description}</p>
      {result && <CaseResult {...result} variant="card" />}
    </article>
  );
}
