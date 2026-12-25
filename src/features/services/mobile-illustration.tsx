import { getContent } from "@/content/get-content";

const barcode = [5, 8, 4, 9, 5, 7, 4, 8, 6, 5] as const;

/** Layar pemindaian barang dan rute, dengan notifikasi tugas baru. */
export async function MobileIllustration({ label }: { label: string }) {
  const { illustrations } = await getContent();
  const texts = illustrations.mobile;

  return (
    <svg role="img" aria-label={label} viewBox="0 0 640 540" className="block h-auto w-full">
      {/* Ponsel pemindai */}
      <g transform="translate(60 50)">
        <rect width="230" height="440" rx="30" className="fill-art-device" />
        <rect x="9" y="9" width="212" height="422" rx="22" className="fill-white" />
        <rect x="9" y="9" width="212" height="80" rx="22" className="fill-brand" />
        <rect x="9" y="60" width="212" height="29" className="fill-brand" />
        <text x="27" y="58" fontSize="17" className="fill-white font-semibold">
          {texts.scan}
        </text>
        <rect x="35" y="120" width="160" height="160" rx="10" className="fill-mist-light" />
        {barcode.map((width, index) => (
          <rect
            key={index}
            x={55 + index * 13}
            y="145"
            width={width}
            height="110"
            className="fill-ink"
          />
        ))}
        <path
          d="M35 150v-30h30M165 120h30v30M195 250v30h-30M65 280H35v-30"
          fill="none"
          strokeWidth="6"
          className="stroke-brand"
        />
        <rect x="27" y="310" width="176" height="48" rx="8" className="fill-ink" />
        <text x="80" y="340" fontSize="15" className="fill-white font-semibold">
          {texts.save}
        </text>
      </g>
      {/* Ponsel peta */}
      <g transform="translate(340 90)">
        <rect width="230" height="430" rx="30" className="fill-art-device" />
        <rect x="9" y="9" width="212" height="412" rx="22" className="fill-white" />
        <rect x="9" y="9" width="212" height="250" rx="22" className="fill-mist-dark" />
        <rect x="9" y="200" width="212" height="60" className="fill-mist-dark" />
        <path
          d="M9 95h212M75 9v250M155 9v250M9 185h212"
          fill="none"
          strokeWidth="11"
          className="stroke-white"
        />
        <path
          d="M42 225V140h73V62h66"
          fill="none"
          strokeWidth="7"
          strokeLinejoin="round"
          className="stroke-brand"
        />
        <circle cx="42" cy="225" r="10" className="fill-ink" />
        <circle cx="181" cy="62" r="13" className="fill-brand" />
        <text x="27" y="298" fontSize="17" className="fill-ink font-semibold">
          {texts.route}
        </text>
        <rect x="27" y="314" width="120" height="8" rx="4" className="fill-art-line" />
        <rect x="27" y="340" width="176" height="52" rx="8" className="fill-mist-light" />
        <rect x="39" y="352" width="28" height="28" rx="6" className="fill-brand" />
        <rect x="79" y="362" width="96" height="8" rx="4" className="fill-art-line" />
      </g>
      {/* Notifikasi */}
      <rect x="250" y="20" width="330" height="76" rx="14" className="fill-white" />
      <rect x="268" y="38" width="40" height="40" rx="8" className="fill-brand" />
      <text x="324" y="56" fontSize="17" className="fill-ink font-semibold">
        {texts.notification}
      </text>
      <rect x="324" y="68" width="170" height="8" rx="4" className="fill-art-line" />
    </svg>
  );
}
