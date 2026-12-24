import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { aboutValues } from "@/content/about";

export function CompanyValues() {
  return (
    <Section tone="brandDark" spacing="spacious">
      <Heading className="max-w-225">{aboutValues.title}</Heading>
      <div className="mt-13 grid gap-x-10 gap-y-8 tablet:grid-cols-3">
        {aboutValues.items.map((item) => (
          <div key={item.title} className="border-t-2 border-white pt-6">
            {/* Mengecil di bawah 808px supaya "Menghubungkan" muat di kolomnya. */}
            <h3 className="font-heading text-[28px] leading-[1.25] font-medium tablet:text-[clamp(18px,2.6vw,21px)] desktop:text-[28px]">
              {item.title}
            </h3>
            <p className="mt-3.5 text-[19px]">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
