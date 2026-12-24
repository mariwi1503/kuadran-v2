export function LogoFallback() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className="absolute top-[12%] right-[8%] h-[62%] max-w-[84%]"
    >
      <path d="M200 10 390 200H200v190L10 200z" className="fill-ink" />
      <path d="M212 212h178L212 390z" className="fill-brand-bright" />
    </svg>
  );
}
