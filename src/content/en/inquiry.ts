import { websitePackages } from "./packages";
import { appServices } from "./services";

export const undecidedNeed = "Not sure yet, I'd like advice";

export const inquiryNeeds = [
  undecidedNeed,
  ...appServices.map((service) => service.name),
  websitePackages.name,
] as const;

export const inquiryIntro = {
  title: "Start with a free consultation",
  description:
    "Tell us what you need. We'll outline a solution, a timeline, and the cost, with no obligation to continue.",
} as const;

export const inquiryFields = {
  name: "Name",
  company: "Company",
  whatsapp: "WhatsApp number",
  need: "What you need",
  message: "Tell us about your needs",
} as const;

export const inquiryMessage = {
  greeting: "Hello Kuadran, I'd like a consultation.",
  subject: "Consultation request",
  labels: { name: "Name", company: "Company", whatsapp: "WhatsApp", need: "Need" },
} as const;

export const inquiryActions = {
  whatsapp: "Send via WhatsApp",
  email: "Send via email",
  ready: "Your message is ready. If it hasn't opened yet,",
  retryWhatsapp: "open WhatsApp",
  retryEmail: "send it to",
} as const;
