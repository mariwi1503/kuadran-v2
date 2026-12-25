import Link from "next/link";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";
import { ConsultationCard } from "./consultation-card";

export async function ServicesOverview() {
  const { appServices, homeServices } = await getContent();
  return (
    <Section tone="graphite">
      <Heading className="max-w-[900px]">{homeServices.title}</Heading>
      <p className="mt-4.5 max-w-160 text-lead text-soft-dark">{homeServices.description}</p>
      <div className="mt-14 grid gap-x-18 gap-y-10 desktop:grid-cols-[5fr_6fr]">
        <ConsultationCard />
        <div className="border-b border-line-dark">
          {appServices.map((service) => {
            const { description, examples } = homeServices.apps[service.id];
            return (
              <div key={service.id} className="border-t border-line-dark py-6.25">
                <h3 className="text-title-lg leading-[1.25] font-semibold">
                  <Link
                    href={service.href}
                    className="underline decoration-1 underline-offset-[6px]"
                  >
                    {service.name}
                  </Link>
                </h3>
                <p className="mt-1.5 text-body leading-[1.6]">{description}</p>
                <p className="mt-0.5 text-muted-dark">{examples}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
