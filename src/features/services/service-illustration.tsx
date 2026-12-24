import type { ServiceId } from "@/content/types";
import { AiIllustration } from "./ai-illustration";
import { CustomIllustration } from "./custom-illustration";
import { DesktopIllustration } from "./desktop-illustration";
import { MobileIllustration } from "./mobile-illustration";
import { WebIllustration } from "./web-illustration";

const illustrations = {
  desktop: DesktopIllustration,
  web: WebIllustration,
  mobile: MobileIllustration,
  custom: CustomIllustration,
  ai: AiIllustration,
} as const;

interface ServiceIllustrationProps {
  service: Exclude<ServiceId, "consultation">;
  label: string;
}

export function ServiceIllustration({ service, label }: ServiceIllustrationProps) {
  const Illustration = illustrations[service];
  return <Illustration label={label} />;
}
