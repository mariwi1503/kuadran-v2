import { getContent } from "@/content/get-content";

/** Percakapan dengan asisten yang menjawab dari laporan stok. */
export async function AiIllustration({ label }: { label: string }) {
  const { illustrations } = await getContent();
  const texts = illustrations.ai;

  return (
    <svg role="img" aria-label={label} viewBox="0 0 640 490" className="block h-auto w-full">
      <rect x="10" y="20" width="440" height="450" rx="14" className="fill-art-device" />
      <rect x="20" y="78" width="420" height="382" rx="6" className="fill-white" />
      <path d="M46 34l15 15-15 15-15-15z" className="fill-brand" />
      <text x="74" y="56" fontSize="19" className="fill-white font-semibold">
        {texts.title}
      </text>

      <rect x="158" y="104" width="258" height="56" rx="10" className="fill-mist-light" />
      <text x="178" y="139" fontSize="19" className="fill-ink font-medium">
        {texts.question}
      </text>

      <rect x="44" y="184" width="300" height="104" rx="10" className="fill-brand" />
      <text x="64" y="222" fontSize="19" className="fill-white font-semibold">
        {texts.answer}
      </text>
      <text x="64" y="258" fontSize="16" className="fill-white font-medium">
        {texts.source}
      </text>

      <rect x="44" y="312" width="220" height="12" rx="6" className="fill-art-line" />
      <rect x="44" y="336" width="160" height="12" rx="6" className="fill-art-line" />
      <rect
        x="44"
        y="392"
        width="372"
        height="46"
        rx="8"
        fill="none"
        strokeWidth="2"
        className="stroke-art-line"
      />
      <rect x="376" y="400" width="32" height="30" rx="6" className="fill-ink" />

      <path d="M344 236h122" fill="none" strokeWidth="4" className="stroke-art-gray" />
      <rect
        x="430"
        y="170"
        width="200"
        height="250"
        rx="10"
        strokeWidth="2"
        className="fill-white stroke-art-line"
      />
      <text x="450" y="206" fontSize="18" className="fill-ink font-semibold">
        {texts.report}
      </text>
      {[230, 264, 298, 332, 366].map((y, index) => (
        <g key={y}>
          {index === 2 && (
            <rect x="440" y={y - 9} width="180" height="32" rx="5" className="fill-brand" />
          )}
          <rect
            x="450"
            y={y}
            width={index % 2 ? 76 : 96}
            height="13"
            rx="6"
            className={index === 2 ? "fill-white" : "fill-art-line"}
          />
          <rect
            x="574"
            y={y}
            width="36"
            height="13"
            rx="6"
            className={index === 2 ? "fill-white" : "fill-art-gray"}
          />
        </g>
      ))}
    </svg>
  );
}
