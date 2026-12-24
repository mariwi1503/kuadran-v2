import { ServiceIcon } from "@/components/shared/service-icon";
import { websitePackages } from "@/content/packages";
import { appServices, consultation } from "@/content/services";
import { formatPrice } from "@/lib/format-price";
import { ServiceLink } from "./service-link";

/** Susunan isi menu: dropdown di navbar lengkap, atau daftar di dalam menu ponsel dan tablet. */
const layouts = {
  dropdown: {
    consultation: "mb-2.5 p-4",
    app: "px-4 py-3",
    website: "mt-2 border-t border-line-panel px-4 py-3.5",
  },
  // Di tablet menjadi dua kolom, dengan Paket Website naik ke samping Konsultasi IT.
  mobile: {
    consultation: "mb-2.5 p-4",
    app: "py-2.5 tablet:order-2 tablet:px-4 tablet:py-3",
    website: "mt-2 py-2.5 tablet:order-1 tablet:mt-0 tablet:mb-2.5 tablet:px-4 tablet:py-3.5",
  },
} as const;

interface ServiceLinksProps {
  layout: keyof typeof layouts;
  pathname: string;
  onNavigate: () => void;
}

export function ServiceLinks({ layout, pathname, onNavigate }: ServiceLinksProps) {
  const classes = layouts[layout];
  const common = { pathname, onClick: onNavigate };

  return (
    <>
      <ServiceLink
        {...common}
        href={consultation.href}
        name={consultation.name}
        tagline={consultation.tagline}
        icon={<ServiceIcon service={consultation.id} />}
        isHighlighted
        className={classes.consultation}
      />
      {appServices.map((service) => (
        <ServiceLink
          key={service.id}
          {...common}
          href={service.href}
          name={service.name}
          tagline={service.tagline}
          icon={<ServiceIcon service={service.id} />}
          className={classes.app}
        />
      ))}
      <ServiceLink
        {...common}
        href={websitePackages.href}
        name={websitePackages.name}
        tagline={`Mulai ${formatPrice(websitePackages.startingPrice)}`}
        icon={<BrowserIcon />}
        className={classes.website}
      />
    </>
  );
}

function BrowserIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40">
      <path d="M4 8h32v24H4z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 8h32v7H4z" className="fill-brand" />
    </svg>
  );
}
