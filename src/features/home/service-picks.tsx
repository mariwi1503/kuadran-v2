import Link from "next/link";
import { ServiceIcon } from "@/components/shared/service-icon";
import type { Content } from "@/content/types";
import { cn } from "@/lib/cn";

interface ServicePicksProps {
  services: Content["appServices"];
  label: string;
  highlightedIndex: number | null;
  onChoose: (index: number) => void;
  onRelease: () => void;
}

export function ServicePicks({
  services,
  label,
  highlightedIndex,
  onChoose,
  onRelease,
}: ServicePicksProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="relative z-2 grid grid-cols-2 bg-graphite text-white tablet:grid-cols-4"
    >
      {services.map((service, index) => (
        <Link
          key={service.id}
          href={service.href}
          onMouseEnter={() => onChoose(index)}
          onFocus={() => onChoose(index)}
          onMouseLeave={onRelease}
          onBlur={onRelease}
          className={cn(
            "flex min-h-18 items-center gap-2.5 px-3 py-3 transition-colors duration-250 tablet:min-h-21 tablet:gap-3 tablet:px-4 desktop:min-h-27 desktop:gap-4 desktop:px-6 desktop:py-4.5",
            highlightedIndex === index && "bg-brand",
          )}
        >
          <ServiceIcon
            service={service.id}
            className="size-7 flex-none tablet:size-7.5 desktop:size-9"
          />
          <span className="flex flex-col">
            <span className="text-body leading-[1.3] font-semibold tablet:text-base desktop:text-body">
              {service.name}
            </span>
            <span className="hidden text-note leading-[1.4] desktop:block">{service.tagline}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
