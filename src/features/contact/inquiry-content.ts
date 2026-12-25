import type { Content } from "@/content/types";

/** Isi yang dipakai formulir, dalam bahasa halaman. */
export type InquiryContent = Pick<
  Content,
  "site" | "inquiryNeeds" | "inquiryFields" | "inquiryMessage" | "inquiryActions"
>;

/** Hanya bagian ini yang dikirim ke browser, bukan seluruh isi website. */
export function pickInquiryContent(content: Content): InquiryContent {
  const { site, inquiryNeeds, inquiryFields, inquiryMessage, inquiryActions } = content;
  return { site, inquiryNeeds, inquiryFields, inquiryMessage, inquiryActions };
}
