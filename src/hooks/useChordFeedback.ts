import { useState, useCallback, useRef } from 'react'
import type { ChordFeedback, ChordDiagnosis, FeedbackStatus, LikelyIssue } from '../types'

interface FeedbackHistory {
  chord: string
  status: FeedbackStatus
  similarity: number
  timestamp: number
  responseTimeMs: number
}

export function useChordFeedback() {
  const [currentFeedback, setCurrentFeedback] = useState<ChordFeedback | null>(null)
  const [history, setHistory] = useState<FeedbackHistory[]>([])
  const chordStartTime = useRef<number>(Date.now())

  const resetTimer = useCallback(() => {
    chordStartTime.current = Date.now()
  }, [])

  const handleFeedback = useCallback(
    (data: {
      chord_detected: string
      expected: string
      similarity: number
      status: string
      diagnosis?: {
        detected_notes: string[]
        expected_notes: string[]
        missing_notes: string[]
        extra_notes: string[]
        likely_issue: string
      }
    }) => {
      let diagnosis: ChordDiagnosis | undefined
      if (data.diagnosis) {
        diagnosis = {
          detectedNotes: data.diagnosis.detected_notes,
          expectedNotes: data.diagnosis.expected_notes,
          missingNotes: data.diagnosis.missing_notes,
          extraNotes: data.diagnosis.extra_notes,
          likelyIssue: data.diagnosis.likely_issue as LikelyIssue,
        }
      }

      const feedback: ChordFeedback = {
        chordDetected: data.chord_detected,
        expected: data.expected,
        similarity: data.similarity,
        status: data.status as FeedbackStatus,
        diagnosis,
      }
      setCurrentFeedback(feedback)

      if (data.status === 'correct' || data.status === 'partial') {
        const responseTimeMs = Date.now() - chordStartTime.current
        setHistory((prev) => [
          ...prev,
          {
            chord: data.expected,
            status: data.status as FeedbackStatus,
            similarity: data.similarity,
            timestamp: Date.now(),
            responseTimeMs,
          },
        ])
      }
    },
    [],
  )

  const getAccuracy = useCallback(() => {
    if (history.length === 0) return 0
    const correct = history.filter((h) => h.status === 'correct').length
    return correct / history.length
  }, [history])

  const getChordAccuracies = useCallback(() => {
    const map: Record<string, { correct: number; total: number }> = {}
    for (const h of history) {
      if (!map[h.chord]) map[h.chord] = { correct: 0, total: 0 }
      map[h.chord].total++
      if (h.status === 'correct') map[h.chord].correct++
    }
    return Object.entries(map).map(([chord, stats]) => ({
      chord,
      accuracy: stats.correct / stats.total,
      correct: stats.correct,
      total: stats.total,
    }))
  }, [history])

  const clearHistory = useCallback(() => {
    setHistory([])
    setCurrentFeedback(null)
  }, [])

  return {
    currentFeedback,
    history,
    handleFeedback,
    getAccuracy,
    getChordAccuracies,
    clearHistory,
    resetTimer,
  }
}
