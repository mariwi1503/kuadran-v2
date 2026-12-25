import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";
import { TeamBox } from "./team-box";
import { TeamConnector } from "./team-connector";

const rowClasses =
  "mt-2.5 grid gap-2.5 tablet:mt-0 tablet:grid-cols-4 tablet:gap-x-6 tablet:gap-y-0";
/** Selebar satu dari empat kolom, dengan jarak antarkolom 24px. */
const columnClasses = "tablet:w-[calc(25%-18px)]";

export async function TeamStructure() {
  const { aboutTeam } = await getContent();
  const { title, description, board, lead, divisions, units } = aboutTeam;

  return (
    <Section id="tim" tone="graphite" spacing="spacious">
      <Heading className="max-w-225">{title}</Heading>
      <p className="mt-4.5 mb-12 max-w-160 text-lead text-soft-dark">{description}</p>

      <div className={`mx-auto ${columnClasses}`}>
        <TeamBox>{board}</TeamBox>
      </div>
      <TeamConnector />
      <TeamConnector direction="across" />
      <ul className={rowClasses}>
        {/* Di smartphone bagian ini turun ke bawah, tepat di atas tim yang dibawahinya. */}
        <li className="order-1 tablet:order-none">
          <TeamConnector />
          <TeamBox tone="brand">{lead}</TeamBox>
        </li>
        {divisions.map((division) => (
          <li key={division}>
            <TeamConnector />
            <TeamBox>{division}</TeamBox>
          </li>
        ))}
      </ul>

      <div className="mt-2.5 border-l-3 border-brand pl-5 tablet:mt-0 tablet:border-l-0 tablet:pl-0">
        <div className={columnClasses}>
          <TeamConnector />
        </div>
        <TeamConnector direction="across" />
        <ul className={rowClasses}>
          {units.map((unit) => (
            <li key={unit}>
              <TeamConnector />
              <TeamBox tone="dark">{unit}</TeamBox>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
