import { Stats } from "@/components/shared/stats";
import { Section } from "@/components/ui/section";
import { companyStats } from "@/content/company";

export function CompanyStats() {
  return (
    <Section spacing="compact">
      <div className="mt-11 tablet:mt-0">
        <Stats items={companyStats} size="large" />
      </div>
    </Section>
  );
}
