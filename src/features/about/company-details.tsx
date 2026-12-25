import { DetailList } from "@/components/shared/detail-list";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { getContent } from "@/content/get-content";

export async function CompanyDetails() {
  const { companyDetails } = await getContent();
  return (
    <Section tone="mist" spacing="spacious">
      <Split aside={<Heading>{companyDetails.title}</Heading>}>
        <DetailList items={companyDetails.items} />
      </Split>
    </Section>
  );
}
