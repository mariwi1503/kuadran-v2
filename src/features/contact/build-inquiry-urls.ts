import { inquiryMessage } from "@/content/inquiry";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp-url";

/** Menyusun isian formulir menjadi satu pesan, lalu membuat tautan untuk tiap saluran. */
export function buildInquiryUrls(form: FormData) {
  const read = (name: string) => String(form.get(name) ?? "").trim();
  const details = [
    ["Nama", read("name")],
    ["Perusahaan", read("company")],
    ["WhatsApp", read("whatsapp")],
    ["Kebutuhan", read("need")],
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
