import { WebScreen } from "./web-screen";

/** Halaman yang sama di komputer, tablet, dan ponsel. */
export function WebIllustration({ label }: { label: string }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 640 520" className="block h-auto w-full">
      <rect x="20" y="40" width="470" height="310" rx="14" className="fill-art-device" />
      <WebScreen x={34} y={54} width={442} height={282} barHeight={30} columns={3} />
      <rect x="200" y="350" width="110" height="34" className="fill-art-gray" />
      <rect x="150" y="384" width="210" height="14" rx="7" className="fill-art-stand" />
      <rect x="384" y="190" width="176" height="250" rx="14" className="fill-art-device" />
      <WebScreen x={394} y={200} width={156} height={230} barHeight={24} columns={2} />
      <rect x="530" y="300" width="94" height="196" rx="16" className="fill-art-device" />
      <WebScreen x={537} y={310} width={80} height={176} barHeight={18} columns={1} />
    </svg>
  );
}
