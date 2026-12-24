import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { homePromo } from "@/content/home";
import { websitePackages } from "@/content/packages";
import { formatPrice } from "@/lib/format-price";

export function WebsitePromo() {
  return (
    <Section tone="brand" spacing="strip">
      <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-5.5">
        <div className="flex-[1_1_280px]">
          <Heading size="statement">
            {homePromo.title} {formatPrice(websitePackages.startingPrice)}
          </Heading>
          <p className="mt-2.5 text-lead">{homePromo.description}</p>
        </div>
        <Button href={websitePackages.href} variant="inverse">
          {homePromo.actionLabel}
        </Button>
      </div>
    </Section>
  );
}
