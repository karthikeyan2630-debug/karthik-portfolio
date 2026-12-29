export default function BackgroundArtwork() {
  const wavePaths = Array.from({ length: 14 }, (_, i) => {
    const offset = i * 14;
    const yStart = 210 + offset * 0.55;
    const c1y = 60 + offset * 1.1;
    const c2y = 420 - offset * 0.65;
    const yEnd = 140 + offset * 0.9;
    return `M -60 ${yStart} C 360 ${c1y}, 860 ${c2y}, 1520 ${yEnd}`;
  });

  const lowerWavePaths = Array.from({ length: 10 }, (_, i) => {
    const offset = i * 16;
    const yStart = 640 + offset * 0.45;
    const c1y = 820 - offset * 0.9;
    const c2y = 540 + offset * 0.7;
    const yEnd = 740 - offset * 0.5;
    return `M -40 ${yStart} C 420 ${c1y}, 940 ${c2y}, 1520 ${yEnd}`;
  });

  return (
    <div className="zi-bg-art" aria-hidden="true">
      <svg
        className="zi-bg-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g opacity="0.22">
          {wavePaths.map((d, idx) => (
            <path
              key={`top-${idx}`}
              d={d}
              stroke={idx % 3 === 0 ? '#FFB547' : '#16284C'}
              strokeWidth={idx % 4 === 0 ? '1.35' : '0.85'}
            />
          ))}
        </g>
        <g opacity="0.2">
          {lowerWavePaths.map((d, idx) => (
            <path
              key={`bot-${idx}`}
              d={d}
              stroke={idx % 2 === 0 ? '#FFB547' : '#16284C'}
              strokeWidth="0.9"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
