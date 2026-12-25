import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { getContent } from "@/content/get-content";
import { cn } from "@/lib/cn";

/** Mengarahkan pengunjung dari masalahnya ke layanan yang cocok. */
export async function ServiceGuide() {
  const { consultationGuide } = await getContent();
  const { title, description, items } = consultationGuide;

  return (
    <Section spacing="spacious">
      <Heading className="max-w-[900px]">{title}</Heading>
      <p className="mt-4.5 mb-11 max-w-[760px] text-lead">{description}</p>
      <div className="border-b border-line-strong">
        {items.map((item) => (
          <div
            key={item.situation}
            className="grid items-center gap-x-12 gap-y-2 border-t border-line-strong py-5.5 tablet:grid-cols-[7fr_5fr]"
          >
            <p className="text-lead leading-[1.45] desktop:text-title">{item.situation}</p>
            <p>
              <TextLink
                href={item.answer.href}
                className={cn(
                  "text-lead font-semibold desktop:text-title",
                  "isUndecided" in item && "text-brand-text",
                )}
              >
                {item.answer.label}
              </TextLink>
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
