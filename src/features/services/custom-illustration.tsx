const steps = [
  { title: "Permintaan", note: "diisi oleh staf", x: 40, y: 20 },
  { title: "Cek anggaran", note: "otomatis oleh sistem", x: 40, y: 210 },
  { title: "Persetujuan", note: "oleh manajer", x: 370, y: 210, isDecision: true },
  { title: "Pembelian", note: "diteruskan ke vendor", x: 40, y: 386 },
  { title: "Laporan", note: "tercatat otomatis", x: 370, y: 386 },
];

/** Contoh alur pengadaan dari permintaan sampai laporan. */
export function CustomIllustration({ label }: { label: string }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 640 490" className="block h-auto w-full">
      <path
        d="M155 104v106M485 294v46H155v46M270 252h100M270 428h100"
        fill="none"
        strokeWidth="4"
        className="stroke-art-gray"
      />
      <path d="M360 243l14 9-14 9zM360 419l14 9-14 9z" className="fill-art-gray" />
      {steps.map(({ title, note, x, y, isDecision }) => (
        <g key={title} transform={`translate(${x} ${y})`}>
          <rect
            width="230"
            height="84"
            rx="8"
            className={isDecision ? "fill-brand" : "fill-white"}
          />
          <text
            x="20"
            y="38"
            fontSize="18"
            className={isDecision ? "fill-white font-semibold" : "fill-ink font-semibold"}
          >
            {title}
          </text>
          <text
            x="20"
            y="62"
            fontSize="14"
            className={isDecision ? "fill-white font-medium" : "fill-muted font-medium"}
          >
            {note}
          </text>
        </g>
      ))}
    </svg>
  );
}
