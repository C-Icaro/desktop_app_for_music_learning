interface ChordAccuracy {
  chord: string
  accuracy: number
  correct: number
  total: number
}

interface ResultsScreenProps {
  accuracy: number
  minAccuracy: number
  chordAccuracies: ChordAccuracy[]
  totalAttempts: number
  onRepeat: () => void
  onFinish: () => void
}

export default function ResultsScreen({
  accuracy,
  minAccuracy,
  chordAccuracies,
  totalAttempts,
  onRepeat,
  onFinish,
}: ResultsScreenProps) {
  const passed = accuracy >= minAccuracy
  const correctCount = Math.round(accuracy * totalAttempts)
  const weakChords = chordAccuracies.filter((c) => c.accuracy < 0.5)

  return (
    <div className="mx-auto flex h-full max-w-lg flex-col items-center justify-center gap-6">
      <div
        className={`flex h-28 w-28 items-center justify-center rounded-full text-5xl font-black ${
          passed
            ? 'bg-correct/10 text-correct ring-2 ring-correct/30'
            : 'bg-incorrect/10 text-incorrect ring-2 ring-incorrect/30'
        }`}
      >
        {(accuracy * 100).toFixed(0)}%
      </div>

      <h3 className={`text-xl font-bold ${passed ? 'text-correct' : 'text-incorrect'}`}>
        {passed ? 'Aprovado!' : 'Quase lá!'}
      </h3>

      <p className="text-sm text-gray-400">
        {correctCount} de {totalAttempts} acertos
        {!passed && ` — Necessário: ${(minAccuracy * 100).toFixed(0)}%`}
      </p>

      {chordAccuracies.length > 0 && (
        <div className="w-full rounded-xl border border-gray-800 bg-gray-900/50 p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Desempenho por Acorde
          </p>
          <div className="space-y-2">
            {chordAccuracies.map((ca) => (
              <div key={ca.chord} className="flex items-center gap-3">
                <span className="w-10 text-sm font-bold text-gray-200">{ca.chord}</span>
                <div className="flex-1">
                  <div className="h-2 overflow-hidden rounded-full bg-gray-800">
                    <div
                      className={`h-full rounded-full transition-all ${
                        ca.accuracy >= 0.7
                          ? 'bg-correct'
                          : ca.accuracy >= 0.5
                            ? 'bg-partial'
                            : 'bg-incorrect'
                      }`}
                      style={{ width: `${ca.accuracy * 100}%` }}
                    />
                  </div>
                </div>
                <span className="w-16 text-right text-xs text-gray-500">
                  {ca.correct}/{ca.total}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {weakChords.length > 0 && (
        <div className="w-full rounded-xl border border-partial/30 bg-partial/5 p-4">
          <p className="text-sm font-semibold text-partial">Acordes para reforçar:</p>
          <p className="mt-1 text-sm text-gray-400">
            {weakChords.map((w) => w.chord).join(', ')}
          </p>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button
          onClick={onRepeat}
          className="rounded-xl border border-gray-700 px-6 py-2.5 text-sm font-medium text-gray-300 transition-colors hover:bg-gray-800"
        >
          Repetir
        </button>
        <button
          onClick={onFinish}
          className={`rounded-xl px-6 py-2.5 text-sm font-semibold text-white transition-colors ${
            passed
              ? 'bg-brand-600 hover:bg-brand-700'
              : 'bg-gray-700 hover:bg-gray-600'
          }`}
        >
          {passed ? 'Avançar' : 'Voltar'}
        </button>
      </div>
    </div>
  )
}
