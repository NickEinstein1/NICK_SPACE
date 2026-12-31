import React, { useId } from "react";

interface NKLogoProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

export function NKLogo({
  size = 32,
  className = "",
  animated = false,
}: NKLogoProps) {
  const uid = useId().replace(/:/g, "");
  const hullId = `nk-hull-${uid}`;
  const noseId = `nk-nose-${uid}`;
  const plumeId = `nk-plume-${uid}`;
  const coreId = `nk-core-${uid}`;
  const glowId = `nk-glow-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 140"
      width={size}
      height={Math.round((size * 140) / 120)}
      className={className}
      role="img"
      aria-label="NK Rocket Logo"
    >
      <defs>
        <linearGradient id={hullId} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#dceaff" />
          <stop offset="100%" stopColor="#8bb7ea" />
        </linearGradient>
        <linearGradient id={noseId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1f2533" />
          <stop offset="100%" stopColor="#05070d" />
        </linearGradient>
        <linearGradient id={plumeId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="32%" stopColor="#63f5ff" />
          <stop offset="72%" stopColor="#ff8a3d" />
          <stop offset="100%" stopColor="#bb0000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={coreId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#a9f9ff" />
          <stop offset="100%" stopColor="#63f5ff" stopOpacity="0" />
        </linearGradient>
        <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Exhaust flame */}
      <g className={animated ? "nk-flame" : undefined}>
        <path
          d="M46 102 L60 137 L74 102 Z"
          fill={`url(#${plumeId})`}
          filter={animated ? `url(#${glowId})` : undefined}
        />
        <path d="M53 102 L60 124 L67 102 Z" fill={`url(#${coreId})`} />
      </g>

      {/* Left aerodynamic fin (Kenya red) */}
      <path
        d="M36 74 L14 99 L34 99 L38 89 Z"
        fill="#bb0000"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Right aerodynamic fin (Kenya green) */}
      <path
        d="M84 74 L106 99 L86 99 L82 89 Z"
        fill="#006600"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Nozzle base */}
      <path
        d="M44 96 L48 105 L72 105 L76 96 Z"
        fill="#151c2c"
        stroke="#9cc7ff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Main rocket fuselage */}
      <path
        d="M60 6 C41 25 34 49 34 78 L39 98 L81 98 L86 78 C86 49 79 25 60 6 Z"
        fill={`url(#${hullId})`}
        stroke="#081224"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Center stabilizer fin stripe */}
      <rect x="57.5" y="84" width="5" height="14" rx="2" fill="#0b0e18" />

      {/* Nose cone */}
      <path
        d="M60 6 C52 14.5 46.5 23.5 42.8 32.5 L77.2 32.5 C73.5 23.5 68 14.5 60 6 Z"
        fill={`url(#${noseId})`}
      />
      {/* Kenyan tri-band collar ring */}
      <rect x="42.2" y="32.5" width="35.6" height="2.4" fill="#ffffff" />
      <rect x="40.8" y="34.9" width="38.4" height="3.2" fill="#bb0000" />
      <rect x="39.8" y="38.1" width="40.4" height="2.2" fill="#ffffff" />
      <rect x="39" y="40.3" width="42" height="3" fill="#006600" />

      {/* Fuselage NK monogram emblem */}
      <rect
        x="38.5"
        y="48.5"
        width="43"
        height="32"
        rx="8"
        fill="#060d1f"
        stroke="#63f5ff"
        strokeWidth="2"
      />
      <text
        x="60"
        y="72.5"
        textAnchor="middle"
        fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
        fontSize="24"
        fontWeight="700"
        letterSpacing="-0.5"
        fill="#ffffff"
      >
        NK
      </text>

      {/* Subtle highlight specular along left hull */}
      <path
        d="M42 48 C40 60 40 73 43 87"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
