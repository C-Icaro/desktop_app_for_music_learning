import type { FeedbackStatus, ChordDiagnosis } from '../../types'
import { getChordTip } from './chordData'

interface FeedbackIndicatorProps {
  status: FeedbackStatus
  similarity?: number
  message?: string
  chord?: string
  diagnosis?: ChordDiagnosis
}

const config: Record<
  FeedbackStatus,
  { label: string; color: string; bg: string; icon: string }
> = {
  correct: {
    label: 'Correto!',
    color: 'text-correct',
    bg: 'bg-correct/10 border-correct/30',
    icon: '✓',
  },
  partial: {
    label: 'Quase lá!',
    color: 'text-partial',
    bg: 'bg-partial/10 border-partial/30',
    icon: '~',
  },
  incorrect: {
    label: 'Tente novamente',
    color: 'text-incorrect',
    bg: 'bg-incorrect/10 border-incorrect/30',
    icon: '✗',
  },
  waiting: {
    label: 'Toque o acorde...',
    color: 'text-gray-400',
    bg: 'bg-gray-800/50 border-gray-700',
    icon: '♪',
  },
}

const ISSUE_LABELS: Record<string, string> = {
  muted_string: 'Corda abafada',
  wrong_fret: 'Casa errada',
  extra_noise: 'Corda indesejada',
  weak_signal: 'Som fraco',
}

function getDiagnosticMessage(chord: string | undefined, diagnosis: ChordDiagnosis | undefined): string | null {
  if (!diagnosis || !chord || diagnosis.likelyIssue === 'none') return null
  const tip = getChordTip(chord, diagnosis.likelyIssue)
  if (tip) return tip

  switch (diagnosis.likelyIssue) {
    case 'muted_string':
      return `Nota${diagnosis.missingNotes.length > 1 ? 's' : ''} ${diagnosis.missingNotes.join(', ')} não soou. Verifique se algum dedo está abafando uma corda vizinha.`
    case 'wrong_fret':
      return 'Parece que um dedo está na casa errada. Confira a posição no diagrama.'
    case 'extra_noise':
      return `Nota${diagnosis.extraNotes.length > 1 ? 's' : ''} ${diagnosis.extraNotes.join(', ')} soando sem dever. Evite tocar cordas que devem ficar mudas.`
    case 'weak_signal':
      return 'O som está muito fraco. Pressione as cordas com mais firmeza, bem perto do traste metálico.'
    default:
      return null
  }
}

export default function FeedbackIndicator({
  status,
  similarity,
  message,
  chord,
  diagnosis,
}: FeedbackIndicatorProps) {
  const { label, color, bg, icon } = config[status]
  const diagnosticMsg = getDiagnosticMessage(chord, diagnosis)
  const issueLabel = diagnosis?.likelyIssue && diagnosis.likelyIssue !== 'none'
    ? ISSUE_LABELS[diagnosis.likelyIssue]
    : null

  return (
    <div className={`flex flex-col gap-2 rounded-xl border px-5 py-3 ${bg}`}>
      <div className="flex items-center gap-3">
        <span className={`text-2xl font-bold ${color}`}>{icon}</span>
        <div className="flex-1">
          <p className={`text-sm font-semibold ${color}`}>
            {message || label}
          </p>
          {similarity !== undefined && status !== 'waiting' && (
            <p className="text-xs text-gray-500">
              Similaridade: {(similarity * 100).toFixed(0)}%
            </p>
          )}
        </div>
        {issueLabel && (
          <span className="rounded-md bg-gray-800 px-2 py-0.5 text-[10px] font-medium text-gray-400">
            {issueLabel}
          </span>
        )}
      </div>

      {diagnosticMsg && status !== 'correct' && status !== 'waiting' && (
        <div className="rounded-lg bg-gray-800/60 px-3 py-2">
          <p className="text-xs leading-relaxed text-gray-300">{diagnosticMsg}</p>
          {diagnosis && diagnosis.missingNotes.length > 0 && (
            <p className="mt-1 text-[10px] text-gray-500">
              Notas faltando: {diagnosis.missingNotes.join(', ')}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
