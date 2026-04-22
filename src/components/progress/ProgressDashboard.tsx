import { useEffect } from 'react'
import { useProgress } from '../../hooks/useProgress'
import { useCourseStore } from '../../stores/courseStore'
import ChordAccuracy from './ChordAccuracy'
import EvolutionChart from './EvolutionChart'
import courseData from '../../data/course.json'

export default function ProgressDashboard() {
  const { fetchProgress, lessonProgress, getModuleProgress } = useProgress()
  const { chordStats } = useCourseStore()

  useEffect(() => {
    fetchProgress()
  }, [fetchProgress])

  const completedLessons = lessonProgress.filter((l) => l.completed).length
  const totalLessons = courseData.modules.reduce((acc, m) => acc + m.lessons.length, 0)
  const overallProgress = totalLessons > 0 ? completedLessons / totalLessons : 0

  const avgAccuracy =
    lessonProgress.length > 0
      ? lessonProgress.reduce((acc, l) => acc + l.accuracy, 0) / lessonProgress.length
      : 0

  const weakChords = chordStats
    .filter((cs) => cs.attempts >= 3 && cs.accuracy < 0.5)
    .sort((a, b) => a.accuracy - b.accuracy)

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Painel de Progresso</h1>
        <p className="mt-1 text-sm text-gray-400">
          Acompanhe sua evolução e identifique pontos de melhoria.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <StatCard
          label="Progresso Geral"
          value={`${(overallProgress * 100).toFixed(0)}%`}
          detail={`${completedLessons} de ${totalLessons} lições`}
        />
        <StatCard
          label="Taxa Média de Acerto"
          value={`${(avgAccuracy * 100).toFixed(0)}%`}
          detail={`${lessonProgress.length} sessões`}
        />
        <StatCard
          label="Acordes Dominados"
          value={`${chordStats.filter((c) => c.accuracy >= 0.7).length}`}
          detail={`de ${chordStats.length} praticados`}
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
            Progresso por Módulo
          </h3>
          <div className="space-y-4">
            {courseData.modules.map((mod) => {
              const mp = getModuleProgress(mod.id)
              return (
                <div key={mod.id}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm text-gray-300">
                      {mod.icon} {mod.title}
                    </span>
                    <span className="text-xs text-gray-500">{(mp * 100).toFixed(0)}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-800">
                    <div
                      className="h-full rounded-full bg-brand-500 transition-all"
                      style={{ width: `${mp * 100}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
            Acordes para Reforçar
          </h3>
          {weakChords.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-600">
              Nenhum acorde problemático detectado. Continue praticando!
            </p>
          ) : (
            <div className="space-y-3">
              {weakChords.map((wc) => (
                <div
                  key={wc.chordName}
                  className="flex items-center justify-between rounded-lg border border-partial/20 bg-partial/5 px-4 py-2"
                >
                  <span className="font-bold text-gray-200">{wc.chordName}</span>
                  <span className="text-sm text-partial">
                    {(wc.accuracy * 100).toFixed(0)}% acerto
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {chordStats.length > 0 && (
        <ChordAccuracy stats={chordStats} />
      )}

      {lessonProgress.length > 0 && (
        <EvolutionChart progress={lessonProgress} />
      )}
    </div>
  )
}

function StatCard({
  label,
  value,
  detail,
}: {
  label: string
  value: string
  detail: string
}) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-gray-100">{value}</p>
      <p className="mt-1 text-xs text-gray-600">{detail}</p>
    </div>
  )
}
