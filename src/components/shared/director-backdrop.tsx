/**
 * Lanjutan bentuk merah di belakang foto direktur, yang terpotong di tepi kanan berkasnya.
 * Koordinatnya sama dengan piksel foto (1100 x 1533) dan mulai 3px sebelum tepinya,
 * supaya sambungannya tidak terlihat.
 */
export function DirectorBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="1097 0 679 1533"
      className="absolute top-0 left-[99.73%] hidden h-full w-[61.73%] text-brand-dark desktop:block"
    >
      <path
        fill="currentColor"
        d="M1097 83A258 258 0 0 1 1148 123L1700 675A258 258 0 0 1 1700 1039L1206 1533H1097Z"
      />
      <path stroke="#fff" strokeOpacity="0.88" strokeWidth="5.5" d="M1097 172.5L1147 122.5" />
    </svg>
  );
}
