import Link from "next/link";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { homeProblems } from "@/content/home";
import { cn } from "@/lib/cn";

const row = "gap-x-8 gap-y-1.5 tablet:grid-cols-2 tablet:gap-y-3 desktop:gap-x-16";

export function Problems() {
  const { title, beforeLabel, afterLabel, items, question, action } = homeProblems;

  return (
    <Section>
      <Heading className="mb-7 max-w-[900px] tablet:mb-13">{title}</Heading>
      <div
        className={cn(
          row,
          "hidden pb-3.5 text-lg leading-[1.6] font-semibold tablet:grid desktop:text-[17px]",
        )}
      >
        <p className="text-muted">{beforeLabel}</p>
        <p className="text-brand-text">{afterLabel}</p>
      </div>
      {items.map((item) => (
        <div
          key={item.before}
          className={cn(
            row,
            "grid border-t border-line-strong py-5 text-lg leading-[1.45] tablet:py-6.5 desktop:text-[21px] desktop:leading-[1.45]",
          )}
        >
          <p className="text-muted">{item.before}</p>
          <p className="font-semibold">{item.after}</p>
        </div>
      ))}
      <p className="border-t border-line-strong pt-7 text-[19px]">
        {question}{" "}
        <Link href={action.href} className="font-semibold underline underline-offset-[5px]">
          {action.label}
        </Link>
      </p>
    </Section>
  );
}
