import { Stats } from "@/components/shared/stats";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";
import { LogoGrid } from "./logo-grid";

export async function ClientLogos() {
  const { companyStats, homeClients } = await getContent();
  return (
    <Section tone="mist" spacing="compact">
      <Heading size="minor" className="mb-10 max-w-[1100px]">
        {homeClients.title}
      </Heading>
      <LogoGrid moreLabel={homeClients.moreLabel} lessLabel={homeClients.lessLabel} />
      <div className="mt-11 border-t-2 border-ink pt-10 tablet:mt-13">
        <Stats items={companyStats} />
      </div>
    </Section>
  );
}
