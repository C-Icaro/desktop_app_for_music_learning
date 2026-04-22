import { useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import courseData from '../../data/course.json'
import LessonCard from './LessonCard'
import { useProgress } from '../../hooks/useProgress'

export default function ExerciseView() {
  const { moduleId } = useParams<{ moduleId: string }>()
  const navigate = useNavigate()
  const {
    isLessonUnlocked,
    isLessonCompleted,
    getLessonAccuracy,
    fetchProgress,
  } = useProgress()

  useEffect(() => {
    fetchProgress()
  }, [fetchProgress])

  const mod = courseData.modules.find((m) => m.id === moduleId)

  if (!mod) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-gray-500">Módulo não encontrado.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <button
          onClick={() => navigate('/course')}
          className="mb-4 text-sm text-gray-500 transition-colors hover:text-gray-300"
        >
          ← Voltar aos módulos
        </button>
        <div className="flex items-center gap-3">
          <span className="text-2xl">{mod.icon}</span>
          <div>
            <h2 className="text-xl font-bold text-gray-200">{mod.title}</h2>
            <p className="text-sm text-gray-500">{mod.description}</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {mod.lessons.map((lesson) => {
          const unlocked = isLessonUnlocked(mod.id, lesson.id)
          const completed = isLessonCompleted(lesson.id)
          const accuracy = getLessonAccuracy(lesson.id)

          return (
            <LessonCard
              key={lesson.id}
              title={lesson.title}
              description={lesson.description}
              unlocked={unlocked}
              completed={completed}
              accuracy={accuracy}
              onClick={() => navigate(`/practice/${mod.id}/${lesson.id}`)}
            />
          )
        })}
      </div>
    </div>
  )
}
