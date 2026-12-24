import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";

interface ServiceSignsProps {
  title: string;
  items: readonly string[];
}

/** Tanda-tanda bahwa layanan ini cocok untuk pengunjung. */
export function ServiceSigns({ title, items }: ServiceSignsProps) {
  return (
    <Section spacing="spacious">
      <Split aside={<Heading>{title}</Heading>}>
        <ul className="border-b border-line-strong">
          {items.map((item) => (
            <li
              key={item}
              className="border-t border-line-strong py-5 text-lead leading-[1.45] desktop:text-title"
            >
              {item}
            </li>
          ))}
        </ul>
      </Split>
    </Section>
  );
}
