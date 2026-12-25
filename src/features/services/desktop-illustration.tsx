import { getContent } from "@/content/get-content";

const itemWidths = [110, 84, 128, 96, 70] as const;
const receiptLines = [40, 48, 30] as const;

const KEY_COLUMNS = 14;
const keys = Array.from({ length: KEY_COLUMNS * 3 }, (_, index) => ({
  x: 160 + (index % KEY_COLUMNS) * 20.2,
  y: 408 + Math.floor(index / KEY_COLUMNS) * 19,
  // Tombol Enter.
  isAccent: index === KEY_COLUMNS * 2 - 1,
}));

/** Aplikasi kasir di monitor dengan papan ketik, printer struk, dan pemindai barcode. */
export async function DesktopIllustration({ label }: { label: string }) {
  const { illustrations } = await getContent();
  const texts = illustrations.desktop;

  return (
    <svg role="img" aria-label={label} viewBox="0 0 640 510" className="block h-auto w-full">
      {/* Monitor */}
      <rect x="110" y="30" width="420" height="290" rx="14" className="fill-art-device" />
      <rect x="122" y="42" width="396" height="266" rx="4" className="fill-white" />
      <rect x="122" y="42" width="396" height="34" className="fill-brand" />
      <text x="138" y="65" fontSize="16" className="fill-white font-semibold">
        {texts.title}
      </text>
      {itemWidths.map((width, index) => (
        <g key={width} transform={`translate(0 ${index * 38})`}>
          <rect x="138" y="90" width="220" height="30" rx="6" className="fill-mist-light" />
          <rect x="148" y="99" width="12" height="12" rx="3" className="fill-ink" />
          <rect x="170" y="101" width={width} height="8" rx="4" className="fill-art-line" />
          <rect x="318" y="101" width="30" height="8" rx="4" className="fill-ink" />
        </g>
      ))}
      <rect x="374" y="90" width="128" height="96" rx="6" className="fill-graphite" />
      <text x="390" y="118" fontSize="15" className="fill-white font-medium">
        {texts.total}
      </text>
      <rect x="390" y="134" width="84" height="16" rx="4" className="fill-white" />
      <rect x="390" y="162" width="56" height="8" rx="4" className="fill-subtle" />
      <rect x="374" y="200" width="128" height="72" rx="6" className="fill-brand" />
      <text x="414" y="243" fontSize="18" className="fill-white font-semibold">
        {texts.pay}
      </text>
      <rect x="290" y="320" width="60" height="34" className="fill-art-gray" />
      <rect x="230" y="354" width="180" height="14" rx="7" className="fill-art-stand" />
      {/* Papan ketik */}
      <rect x="150" y="400" width="300" height="70" rx="8" className="fill-art-stand" />
      {keys.map(({ x, y, isAccent }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="16"
          height="15"
          rx="3"
          className={isAccent ? "fill-brand" : "fill-ink"}
        />
      ))}
      {/* Printer struk */}
      <rect x="480" y="392" width="126" height="96" rx="10" className="fill-art-plastic" />
      <rect x="496" y="404" width="94" height="10" rx="5" className="fill-ink" />
      <path d="M506 409V330h74v79z" className="fill-white" />
      <rect x="516" y="342" width="54" height="5" rx="2" className="fill-ink" />
      {receiptLines.map((width, index) => (
        <rect
          key={width}
          x="516"
          y={355 + index * 13}
          width={width}
          height="5"
          rx="2"
          className="fill-art-line"
        />
      ))}
      {/* Pemindai barcode */}
      <g transform="translate(36 380) rotate(-14)">
        <rect width="84" height="44" rx="12" className="fill-art-plastic" />
        <rect x="22" y="38" width="30" height="82" rx="10" className="fill-art-plastic" />
        <rect x="-6" y="8" width="12" height="28" rx="4" className="fill-brand" />
      </g>
    </svg>
  );
}
