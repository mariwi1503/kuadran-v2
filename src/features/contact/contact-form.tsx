"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { inquiryActions, inquiryNeeds } from "@/content/inquiry";
import type { InquiryNeed } from "@/content/inquiry";
import { site } from "@/content/site";
import { buildInquiryUrls } from "./build-inquiry-urls";
import type { InquiryChannel } from "./build-inquiry-urls";

interface ContactFormProps {
  defaultNeed: InquiryNeed;
  /** Tulisan yang lebih rinci untuk pilihan awal, misalnya "Paket Website Lite". */
  defaultNeedLabel?: string;
}

export function ContactForm({ defaultNeed, defaultNeedLabel = defaultNeed }: ContactFormProps) {
  const [sent, setSent] = useState<{ channel: InquiryChannel; url: string } | null>(null);
  const needs = [defaultNeedLabel, ...inquiryNeeds.filter((need) => need !== defaultNeed)];

  // Isian belum dikirim ke server: pengunjung mengirimnya sendiri dari WhatsApp atau email.
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { submitter } = event.nativeEvent;
    const isEmail = submitter instanceof HTMLButtonElement && submitter.value === "email";
    const channel = isEmail ? "email" : "whatsapp";
    const url = buildInquiryUrls(new FormData(event.currentTarget))[channel];

    if (channel === "email") window.location.assign(url);
    else window.open(url, "_blank", "noopener");
    setSent({ channel, url });
  };

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => setSent(null)}
      className="grid gap-5 rounded-sm bg-white px-5 py-6 text-ink tablet:p-9"
    >
      <div className="grid gap-5 tablet:grid-cols-2">
        <Input id="contact-name" name="name" label="Nama" autoComplete="name" required />
        <Input id="contact-company" name="company" label="Perusahaan" autoComplete="organization" />
      </div>
      <Input
        id="contact-whatsapp"
        name="whatsapp"
        type="tel"
        label="Nomor WhatsApp"
        autoComplete="tel"
        required
      />
      {/* key: memilih paket lain mengembalikan pilihan ke paket itu. */}
      <Select
        key={defaultNeedLabel}
        id="contact-need"
        name="need"
        label="Yang Anda butuhkan"
        options={needs}
      />
      <Textarea id="contact-message" name="message" label="Ceritakan kebutuhan Anda" rows={4} />
      <div className="grid gap-3 tablet:grid-cols-2">
        <Button type="submit" value="whatsapp">
          {inquiryActions.whatsapp}
        </Button>
        <Button type="submit" value="email" variant="outline">
          {inquiryActions.email}
        </Button>
      </div>
      <div role="status" className={sent ? undefined : "sr-only"}>
        {sent && (
          <p className="bg-mist p-4 text-base">
            {inquiryActions.ready}{" "}
            <a
              href={sent.url}
              target={sent.channel === "whatsapp" ? "_blank" : undefined}
              rel="noopener"
              className="font-semibold underline underline-offset-4"
            >
              {sent.channel === "whatsapp"
                ? inquiryActions.retryWhatsapp
                : `${inquiryActions.retryEmail} ${site.inquiryEmail}`}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
