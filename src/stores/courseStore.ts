import { create } from 'zustand'
import type { ChordFeedback, LessonProgress, ChordStat, SessionEntry } from '../types'

const BACKEND_URL = 'http://localhost:8765'

interface CourseState {
  currentModuleId: string | null
  currentLessonId: string | null
  isListening: boolean
  currentFeedback: ChordFeedback | null
  sessionEntries: SessionEntry[]
  lessonProgress: LessonProgress[]
  chordStats: ChordStat[]

  setCurrentModule: (moduleId: string | null) => void
  setCurrentLesson: (lessonId: string | null) => void
  setListening: (listening: boolean) => void
  setFeedback: (feedback: ChordFeedback | null) => void
  addSessionEntry: (entry: SessionEntry) => void
  clearSession: () => void
  fetchProgress: () => Promise<void>
  saveProgress: (progress: LessonProgress) => Promise<void>
}

export const useCourseStore = create<CourseState>((set, get) => ({
  currentModuleId: null,
  currentLessonId: null,
  isListening: false,
  currentFeedback: null,
  sessionEntries: [],
  lessonProgress: [],
  chordStats: [],

  setCurrentModule: (moduleId) => set({ currentModuleId: moduleId }),
  setCurrentLesson: (lessonId) => set({ currentLessonId: lessonId }),
  setListening: (listening) => set({ isListening: listening }),
  setFeedback: (feedback) => set({ currentFeedback: feedback }),

  addSessionEntry: (entry) =>
    set((state) => ({ sessionEntries: [...state.sessionEntries, entry] })),

  clearSession: () => set({ sessionEntries: [], currentFeedback: null }),

  fetchProgress: async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/progress`)
      if (res.ok) {
        const data = await res.json()
        set({
          lessonProgress: data.lessons || [],
          chordStats: data.chord_stats || [],
        })
      }
    } catch {
      // Backend may not be running yet
    }
  },

  saveProgress: async (progress) => {
    try {
      await fetch(`${BACKEND_URL}/api/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lesson_id: progress.lessonId,
          module_id: progress.moduleId,
          accuracy: progress.accuracy,
          completed: progress.completed,
        }),
      })
      const current = get().lessonProgress
      const existing = current.findIndex((l) => l.lessonId === progress.lessonId)
      if (existing >= 0) {
        const updated = [...current]
        updated[existing] = progress
        set({ lessonProgress: updated })
      } else {
        set({ lessonProgress: [...current, progress] })
      }
    } catch {
      // Offline: save locally
      const current = get().lessonProgress
      const existing = current.findIndex((l) => l.lessonId === progress.lessonId)
      if (existing >= 0) {
        const updated = [...current]
        updated[existing] = progress
        set({ lessonProgress: updated })
      } else {
        set({ lessonProgress: [...current, progress] })
      }
    }
  },
}))
