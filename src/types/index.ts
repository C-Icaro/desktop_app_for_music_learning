export type FeedbackStatus = 'correct' | 'partial' | 'incorrect' | 'waiting'

export type LikelyIssue = 'muted_string' | 'wrong_fret' | 'extra_noise' | 'weak_signal' | 'none'

export interface ChordDiagnosis {
  detectedNotes: string[]
  expectedNotes: string[]
  missingNotes: string[]
  extraNotes: string[]
  likelyIssue: LikelyIssue
}

export interface ChordFeedback {
  chordDetected: string
  expected: string
  similarity: number
  status: FeedbackStatus
  diagnosis?: ChordDiagnosis
}

export interface FingerPosition {
  string: number
  fret: number
  finger: number
  label: string
}

export interface ChordInfo {
  name: string
  fingers: FingerPosition[]
  openStrings: number[]
  mutedStrings: number[]
  tips: string[]
}

export interface TutorialStep {
  title: string
  content: string
  illustration: string
}

export interface Exercise {
  id: string
  type: 'single_chord' | 'chord_switch' | 'progression' | 'song' | 'tutorial'
  chords: string[]
  repetitions: number
  minAccuracy: number
  bpm?: number
  tutorialSteps?: TutorialStep[]
}

export interface Lesson {
  id: string
  title: string
  description: string
  exercises: Exercise[]
  unlockRequirement?: number
}

export interface Module {
  id: string
  title: string
  description: string
  lessons: Lesson[]
  icon: string
}

export interface Course {
  title: string
  modules: Module[]
}

export interface SongSection {
  lyric: string
  chord: string
  beats: number
}

export interface Song {
  id: string
  title: string
  artist: string
  bpm: number
  sections: SongSection[]
}

export interface ChordStat {
  chordName: string
  attempts: number
  correct: number
  accuracy: number
  avgResponseTimeMs: number
}

export interface LessonProgress {
  lessonId: string
  moduleId: string
  accuracy: number
  completed: boolean
  completedAt?: string
}

export interface UserProgress {
  lessons: LessonProgress[]
  chordStats: ChordStat[]
}

export interface SessionEntry {
  chordExpected: string
  chordDetected: string
  similarity: number
  responseTimeMs: number
  timestamp: string
}

declare global {
  interface Window {
    electronAPI?: {
      getBackendUrl: () => Promise<string>
      getWsUrl: () => Promise<string>
    }
  }
}
