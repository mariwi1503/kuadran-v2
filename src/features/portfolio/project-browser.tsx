"use client";

import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import { projectCategories, projectList } from "@/content/portfolio";
import type { ProjectCategory } from "@/content/types";
import { cn } from "@/lib/cn";

/** Kartu dibuat di server. Komponen ini hanya memilih mana yang tampil. */
interface ProjectItem {
  id: string;
  service: ProjectCategory;
  card: ReactNode;
}

interface ProjectBrowserProps {
  lead: ProjectItem;
  items: readonly ProjectItem[];
  /** Tanda data contoh, di antara saringan dan daftar. */
  note: ReactNode;
}

const filters = [{ id: "all", name: projectList.allLabel }, ...projectCategories] as const;

export function ProjectBrowser({ lead, items, note }: ProjectBrowserProps) {
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const isShown = (item: ProjectItem) => active === "all" || item.service === active;

  return (
    <>
      <div role="group" aria-label={projectList.filterLabel} className="flex flex-wrap gap-2.5">
        {filters.map(({ id, name }) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === id}
            onClick={() => setActive(id)}
            className={cn(
              "min-h-12 rounded-sm border-[1.5px] px-3.75 text-[15px] font-medium tablet:px-5 tablet:text-base",
              active === id
                ? "border-ink bg-ink text-white"
                : "border-field bg-white hover:border-ink hover:bg-mist-light",
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="mb-12 pt-1">{note}</div>
      {isShown(lead) && lead.card}
      <div className="grid gap-x-7 gap-y-14 tablet:grid-cols-2 desktop:gap-x-14 desktop:gap-y-18">
        {items.filter(isShown).map((item) => (
          <Fragment key={item.id}>{item.card}</Fragment>
        ))}
      </div>
    </>
  );
}
