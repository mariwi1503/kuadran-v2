import type { Content } from "@/content/types";

/** Isi tanya jawab otomatis. Dikirim dari layout dalam bahasa halaman. */
export type AssistantContent = Pick<
  Content,
  "assistant" | "assistantMenu" | "assistantTopics" | "site"
>;
