import { useEffect, useId, useRef } from "react";
import { ServiceIcon } from "@/components/shared/service-icon";
import type { AssistantTopicId } from "@/content/id/assistant";
import { cn } from "@/lib/cn";
import { whatsappUrl } from "@/lib/whatsapp-url";
import type { AssistantContent } from "./assistant-content";
import { AssistantMessage } from "./assistant-message";
import { PhoneIcon } from "./phone-icon";

interface AssistantPanelProps {
  content: AssistantContent;
  id: string;
  /** Pertanyaan yang sudah dipilih, dari yang paling awal. */
  history: readonly AssistantTopicId[];
  onAsk: (topic: AssistantTopicId) => void;
  onReset: () => void;
  /** Robot 3D berdiri di kiri kepala panel. Kalau tidak bisa tampil, diganti ikon. */
  hasRobot: boolean;
}

export function AssistantPanel({
  content,
  id,
  history,
  onAsk,
  onReset,
  hasRobot,
}: AssistantPanelProps) {
  const { assistant, assistantMenu, assistantTopics, site } = content;
  const titleId = useId();
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastQuestionRef = useRef<HTMLDivElement>(null);
  const firstOptionRef = useRef<HTMLButtonElement>(null);

  const lastTopicId = history.at(-1);
  const lastTopic = lastTopicId && assistantTopics[lastTopicId];
  const options = lastTopic ? lastTopic.next : assistantMenu;
  const adminUrl = whatsappUrl(
    site.whatsapp,
    lastTopic && lastTopicId !== "other"
      ? assistant.adminMessageAbout.replace("{question}", lastTopic.question)
      : assistant.adminMessage,
  );

  // Pilihan yang baru diklik sudah hilang, jadi fokus dipindah ke pilihan berikutnya.
  useEffect(() => {
    firstOptionRef.current?.focus({ preventScroll: true });
    scrollRef.current?.scrollTo({ top: (lastQuestionRef.current?.offsetTop ?? 0) - 16 });
  }, [history.length]);

  // Latarnya gelap supaya jendela ini beda dari halaman yang kebanyakan putih dan abu-abu.
  return (
    <div
      id={id}
      role="dialog"
      aria-labelledby={titleId}
      className="fixed inset-x-4 bottom-23 z-20 flex h-[min(560px,calc(100dvh-148px))] flex-col border border-t-3 border-line-dark border-t-brand bg-graphite text-white scheme-dark tablet:right-6 tablet:bottom-25 tablet:left-auto tablet:w-96"
    >
      <div
        className={cn("flex h-18 flex-none items-center gap-3 bg-ink px-4", hasRobot && "pl-25")}
      >
        {!hasRobot && (
          <ServiceIcon service="consultation" className="size-8 flex-none text-brand-bright" />
        )}
        <div className="leading-[1.35]">
          <h2 id={titleId} className="text-lead leading-[1.35] font-semibold">
            {assistant.name}
          </h2>
          <p className="text-note leading-[1.35] text-muted-dark">{assistant.note}</p>
        </div>
      </div>

      <div ref={scrollRef} className="relative flex-1 overflow-y-auto overscroll-contain p-4">
        <div role="log" aria-label={assistant.logLabel} className="grid gap-2.5">
          <AssistantMessage value={assistant.greeting} />
          {history.map((topicId, index) => {
            const { question, answer, needsAdmin } = assistantTopics[topicId];
            const isLast = index === history.length - 1;
            return (
              // Pertanyaan yang sama bisa dipilih lagi, jadi urutannya ikut menjadi kunci.
              <div
                key={`${index}-${topicId}`}
                ref={isLast ? lastQuestionRef : undefined}
                className="grid gap-2.5 pt-1.5"
              >
                <AssistantMessage value={question} userLabel={assistant.userLabel} />
                {answer.map((value, part) => (
                  <AssistantMessage key={part} value={value} />
                ))}
                {needsAdmin && isLast && (
                  <a
                    href={adminUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 justify-self-start rounded-sm bg-brand px-4 text-note font-semibold text-white no-underline"
                  >
                    <PhoneIcon className="size-5 flex-none" />
                    {assistant.adminAction}
                  </a>
                )}
              </div>
            );
          })}
        </div>
        <div
          role="group"
          aria-label={assistant.optionsLabel}
          className="mt-4 flex flex-col items-start gap-2"
        >
          {options.map((topicId, index) => (
            <button
              key={topicId}
              ref={index === 0 ? firstOptionRef : undefined}
              type="button"
              onClick={() => onAsk(topicId)}
              className="min-h-11 rounded-sm bg-mist px-3.5 py-2 text-left text-note leading-[1.4] font-medium text-ink hover:bg-white"
            >
              {assistantTopics[topicId].question}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line-dark px-4 py-2 text-note font-semibold">
        <button
          type="button"
          onClick={onReset}
          disabled={!history.length}
          className="min-h-11 disabled:cursor-default disabled:text-muted-dark/60"
        >
          {assistant.menuLabel}
        </button>
        <a
          href={adminUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 no-underline"
        >
          <PhoneIcon className="size-5 flex-none" />
          {assistant.adminLabel}
        </a>
      </div>
    </div>
  );
}
