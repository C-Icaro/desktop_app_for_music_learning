import type { FeedbackStatus, FingerPosition } from '../../types'

interface FretboardDiagramProps {
  fingers: FingerPosition[]
  openStrings: number[]
  mutedStrings: number[]
  highlightFinger?: number
  status?: FeedbackStatus
}

const FINGER_COLORS: Record<number, { fill: string; label: string }> = {
  1: { fill: '#3b82f6', label: 'text-blue-400' },
  2: { fill: '#22c55e', label: 'text-green-400' },
  3: { fill: '#f97316', label: 'text-orange-400' },
  4: { fill: '#ef4444', label: 'text-red-400' },
}

const FINGER_NAMES = ['', 'Indicador', 'Médio', 'Anelar', 'Mindinho']

const STRING_X = [25, 55, 85, 115, 145, 175]
const FRET_Y = [40, 75, 110, 145, 180]

function stringToX(s: number): number {
  return STRING_X[6 - s] ?? 100
}

function fretToY(f: number): number {
  if (f <= 0) return 20
  const top = FRET_Y[f - 1] ?? FRET_Y[0]
  const bottom = FRET_Y[f] ?? top + 35
  return (top + bottom) / 2
}

export default function FretboardDiagram({
  fingers,
  openStrings,
  mutedStrings,
  highlightFinger,
  status = 'waiting',
}: FretboardDiagramProps) {
  const statusGlow = status === 'correct'
    ? 'drop-shadow(0 0 8px rgba(22,163,74,0.4))'
    : status === 'partial'
      ? 'drop-shadow(0 0 8px rgba(217,119,6,0.4))'
      : status === 'incorrect'
        ? 'drop-shadow(0 0 8px rgba(220,38,38,0.4))'
        : 'none'

  return (
    <svg
      viewBox="0 0 200 200"
      className="h-56 w-auto"
      style={{ filter: statusGlow }}
    >
      <line x1="20" y1="40" x2="180" y2="40" stroke="#6b7280" strokeWidth="3" />

      {FRET_Y.slice(1).map((y, i) => (
        <line key={i} x1="20" y1={y} x2="180" y2={y} stroke="#374151" strokeWidth="1.5" />
      ))}

      {STRING_X.map((x, i) => {
        const thickness = [2.2, 1.8, 1.5, 1.2, 1, 0.8][i]
        return (
          <line key={i} x1={x} y1="28" x2={x} y2="180" stroke="#6b7280" strokeWidth={thickness} />
        )
      })}

      {['E', 'A', 'D', 'G', 'B', 'e'].map((name, i) => (
        <text key={i} x={STRING_X[i]} y="16" textAnchor="middle" className="fill-gray-500 text-[10px]">
          {name}
        </text>
      ))}

      {[1, 2, 3, 4].map((f) => (
        <text key={f} x="10" y={fretToY(f) + 3} textAnchor="middle" className="fill-gray-600 text-[9px]">
          {f}
        </text>
      ))}

      {openStrings.map((s) => (
        <circle
          key={`o${s}`}
          cx={stringToX(s)}
          cy="28"
          r="5"
          fill="none"
          stroke="#9ca3af"
          strokeWidth="1.5"
        />
      ))}

      {mutedStrings.map((s) => (
        <text
          key={`x${s}`}
          x={stringToX(s)}
          y="32"
          textAnchor="middle"
          className="fill-gray-500 text-[12px] font-bold"
        >
          X
        </text>
      ))}

      {fingers.map((fp, i) => {
        const x = stringToX(fp.string)
        const y = fretToY(fp.fret)
        const color = FINGER_COLORS[fp.finger] || FINGER_COLORS[1]
        const dimmed = highlightFinger !== undefined && highlightFinger !== fp.finger
        const opacity = dimmed ? 0.2 : 1

        return (
          <g key={i} opacity={opacity}>
            <circle cx={x} cy={y} r="11" fill={color.fill} />
            <text x={x} y={y + 4} textAnchor="middle" className="fill-white text-[11px] font-bold">
              {fp.finger}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function FingerLegend({
  fingers,
  highlightFinger,
}: {
  fingers: FingerPosition[]
  highlightFinger?: number
}) {
  return (
    <div className="space-y-2">
      {fingers.map((fp) => {
        const color = FINGER_COLORS[fp.finger] || FINGER_COLORS[1]
        const active = highlightFinger === undefined || highlightFinger === fp.finger
        return (
          <div
            key={`${fp.string}-${fp.fret}`}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs transition-opacity ${
              active ? 'opacity-100' : 'opacity-30'
            }`}
          >
            <div
              className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white"
              style={{ backgroundColor: color.fill }}
            >
              {fp.finger}
            </div>
            <span className="text-gray-300">
              <span className={color.label} style={{ fontWeight: 600 }}>{FINGER_NAMES[fp.finger]}</span>
              {' '}&rarr; {fp.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
