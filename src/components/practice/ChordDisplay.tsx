import type { FeedbackStatus } from '../../types'
import FretboardDiagram from './FretboardDiagram'
import { CHORD_DATA } from './chordData'

interface ChordDisplayProps {
  chord: string
  status?: FeedbackStatus
  compact?: boolean
}

const statusColors: Record<FeedbackStatus, string> = {
  correct: 'ring-correct/50 shadow-correct/20',
  partial: 'ring-partial/50 shadow-partial/20',
  incorrect: 'ring-incorrect/50 shadow-incorrect/20',
  waiting: 'ring-gray-700 shadow-gray-800/20',
}

const statusBg: Record<FeedbackStatus, string> = {
  correct: 'from-correct/10 to-transparent',
  partial: 'from-partial/10 to-transparent',
  incorrect: 'from-incorrect/10 to-transparent',
  waiting: 'from-gray-800/50 to-transparent',
}

export default function ChordDisplay({ chord, status = 'waiting', compact }: ChordDisplayProps) {
  const data = CHORD_DATA[chord]

  if (!data) {
    return (
      <div className={`flex flex-col items-center rounded-2xl bg-gradient-to-b p-6 ring-2 shadow-lg ${statusColors[status]} ${statusBg[status]}`}>
        <h2 className="text-5xl font-black">{chord}</h2>
      </div>
    )
  }

  return (
    <div className={`flex flex-col items-center rounded-2xl bg-gradient-to-b ring-2 shadow-lg ${compact ? 'p-4' : 'p-6'} ${statusColors[status]} ${statusBg[status]}`}>
      <h2 className={`font-black tracking-tight ${compact ? 'mb-0 text-4xl' : 'mb-1 text-5xl'}`}>{chord}</h2>
      <p className={`text-gray-400 ${compact ? 'mb-2 text-xs' : 'mb-4 text-sm'}`}>{data.name}</p>

      <FretboardDiagram
        fingers={data.fingers}
        openStrings={data.openStrings}
        mutedStrings={data.mutedStrings}
        status={status}
      />

      {!compact && data.tips.length > 0 && (
        <p className="mt-3 max-w-[240px] text-center text-xs text-gray-500">{data.tips[0]}</p>
      )}
    </div>
  )
}
