import { useId, type ReactNode } from 'react';
import type { InkTone } from '../types/tea';

interface BrushProgressRingProps {
  progress: number;
  tone?: InkTone;
  smooth?: boolean;
  rippleKey?: number;
  className?: string;
  children?: ReactNode;
}

const RING_VIEWBOX = 248;
const RING_CENTER = 124;
const RING_RADIUS = 90;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const RING_TONES: Record<InkTone, { primary: string; streak: string }> = {
  moss: { primary: '#5E7058', streak: '#F7F2E7' },
  ink: { primary: '#2B2722', streak: '#F7F2E7' },
  ochre: { primary: '#A45F40', streak: '#FBF4E8' },
};

const COMPASS_TICKS = Array.from({ length: 24 }, (_, index) => {
  const angle = ((index * 15 - 90) * Math.PI) / 180;
  const major = index % 6 === 0;
  const inner = 108.4;
  const outer = major ? 115.2 : 112.4;
  return {
    id: index,
    major,
    x1: RING_CENTER + inner * Math.cos(angle),
    y1: RING_CENTER + inner * Math.sin(angle),
    x2: RING_CENTER + outer * Math.cos(angle),
    y2: RING_CENTER + outer * Math.sin(angle),
  };
});

export default function BrushProgressRing({
  progress,
  tone = 'moss',
  smooth = false,
  rippleKey = 0,
  className = 'w-53 @2xl:w-64',
  children,
}: BrushProgressRingProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const maskId = `mugi-mask-${uid}`;
  const inkFilterId = `mugi-ink-${uid}`;
  const bleedFilterId = `mugi-bleed-${uid}`;

  const clamped = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  const dashOffset = RING_CIRCUMFERENCE * (1 - clamped);
  const palette = RING_TONES[tone];
  const visible = clamped > 0.001;

  const beadAngle = ((-90 + 360 * clamped) * Math.PI) / 180;
  const beadX = RING_CENTER + RING_RADIUS * Math.cos(beadAngle);
  const beadY = RING_CENTER + RING_RADIUS * Math.sin(beadAngle);
  const showBead = clamped > 0.012 && clamped < 0.988;

  return (
    <div className={`relative aspect-square shrink-0 ${className}`}>
      {rippleKey > 0 ? (
        <span
          key={rippleKey}
          aria-hidden="true"
          className="mugi-ripple pointer-events-none absolute inset-2.5 rounded-full border border-[#5E7058]/55"
        />
      ) : null}

      <svg
        viewBox={`0 0 ${RING_VIEWBOX} ${RING_VIEWBOX}`}
        className="block h-full w-full overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter
            id={inkFilterId}
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.052 0.08"
              numOctaves="2"
              seed="7"
              result="grain"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="grain"
              scale="5"
              xChannelSelector="R"
              yChannelSelector="G"
              result="rough"
            />
            <feGaussianBlur in="rough" stdDeviation="0.16" />
          </filter>

          <filter
            id={bleedFilterId}
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="2.6" />
          </filter>

          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={RING_VIEWBOX}
            height={RING_VIEWBOX}
          >
            <circle
              cx={RING_CENTER}
              cy={RING_CENTER}
              r={RING_RADIUS}
              fill="none"
              stroke="#ffffff"
              strokeWidth="25"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              transform={`rotate(-90 ${RING_CENTER} ${RING_CENTER})`}
              style={{
                opacity: visible ? 1 : 0,
                transition: smooth
                  ? 'stroke-dashoffset 260ms cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'none',
              }}
            />
          </mask>
        </defs>

        <g>
          {COMPASS_TICKS.map((tick) => (
            <line
              key={tick.id}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={tick.major ? '#A99D88' : '#BEB29D'}
              strokeWidth={tick.major ? 1 : 0.8}
              strokeLinecap="round"
              opacity={tick.major ? 0.9 : 0.6}
            />
          ))}
        </g>

        <circle
          cx={RING_CENTER}
          cy={RING_CENTER}
          r={RING_RADIUS}
          fill="none"
          stroke="#E8DFCE"
          strokeWidth="13"
        />
        <circle
          cx={RING_CENTER}
          cy={RING_CENTER}
          r={RING_RADIUS}
          fill="none"
          stroke="#D6CAB5"
          strokeWidth="0.9"
          strokeDasharray="2 6"
          opacity="0.75"
        />

        <g mask={`url(#${maskId})`}>
          <circle
            cx={RING_CENTER}
            cy={RING_CENTER}
            r={RING_RADIUS}
            fill="none"
            stroke={palette.primary}
            strokeWidth="15.5"
            opacity="0.16"
            filter={`url(#${bleedFilterId})`}
            transform={`rotate(-90 ${RING_CENTER} ${RING_CENTER})`}
          />

          <circle
            cx={RING_CENTER}
            cy={RING_CENTER}
            r={RING_RADIUS}
            fill="none"
            stroke={palette.primary}
            strokeWidth="11.5"
            opacity="0.95"
            filter={`url(#${inkFilterId})`}
            transform={`rotate(-90 ${RING_CENTER} ${RING_CENTER})`}
          />

          <circle
            cx={RING_CENTER}
            cy={RING_CENTER}
            r="91.8"
            fill="none"
            stroke={palette.streak}
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeDasharray="14 26 6 18 30 40 10 24"
            opacity="0.24"
            transform={`rotate(-76 ${RING_CENTER} ${RING_CENTER})`}
          />

          <circle
            cx={RING_CENTER}
            cy={RING_CENTER}
            r="98.5"
            fill="none"
            stroke="#27231E"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="54 9 20 12 76 10 28 14 42 8"
            opacity="0.86"
            filter={`url(#${inkFilterId})`}
            transform={`rotate(-82 ${RING_CENTER} ${RING_CENTER})`}
          />

          <circle
            cx={RING_CENTER}
            cy={RING_CENTER}
            r="82"
            fill="none"
            stroke="#27231E"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeDasharray="72 16 26 22 46 12 18 26"
            opacity="0.5"
            filter={`url(#${inkFilterId})`}
            transform={`rotate(-104 ${RING_CENTER} ${RING_CENTER})`}
          />

          <circle
            cx={RING_CENTER}
            cy={RING_CENTER}
            r="94.5"
            fill="none"
            stroke="#27231E"
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeDasharray="10 22 34 28 8 38"
            opacity="0.42"
            filter={`url(#${inkFilterId})`}
            transform={`rotate(-70 ${RING_CENTER} ${RING_CENTER})`}
          />

          <circle
            cx={RING_CENTER}
            cy={RING_CENTER}
            r="96.2"
            fill="none"
            stroke="#27231E"
            strokeWidth="0.65"
            strokeLinecap="round"
            strokeDasharray="26 38 10 24 44 18"
            opacity="0.3"
            filter={`url(#${inkFilterId})`}
            transform={`rotate(-96 ${RING_CENTER} ${RING_CENTER})`}
          />
        </g>

        {showBead ? (
          <circle
            cx={beadX}
            cy={beadY}
            r="2.3"
            fill="#27231E"
            opacity="0.72"
            filter={`url(#${inkFilterId})`}
          />
        ) : null}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}
