import { Stats } from "@/components/shared/stats";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";

export async function CompanyStats() {
  const { companyStats } = await getContent();
  return (
    <Section spacing="compact">
      <div className="mt-11 tablet:mt-0">
        <Stats items={companyStats} size="large" />
      </div>
    </Section>
  );
}
