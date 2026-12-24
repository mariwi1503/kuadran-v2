import type { ServiceId } from "@/content/types";

/** Bagian belah ketupat yang terisi: penuh untuk konsultasi, satu kuadran untuk tiap aplikasi, inti untuk AI. */
const quadrants: Record<ServiceId, string> = {
  consultation: "M20 5l15 15-15 15L5 20z",
  desktop: "M19 5v14H5z",
  web: "M21 5v14h14z",
  mobile: "M19 35V21H5z",
  custom: "M21 35V21h14z",
  ai: "M20 11l9 9-9 9-9-9z",
};

interface ServiceIconProps {
  service: ServiceId;
  className?: string;
}

export function ServiceIcon({ service, className }: ServiceIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <path d="M20 1 39 20 20 39 1 20z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d={quadrants[service]} fill="currentColor" />
    </svg>
  );
}
