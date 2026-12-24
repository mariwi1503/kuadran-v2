const priorities = [
  { label: "Mulai dari stok", width: 190, isUrgent: true },
  { label: "Lalu penjualan", width: 140, isUrgent: true },
  { label: "Aplikasi lama dipakai", width: 170, isUrgent: false },
] as const;

const phases = [
  { label: "Tahap 1", color: "fill-brand" },
  { label: "Tahap 2", color: "fill-ink" },
  { label: "Tahap 3", color: "fill-art-gray" },
] as const;

/** Contoh dokumen rekomendasi berisi prioritas dan anggaran per tahap. */
export function RecommendationIllustration({ label }: { label: string }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 640 510" className="block h-auto w-full">
      <rect x="110" y="20" width="420" height="470" rx="10" className="fill-white" />
      <rect x="110" y="20" width="420" height="70" rx="10" className="fill-ink" />
      <rect x="110" y="70" width="420" height="20" className="fill-ink" />
      <text x="136" y="64" fontSize="21" className="fill-white font-semibold">
        Rekomendasi untuk Anda
      </text>
      {priorities.map((item, index) => (
        <g key={item.label} transform={`translate(0 ${index * 78})`}>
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
            {item.label}
          </text>
          <rect x="200" y="154" width={item.width} height="8" rx="4" className="fill-art-line" />
        </g>
      ))}
      <text x="136" y="384" fontSize="16" className="fill-ink font-semibold">
        Perkiraan anggaran
      </text>
      <rect x="136" y="400" width="368" height="22" rx="6" className="fill-mist-light" />
      <rect x="136" y="400" width="150" height="22" rx="6" className="fill-brand" />
      <rect x="290" y="400" width="96" height="22" className="fill-ink" />
      <rect x="390" y="400" width="60" height="22" className="fill-art-gray" />
      {phases.map((phase, index) => (
        <g key={phase.label} transform={`translate(${index * 124} 0)`}>
          <rect x="136" y="442" width="12" height="12" rx="3" className={phase.color} />
          <text x="154" y="453" fontSize="14" className="fill-muted font-medium">
            {phase.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
