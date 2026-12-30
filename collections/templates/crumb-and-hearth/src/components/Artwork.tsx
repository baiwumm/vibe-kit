import { useId } from 'react'
import type { BadgeId, DiagramSpec, PortraitSpec } from '../content.ts'

// ---------------------------------------------------------------------------
// Brand mark: two open book-like leaves + one vermilion dot
// ---------------------------------------------------------------------------
export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M16 12.5 L5.5 9.5 Q4.5 9.3 4.5 10.5 L4.5 24.5 Q4.5 25.5 5.5 25.8 L16 29 Z"
        fill="#234B3A"
      />
      <path
        d="M16 12.5 L26.5 9.5 Q27.5 9.3 27.5 10.5 L27.5 24.5 Q27.5 25.5 26.5 25.8 L16 29 Z"
        fill="#234B3A"
      />
      <path
        d="M8 14.7 L14 16.5 M8 18.3 L14 20.1 M8 21.9 L14 23.7"
        stroke="#DDE8D8"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M24 14.7 L18 16.5 M24 18.3 L18 20.1 M24 21.9 L18 23.7"
        stroke="#DDE8D8"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="16" cy="6.2" r="3.5" fill="#B84A32" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Geometric contributor portraits (rounded-square, never initials)
// ---------------------------------------------------------------------------
function HairShape({ style, color }: { style: PortraitSpec['hairStyle']; color: string }) {
  switch (style) {
    case 'bun':
      return (
        <g fill={color}>
          <circle cx="34" cy="11" r="7.5" />
          <path d="M16 34 C16 16 52 16 52 34 L52 42 C47 29 38 25 34 25 C30 25 21 29 16 42 Z" />
        </g>
      )
    case 'short-crop':
      return (
        <path
          d="M17 37 C16 20 27 13 35 13 C45 13 52 21 51 37 C48 28 42 24 35 24 C27 24 21 28 17 37 Z"
          fill={color}
        />
      )
    case 'side-part':
      return (
        <g fill={color}>
          <path d="M16 37 C15 20 26 12 37 13 C47 14 53 22 52 37 C49 29 44 24 38 23 C30 26 22 29 16 37 Z" />
          <path d="M16 37 C17 30 20 26 24 24 L24 42 L16 44 Z" />
        </g>
      )
    case 'curls':
      return (
        <g fill={color}>
          <circle cx="21" cy="24" r="7" />
          <circle cx="29" cy="16" r="8" />
          <circle cx="39" cy="15" r="8" />
          <circle cx="47" cy="23" r="7" />
          <circle cx="49" cy="33" r="5.5" />
          <circle cx="19" cy="34" r="5.5" />
        </g>
      )
    case 'bob':
      return (
        <path
          d="M15 43 C13 24 24 14 35 14 C47 14 56 25 53 44 C50 42 49 36 48 30 C44 24 26 24 22 30 C21 36 20 42 17 44 Z"
          fill={color}
        />
      )
    case 'braids':
      return (
        <g fill={color}>
          <path d="M17 36 C17 20 27 13 35 13 C44 13 52 21 51 36 C47 28 41 24 35 24 C28 24 22 28 17 36 Z" />
          <circle cx="17" cy="42" r="4.5" />
          <circle cx="18" cy="49" r="4" />
          <circle cx="19" cy="56" r="3.5" />
          <circle cx="52" cy="42" r="4.5" />
          <circle cx="51" cy="49" r="4" />
          <circle cx="50" cy="56" r="3.5" />
        </g>
      )
    case 'swept':
      return (
        <path
          d="M16 37 C15 21 26 12 38 14 C48 16 53 24 51 36 C47 26 41 23 33 23 C26 23 21 28 16 37 Z"
          fill={color}
        />
      )
    case 'wave':
      return (
        <path
          d="M15 38 C14 21 25 12 36 13 C47 14 54 23 52 38 C48 31 46 26 40 24 C34 28 25 27 20 33 C18 35 16 37 15 38 Z"
          fill={color}
        />
      )
    default:
      return (
        <path
          d="M16 35 C16 19 26 12 35 12 C45 12 52 20 51 35 C46 27 41 24 35 24 C29 24 22 27 16 35 Z"
          fill={color}
        />
      )
  }
}

export function Portrait({
  spec,
  size = 40,
  label,
}: {
  spec: PortraitSpec
  size?: number
  label: string
}) {
  const clip = `portrait-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const isGuest = spec.hairStyle === 'guest'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 68 68"
      role="img"
      aria-label={label}
      className="shrink-0 rounded-btn"
    >
      <defs>
        <clipPath id={clip}>
          <rect width="68" height="68" rx="11" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="68" height="68" fill={spec.background} />
        {/* shoulders */}
        <path d="M6 68 C8 52 19 46 34 46 C49 46 60 52 62 68 Z" fill={spec.topColor} />
        {/* collar / neckline */}
        {!isGuest && (
          <path
            d="M25 47 L34 57 L43 47"
            fill="none"
            stroke={spec.collarColor}
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
        {/* neck */}
        <rect x="28.5" y="38" width="11" height="13" rx="5" fill={spec.skin} />
        {/* face */}
        <ellipse cx="34" cy="30" rx="14.5" ry="16.5" fill={spec.skin} />
        {/* ears */}
        <circle cx="19.3" cy="31" r="3.3" fill={spec.skin} />
        <circle cx="48.7" cy="31" r="3.3" fill={spec.skin} />
        <HairShape style={spec.hairStyle} color={spec.hairColor} />
        {/* fringe for bob/wave */}
        {(spec.hairStyle === 'bob' ||
          spec.hairStyle === 'wave' ||
          spec.hairStyle === 'curls') && (
          <path d="M21 24 Q34 17 47 24 Q42 27 34 25 Q26 27 21 24 Z" fill={spec.hairColor} />
        )}
        {/* features */}
        <circle cx="27.5" cy="31" r="1.35" fill="#202A24" />
        <circle cx="40.5" cy="31" r="1.35" fill="#202A24" />
        <path
          d="M31 39.5 Q34 41.5 37 39.5"
          fill="none"
          stroke="#202A24"
          strokeOpacity="0.55"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {spec.accent === 'glasses' && (
          <g fill="none" stroke="#202A24" strokeWidth="1.4">
            <circle cx="27.5" cy="31" r="4.4" />
            <circle cx="40.5" cy="31" r="4.4" />
            <path d="M31.9 31 H36.1 M23.1 31 L19.5 30 M44.9 31 L48.5 30" />
          </g>
        )}
        {spec.accent === 'beard' && (
          <path
            d="M22 34 Q25 47 34 47 Q43 47 46 34 Q42 40 34 40 Q26 40 22 34 Z"
            fill={spec.hairColor}
            fillOpacity="0.9"
          />
        )}
        {spec.accent === 'earring' && (
          <g fill="#B84A32">
            <circle cx="19" cy="36.5" r="2" />
            <circle cx="49" cy="36.5" r="2" />
          </g>
        )}
        {spec.accent === 'freckles' && (
          <g fill="#8A5A2B" fillOpacity="0.5">
            <circle cx="25" cy="35.5" r="0.8" />
            <circle cx="28" cy="37" r="0.8" />
            <circle cx="43" cy="35.5" r="0.8" />
            <circle cx="40" cy="37" r="0.8" />
          </g>
        )}
        {spec.accent === 'apron' && (
          <path
            d="M24 51 L24 68 L44 68 L44 51 L38 51 L34 58 L30 51 Z"
            fill="#FFFDF8"
            fillOpacity="0.85"
          />
        )}
        {spec.accent === 'scarf' && (
          <path d="M20 48 Q34 55 48 48 L50 55 Q34 62 18 55 Z" fill="#DDE8D8" />
        )}
      </g>
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Badge emblems (original geometric glyphs)
// ---------------------------------------------------------------------------
export function BadgeEmblem({ id, size = 24 }: { id: BadgeId; size?: number }) {
  const stroke = '#8A641C'
  switch (id) {
    case 'new-voice':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="5" y="5" width="14" height="14" rx="2.5" stroke={stroke} strokeWidth="1.8" />
        </svg>
      )
    case 'helpful-hand':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="3.5"
            y="8"
            width="11"
            height="11"
            rx="2.2"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <rect
            x="9.5"
            y="4.5"
            width="11"
            height="11"
            rx="2.2"
            fill="#FFFDF8"
            stroke={stroke}
            strokeWidth="1.8"
          />
        </svg>
      )
    case 'trusted-guide':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="12" cy="12" r="8.5" stroke={stroke} strokeWidth="1.6" />
          <path
            d="M12 3.5 L14 10 L20.5 12 L14 14 L12 20.5 L10 14 L3.5 12 L10 10 Z"
            fill="#FFFDF8"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="1.7" fill={stroke} />
        </svg>
      )
    case 'community-anchor':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth="1.6" />
          <circle cx="12" cy="12" r="5.5" stroke={stroke} strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.2" fill={stroke} />
        </svg>
      )
  }
}

// ---------------------------------------------------------------------------
// Topic plot-grid emblem
// ---------------------------------------------------------------------------
export function TopicEmblem({ seed = 3, size = 120 }: { seed?: number; size?: number }) {
  const cells = Array.from({ length: 16 }, (_, index) => index)
  const active = new Set([seed % 16, (seed + 5) % 16, (seed + 10) % 16, (seed + 13) % 16])
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="8"
        y="8"
        width="104"
        height="104"
        rx="16"
        stroke="#FFFDF8"
        strokeOpacity="0.4"
        strokeWidth="1.4"
      />
      {cells.map((index) => {
        const col = index % 4
        const row = Math.floor(index / 4)
        return (
          <rect
            key={index}
            x={22 + col * 20}
            y={22 + row * 20}
            width="14"
            height="14"
            rx="3"
            fill={active.has(index) ? '#FFFDF8' : 'none'}
            fillOpacity={active.has(index) ? 0.78 : 1}
            stroke="#DDE8D8"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
        )
      })}
      <path
        d="M32 84 C46 72 62 68 88 60"
        stroke="#FFFDF8"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Question-specific field-note diagrams (inline SVG, static, no bitmaps)
// ---------------------------------------------------------------------------
const INK = '#202A24'
const SAGE_DARK = '#234B3A'

function DiagramFrame({
  title,
  caption,
  children,
}: {
  title: string
  caption: string
  children: React.ReactNode
}) {
  return (
    <figure className="h-full">
      <svg
        viewBox="0 0 360 250"
        role="img"
        aria-label={`${title}. ${caption}`}
        className="h-50 w-full sm:h-62"
        preserveAspectRatio="xMidYMid meet"
      >
        <rect x="0" y="0" width="360" height="250" rx="12" fill="#DDE8D8" />
        {children}
      </svg>
      <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1">
        <span className="font-sans text-12 font-semibold uppercase tracking-[0.12em] text-forest">
          {title}
        </span>
        <span className="font-sans text-12 text-muted">{caption}</span>
      </figcaption>
    </figure>
  )
}

export function FieldNoteDiagram({ spec }: { spec: DiagramSpec }) {
  switch (spec.kind) {
    case 'rise-curve': {
      const points = spec.values
      const maxV = Math.max(...points, 1)
      const coords = points.map((value, index) => {
        const x = 44 + (index / Math.max(points.length - 1, 1)) * 282
        const y = 202 - (value / maxV) * 140
        return [x, y] as const
      })
      const path = coords
        .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`)
        .join(' ')
      return (
        <DiagramFrame title={spec.title} caption={spec.caption}>
          <line x1="44" y1="202" x2="336" y2="202" stroke={INK} strokeWidth="1.4" />
          <line x1="44" y1="42" x2="44" y2="202" stroke={INK} strokeWidth="1.4" />
          {[0, 1, 2, 3, 4].map((step) => {
            const y = 202 - (step / 4) * 140
            return (
              <line
                key={step}
                x1="40"
                y1={y}
                x2="336"
                y2={y}
                stroke={INK}
                strokeOpacity="0.12"
                strokeWidth="1"
              />
            )
          })}
          {spec.markers.map((label, index) => {
            const y = 202 - ((index + 1) / spec.markers.length) * 140
            return (
              <g key={label}>
                <text
                  x="36"
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="12"
                  fill={INK}
                  fontWeight="600"
                >
                  {label}
                </text>
                <line
                  x1="44"
                  y1={y}
                  x2="336"
                  y2={y}
                  stroke={SAGE_DARK}
                  strokeOpacity="0.25"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </g>
            )
          })}
          <path
            d={path}
            fill="none"
            stroke={SAGE_DARK}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d={`${path} L326 202 L44 202 Z`} fill={SAGE_DARK} fillOpacity="0.1" />
          {coords.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3.6"
              fill="#FFFDF8"
              stroke={SAGE_DARK}
              strokeWidth="2"
            />
          ))}
          <circle
            cx={coords[coords.length - 1][0]}
            cy={coords[coords.length - 1][1]}
            r="5.4"
            fill="#B84A32"
          />
          <text x="330" y="228" textAnchor="end" fontSize="12" fill={INK} opacity="0.75">
            time →
          </text>
          <text x="44" y="228" fontSize="12" fill={INK} opacity="0.75">
            dough rise
          </text>
        </DiagramFrame>
      )
    }
    case 'hydration-bars': {
      const maxV = Math.max(...spec.values, 1)
      return (
        <DiagramFrame title={spec.title} caption={spec.caption}>
          {spec.markers.map((label, index) => {
            const y = 50 + index * 52
            const width = (spec.values[index] / maxV) * 188
            return (
              <g key={label}>
                <text x="26" y={y + 15} fontSize="12" fontWeight="600" fill={INK}>
                  {label}
                </text>
                <rect
                  x="122"
                  y={y}
                  width="200"
                  height="20"
                  rx="10"
                  fill="#FFFDF8"
                  fillOpacity="0.75"
                />
                <rect
                  x="122"
                  y={y}
                  width={Math.max(14, width)}
                  height="20"
                  rx="10"
                  fill={index === 0 ? SAGE_DARK : index === 1 ? '#B84A32' : '#5A7C67'}
                />
                <text x="330" y={y + 15} fontSize="12" fontWeight="700" fill={INK}>
                  {spec.values[index]}
                </text>
              </g>
            )
          })}
          <line x1="26" y1="214" x2="334" y2="214" stroke={INK} strokeOpacity="0.2" />
          <text x="26" y="234" fontSize="12" fill={INK} opacity="0.7">
            lower value = wetter, slacker dough feel
          </text>
        </DiagramFrame>
      )
    }
    case 'crust-heat': {
      const points = spec.values
      const maxV = Math.max(...points, 1)
      const coords = points.map((value, index) => {
        const x = 44 + (index / Math.max(points.length - 1, 1)) * 282
        const y = 202 - (value / maxV) * 140
        return [x, y] as const
      })
      const path = coords
        .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`)
        .join(' ')
      return (
        <DiagramFrame title={spec.title} caption={spec.caption}>
          <line x1="44" y1="202" x2="336" y2="202" stroke={INK} strokeWidth="1.4" />
          <line x1="44" y1="42" x2="44" y2="202" stroke={INK} strokeWidth="1.4" />
          <path d={`${path} L326 202 L44 202 Z`} fill="#FFFDF8" fillOpacity="0.55" />
          <path
            d={path}
            fill="none"
            stroke={SAGE_DARK}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {spec.markers.map((label, index) => {
            const x = 48 + (index / Math.max(spec.markers.length - 1, 1)) * 270
            return (
              <g key={label}>
                <line x1={x} y1="202" x2={x} y2="208" stroke={INK} strokeWidth="1.2" />
                <text
                  x={x}
                  y="224"
                  textAnchor="middle"
                  fontSize="12"
                  fill={INK}
                  fontWeight="600"
                >
                  {label}
                </text>
              </g>
            )
          })}
          {coords.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4"
              fill="#FFFDF8"
              stroke="#B84A32"
              strokeWidth="2"
            />
          ))}
          <text x="46" y="38" fontSize="12" fill={INK} opacity="0.75">
            surface moisture (relative)
          </text>
        </DiagramFrame>
      )
    }
    case 'feed-ratios': {
      const maxV = Math.max(...spec.values, 1)
      return (
        <DiagramFrame title={spec.title} caption={spec.caption}>
          {spec.markers.map((label, index) => {
            const x = 70 + index * 104
            const height = (spec.values[index] / maxV) * 128
            return (
              <g key={label}>
                <rect
                  x={x - 22}
                  y={196 - height}
                  width="44"
                  height={height}
                  rx="9"
                  fill={index === 1 ? '#B84A32' : SAGE_DARK}
                />
                <text
                  x={x}
                  y={196 - height - 8}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill={INK}
                >
                  {spec.values[index]} h
                </text>
                <text
                  x={x}
                  y="216"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill={INK}
                >
                  {label}
                </text>
              </g>
            )
          })}
          <line x1="34" y1="196" x2="326" y2="196" stroke={INK} strokeWidth="1.4" />
          <text x="34" y="238" fontSize="12" fill={INK} opacity="0.7">
            longer bars = more hours from feed to peak
          </text>
        </DiagramFrame>
      )
    }
    case 'loaf-shapes': {
      return (
        <DiagramFrame title={spec.title} caption={spec.caption}>
          {spec.markers.map((label, index) => {
            const x = 36 + index * 102
            const h = 24 + (spec.values[index] / 100) * 58
            const w = 92 - (spec.values[index] / 100) * 24
            return (
              <g key={label}>
                <line x1="26" y1="176" x2="338" y2="176" stroke={INK} strokeOpacity="0.25" />
                <path
                  d={`M${x + 50 - w / 2} 176 C${x + 50 - w / 2} ${176 - h} ${x + 50 + w / 2} ${176 - h} ${x + 50 + w / 2} 176 Z`}
                  fill="#FFFDF8"
                  stroke={index === 0 ? SAGE_DARK : index === 1 ? '#B84A32' : '#7A857D'}
                  strokeWidth="2.2"
                />
                <line
                  x1={x + 30}
                  y1={176 - h + 10}
                  x2={x + 48}
                  y2={176 - h - 2}
                  stroke={INK}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <text
                  x={x + 50}
                  y="198"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill={INK}
                >
                  {label}
                </text>
                <text
                  x={x + 50}
                  y="220"
                  textAnchor="middle"
                  fontSize="12"
                  fill={INK}
                  opacity="0.75"
                >
                  {spec.values[index]}% height
                </text>
              </g>
            )
          })}
        </DiagramFrame>
      )
    }
    case 'scoring-angle': {
      return (
        <DiagramFrame title={spec.title} caption={spec.caption}>
          <rect
            x="160"
            y="150"
            width="170"
            height="46"
            rx="16"
            fill="#FFFDF8"
            stroke={SAGE_DARK}
            strokeWidth="2"
          />
          <path
            d="M182 172 C200 152 246 152 268 172"
            fill="none"
            stroke={INK}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {[0, 1, 2].map((index) => {
            const angles = [30, 55, 85]
            const angle = angles[index]
            const rad = (angle * Math.PI) / 180
            const x1 = 252
            const y1 = 148
            const length = 74
            const x2 = x1 - Math.cos(rad) * length
            const y2 = y1 - Math.sin(rad) * length
            const color = index === 0 ? '#B84A32' : INK
            return (
              <g key={angle}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={color}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx={x2} cy={y2} r="3.6" fill={color} />
                <text
                  x={x2 - 10}
                  y={y2 - 6}
                  textAnchor="end"
                  fontSize="12"
                  fontWeight="600"
                  fill={INK}
                >
                  {angle}°
                </text>
              </g>
            )
          })}
          <text x="34" y="58" fontSize="12" fill={INK} opacity="0.75">
            shallower angle → ear
          </text>
          <text x="34" y="82" fontSize="12" fill={INK} opacity="0.75">
            deeper angle → flat cut
          </text>
        </DiagramFrame>
      )
    }
    case 'retard-timeline': {
      return (
        <DiagramFrame title={spec.title} caption={spec.caption}>
          <line x1="42" y1="128" x2="326" y2="128" stroke={INK} strokeWidth="1.6" />
          {spec.markers.map((label, index) => {
            const x = 54 + index * 118
            return (
              <g key={label}>
                <circle
                  cx={x}
                  cy="128"
                  r="7"
                  fill={index === spec.markers.length - 1 ? '#B84A32' : SAGE_DARK}
                />
                <line x1={x} y1="121" x2={x} y2="96" stroke={INK} strokeOpacity="0.35" />
                <rect
                  x={x - 34}
                  y="64"
                  width="68"
                  height="28"
                  rx="14"
                  fill="#FFFDF8"
                  stroke={SAGE_DARK}
                  strokeWidth="1.4"
                />
                <text
                  x={x}
                  y="83"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill={INK}
                >
                  {label}
                </text>
                <text x={x} y="158" textAnchor="middle" fontSize="12" fill={INK} opacity="0.75">
                  {index === 0 ? 'start' : index === 1 ? '+24h' : `+${index * 24}h`}
                </text>
              </g>
            )
          })}
          <text x="42" y="208" fontSize="12" fill={INK} opacity="0.75">
            total span: {spec.values[spec.values.length - 1]} hours
          </text>
        </DiagramFrame>
      )
    }
    case 'crumb-zones':
    default: {
      return (
        <DiagramFrame title={spec.title} caption={spec.caption}>
          <rect
            x="92"
            y="60"
            width="176"
            height="130"
            rx="22"
            fill="#FFFDF8"
            stroke={SAGE_DARK}
            strokeWidth="2.2"
          />
          <path
            d="M116 92 C152 78 208 78 244 92"
            stroke={INK}
            strokeWidth="1.8"
            strokeDasharray="4 5"
          />
          {spec.markers.map((label, index) => {
            const y = 96 + index * 30
            return (
              <g key={label}>
                <circle
                  cx="126"
                  cy={y}
                  r="5"
                  fill={index === 0 ? SAGE_DARK : index === 1 ? '#B84A32' : '#7A857D'}
                />
                <text x="142" y={y + 4} fontSize="12" fontWeight="600" fill={INK}>
                  {label}
                </text>
                <text
                  x="252"
                  y={y + 4}
                  textAnchor="end"
                  fontSize="12"
                  fill={INK}
                  opacity="0.75"
                >
                  {spec.values[index]}
                </text>
              </g>
            )
          })}
        </DiagramFrame>
      )
    }
  }
}
