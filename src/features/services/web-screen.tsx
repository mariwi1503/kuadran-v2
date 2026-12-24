interface WebScreenProps {
  x: number;
  y: number;
  width: number;
  height: number;
  barHeight: number;
  columns: number;
}

const GAP = 8;

/** Satu halaman yang sama, dengan jumlah kolom menurut lebar layarnya. */
export function WebScreen({ x, y, width, height, barHeight, columns }: WebScreenProps) {
  const bannerHeight = height * 0.26;
  const cardsTop = barHeight + 12 + bannerHeight + 10;
  const cardWidth = (width - 20 - GAP * (columns - 1)) / columns;
  const cardHeight = Math.min(height * 0.3, cardWidth * 0.8);

  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height={height} rx="4" className="fill-white" />
      <rect width={width} height={barHeight} className="fill-brand" />
      <rect
        x="10"
        y={barHeight / 2 - 3}
        width={width * 0.3}
        height="6"
        rx="3"
        className="fill-white"
      />
      <g transform={`translate(10 ${barHeight + 12})`}>
        <rect width={width - 20} height={bannerHeight} rx="4" className="fill-mist-light" />
        <rect x="10" y="12" width={(width - 40) * 0.6} height="8" rx="4" className="fill-ink" />
        <rect
          x="10"
          y="28"
          width={(width - 40) * 0.4}
          height="6"
          rx="3"
          className="fill-art-line"
        />
      </g>
      {Array.from({ length: columns }, (_, index) => (
        <g key={index} transform={`translate(${10 + index * (cardWidth + GAP)} ${cardsTop})`}>
          <rect width={cardWidth} height={cardHeight} rx="4" className="fill-mist-light" />
          <rect
            x="8"
            y="8"
            width="20"
            height={Math.min(20, cardHeight * 0.4)}
            rx="3"
            className={index === 0 ? "fill-brand" : "fill-ink"}
          />
        </g>
      ))}
    </g>
  );
}
