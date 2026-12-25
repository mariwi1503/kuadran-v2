import { whatsappUrl } from "@/lib/whatsapp-url";
import type { InquiryContent } from "./inquiry-content";

/** Menyusun isian formulir menjadi satu pesan, lalu membuat tautan untuk tiap saluran. */
export function buildInquiryUrls(form: FormData, { site, inquiryMessage }: InquiryContent) {
  const { labels } = inquiryMessage;
  const read = (name: string) => String(form.get(name) ?? "").trim();
  const details = [
    [labels.name, read("name")],
    [labels.company, read("company")],
    [labels.whatsapp, read("whatsapp")],
    [labels.need, read("need")],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  const message = [inquiryMessage.greeting, "", ...details, "", read("message")].join("\n").trim();
  const subject = `${inquiryMessage.subject}: ${read("need")}`;

  return {
    whatsapp: whatsappUrl(site.whatsapp, message),
    email: `mailto:${site.inquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
  };
}

export type InquiryChannel = keyof ReturnType<typeof buildInquiryUrls>;
