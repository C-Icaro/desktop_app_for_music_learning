import { useCallback } from 'react'
import { useCourseStore } from '../stores/courseStore'
import courseData from '../data/course.json'
import type { LessonProgress } from '../types'

export function useProgress() {
  const { lessonProgress, fetchProgress, saveProgress } = useCourseStore()

  const isLessonCompleted = useCallback(
    (lessonId: string) => {
      return lessonProgress.some((lp) => lp.lessonId === lessonId && lp.completed)
    },
    [lessonProgress],
  )

  const isLessonUnlocked = useCallback(
    (moduleId: string, lessonId: string) => {
      const mod = courseData.modules.find((m) => m.id === moduleId)
      if (!mod) return false

      const lessonIndex = mod.lessons.findIndex((l) => l.id === lessonId)
      if (lessonIndex === 0) return true

      const prevLesson = mod.lessons[lessonIndex - 1]
      return isLessonCompleted(prevLesson.id)
    },
    [isLessonCompleted],
  )

  const isModuleUnlocked = useCallback(
    (moduleId: string) => {
      const moduleIndex = courseData.modules.findIndex((m) => m.id === moduleId)
      if (moduleIndex === 0) return true

      const prevModule = courseData.modules[moduleIndex - 1]
      const lastLesson = prevModule.lessons[prevModule.lessons.length - 1]
      return isLessonCompleted(lastLesson.id)
    },
    [isLessonCompleted],
  )

  const getLessonAccuracy = useCallback(
    (lessonId: string) => {
      const lp = lessonProgress.find((p) => p.lessonId === lessonId)
      return lp?.accuracy ?? 0
    },
    [lessonProgress],
  )

  const getModuleProgress = useCallback(
    (moduleId: string) => {
      const mod = courseData.modules.find((m) => m.id === moduleId)
      if (!mod) return 0
      const completed = mod.lessons.filter((l) => isLessonCompleted(l.id)).length
      return completed / mod.lessons.length
    },
    [isLessonCompleted],
  )

  const completeLessonIfPassed = useCallback(
    async (lessonId: string, moduleId: string, accuracy: number, minAccuracy: number) => {
      const completed = accuracy >= minAccuracy
      const progress: LessonProgress = {
        lessonId,
        moduleId,
        accuracy,
        completed,
      }
      await saveProgress(progress)
      return completed
    },
    [saveProgress],
  )

  return {
    lessonProgress,
    isLessonCompleted,
    isLessonUnlocked,
    isModuleUnlocked,
    getLessonAccuracy,
    getModuleProgress,
    completeLessonIfPassed,
    fetchProgress,
  }
}
