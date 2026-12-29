export default function BackgroundWaves({ variant = 'hero' }: { variant?: 'hero' | 'section' }) {
  const ribbonOffsets = variant === 'hero'
    ? [0, 7, 14, 21, 28, 35, 42, 49, 56, 63]
    : [0, 14];

  return (
    <svg
      className={`zi-bg-waves zi-bg-waves--${variant}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Top sweeping Navy ribbon */}
      {ribbonOffsets.map((offset, idx) => (
        <path
          key={`navy-${idx}`}
          d={`M -60 ${240 + offset * 0.9} C 320 ${120 + offset * 0.4}, 680 ${380 - offset * 0.6}, 1080 ${210 + offset * 0.5} S 1380 ${70 + offset}, 1520 ${140 + offset * 0.8}`}
          fill="none"
          stroke="rgba(22, 40, 76, 0.14)"
          strokeWidth={variant === 'hero' ? '1' : '1.4'}
        />
      ))}

      {/* Lower sweeping Amber ribbon */}
      {ribbonOffsets.map((offset, idx) => (
        <path
          key={`amber-${idx}`}
          d={`M -80 ${740 - offset * 0.7} C 280 ${640 + offset * 0.5}, 720 ${860 - offset * 0.8}, 1120 ${680 + offset * 0.4} S 1360 ${440 - offset * 0.9}, 1520 ${520 - offset * 0.6}`}
          fill="none"
          stroke="rgba(255, 181, 71, 0.28)"
          strokeWidth={variant === 'hero' ? '1' : '1.4'}
        />
      ))}
    </svg>
  );
}
