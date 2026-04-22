import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import courseData from '../../data/course.json'
import { useProgress } from '../../hooks/useProgress'

export default function ModuleList() {
  const navigate = useNavigate()
  const { isModuleUnlocked, getModuleProgress, fetchProgress } = useProgress()

  useEffect(() => {
    fetchProgress()
  }, [fetchProgress])

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Curso Interativo de Guitarra</h1>
        <p className="mt-2 text-sm text-gray-400">
          Aprenda tocando músicas reais com feedback em tempo real.
        </p>
      </div>

      <div className="grid gap-4">
        {courseData.modules.map((mod) => {
          const unlocked = isModuleUnlocked(mod.id)
          const progress = getModuleProgress(mod.id)

          return (
            <button
              key={mod.id}
              onClick={() => unlocked && navigate(`/course/${mod.id}`)}
              disabled={!unlocked}
              className={`flex items-center gap-5 rounded-xl border p-5 text-left transition-all ${
                unlocked
                  ? 'border-gray-800 bg-gray-900/50 hover:border-gray-700 hover:bg-gray-900'
                  : 'cursor-not-allowed border-gray-800/50 bg-gray-900/20 opacity-50'
              }`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gray-800 text-2xl">
                {mod.icon}
              </div>

              <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-200">{mod.title}</h3>
                <p className="mt-0.5 text-sm text-gray-500">{mod.description}</p>

                {unlocked && progress > 0 && (
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-800">
                      <div
                        className="h-full rounded-full bg-brand-500"
                        style={{ width: `${progress * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">
                      {(progress * 100).toFixed(0)}%
                    </span>
                  </div>
                )}
              </div>

              {!unlocked && (
                <span className="text-lg text-gray-600">🔒</span>
              )}

              {unlocked && (
                <span className="text-gray-600">→</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
