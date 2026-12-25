import type { Content } from "@/content/types";

/** Isi yang dipakai navbar dan menunya. Dikirim dari layout dalam bahasa halaman. */
export type NavigationContent = Pick<
  Content,
  "site" | "navigation" | "consultation" | "appServices" | "websitePackages"
>;
