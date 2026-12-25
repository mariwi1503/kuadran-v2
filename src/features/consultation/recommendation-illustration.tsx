import { getContent } from "@/content/get-content";

const priorities = [
  { width: 190, isUrgent: true },
  { width: 140, isUrgent: true },
  { width: 170, isUrgent: false },
] as const;

const phaseColors = ["fill-brand", "fill-ink", "fill-art-gray"] as const;

/** Contoh dokumen rekomendasi berisi prioritas dan anggaran per tahap. */
export async function RecommendationIllustration({ label }: { label: string }) {
  const { illustrations } = await getContent();
  const texts = illustrations.recommendation;

  return (
    <svg role="img" aria-label={label} viewBox="0 0 640 510" className="block h-auto w-full">
      <rect x="110" y="20" width="420" height="470" rx="10" className="fill-white" />
      <rect x="110" y="20" width="420" height="70" rx="10" className="fill-ink" />
      <rect x="110" y="70" width="420" height="20" className="fill-ink" />
      <text x="136" y="64" fontSize="21" className="fill-white font-semibold">
        {texts.title}
      </text>
      {priorities.map((item, index) => (
        <g key={item.width} transform={`translate(0 ${index * 78})`}>
          <rect x="136" y="116" width="368" height="62" rx="8" className="fill-mist-light" />
          <rect
            x="150"
            y="130"
            width="34"
            height="34"
            rx="6"
            className={item.isUrgent ? "fill-brand" : "fill-ink"}
          />
          <text x="200" y="143" fontSize="17" className="fill-ink font-semibold">
            {texts.priorities[index]}
          </text>
          <rect x="200" y="154" width={item.width} height="8" rx="4" className="fill-art-line" />
        </g>
      ))}
      <text x="136" y="384" fontSize="16" className="fill-ink font-semibold">
        {texts.budget}
      </text>
      <rect x="136" y="400" width="368" height="22" rx="6" className="fill-mist-light" />
      <rect x="136" y="400" width="150" height="22" rx="6" className="fill-brand" />
      <rect x="290" y="400" width="96" height="22" className="fill-ink" />
      <rect x="390" y="400" width="60" height="22" className="fill-art-gray" />
      {phaseColors.map((color, index) => (
        <g key={color} transform={`translate(${index * 124} 0)`}>
          <rect x="136" y="442" width="12" height="12" rx="3" className={color} />
          <text x="154" y="453" fontSize="14" className="fill-muted font-medium">
            {texts.phases[index]}
          </text>
        </g>
      ))}
    </svg>
  );
}
