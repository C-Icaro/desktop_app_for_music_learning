import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect, useCallback, useRef } from 'react'
import courseData from '../../data/course.json'
import ChordDisplay from './ChordDisplay'
import NextChord from './NextChord'
import FeedbackIndicator from './FeedbackIndicator'
import MicrophoneStatus from './MicrophoneStatus'
import ResultsScreen from './ResultsScreen'
import SongView from './SongView'
import TutorialView from './TutorialView'
import StepByStepGuide from './StepByStepGuide'
import { useAudioCapture } from '../../hooks/useAudioCapture'
import { useChordFeedback } from '../../hooks/useChordFeedback'
import { useProgress } from '../../hooks/useProgress'
import type { FeedbackStatus, TutorialStep } from '../../types'

const HOLD_TIME_MS = 1500

type Phase = 'tutorial' | 'step-by-step' | 'practice' | 'results'

export default function PracticeScreen() {
  const { moduleId, lessonId } = useParams<{ moduleId: string; lessonId: string }>()
  const navigate = useNavigate()

  const mod = courseData.modules.find((m) => m.id === moduleId)
  const lesson = mod?.lessons.find((l) => l.id === lessonId)
  const exercise = lesson?.exercises[0]

  const isTutorial = exercise?.type === 'tutorial'
  const isSong = exercise?.type === 'song'
  const isSingleChord = exercise?.type === 'single_chord'

  const tutorialSteps = (exercise as unknown as { tutorialSteps?: TutorialStep[] })?.tutorialSteps

  const hasStepByStep = isSingleChord && exercise.chords.length === 1

  const getInitialPhase = (): Phase => {
    if (isTutorial && tutorialSteps?.length) return 'tutorial'
    if (hasStepByStep) return 'step-by-step'
    return 'practice'
  }

  const [phase, setPhase] = useState<Phase>(getInitialPhase)
  const [showStepByStep, setShowStepByStep] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [holdProgress, setHoldProgress] = useState(0)
  const holdStart = useRef<number | null>(null)
  const holdTimer = useRef<number>(0)

  const { completeLessonIfPassed } = useProgress()

  const {
    currentFeedback,
    history,
    handleFeedback,
    getAccuracy,
    getChordAccuracies,
    clearHistory,
    resetTimer,
  } = useChordFeedback()

  const { isCapturing, micLevel, error, startCapture, stopCapture, setExpectedChord } =
    useAudioCapture({ onFeedback: handleFeedback })

  const chords = exercise?.chords || []
  const totalSteps = chords.length
  const currentChord = chords[currentIndex] || ''
  const nextChord = currentIndex < totalSteps - 1 ? chords[currentIndex + 1] : null

  useEffect(() => {
    if (currentChord && phase === 'practice') {
      setExpectedChord(currentChord)
    }
  }, [currentChord, setExpectedChord, phase])

  const feedbackStatus: FeedbackStatus = currentFeedback?.status || 'waiting'

  const advanceToNext = useCallback(() => {
    holdStart.current = null
    setHoldProgress(0)
    cancelAnimationFrame(holdTimer.current)

    if (currentIndex < totalSteps - 1) {
      setCurrentIndex((i) => i + 1)
      resetTimer()
    } else {
      stopCapture()
      setPhase('results')
    }
  }, [currentIndex, totalSteps, resetTimer, stopCapture])

  useEffect(() => {
    if (feedbackStatus === 'correct' && phase === 'practice') {
      if (!holdStart.current) {
        holdStart.current = Date.now()
      }

      const animate = () => {
        if (!holdStart.current) return
        const elapsed = Date.now() - holdStart.current
        const progress = Math.min(elapsed / HOLD_TIME_MS, 1)
        setHoldProgress(progress)

        if (progress >= 1) {
          advanceToNext()
        } else {
          holdTimer.current = requestAnimationFrame(animate)
        }
      }
      holdTimer.current = requestAnimationFrame(animate)

      return () => cancelAnimationFrame(holdTimer.current)
    } else {
      holdStart.current = null
      setHoldProgress(0)
      cancelAnimationFrame(holdTimer.current)
    }
  }, [feedbackStatus, phase, advanceToNext])

  const handleStart = () => {
    clearHistory()
    setCurrentIndex(0)
    setPhase('practice')
    startCapture()
  }

  const handleRepeat = () => {
    clearHistory()
    setCurrentIndex(0)
    setPhase('practice')
    startCapture()
  }

  const handleFinish = async () => {
    if (!exercise || !moduleId || !lessonId) return
    const accuracy = getAccuracy()
    await completeLessonIfPassed(lessonId, moduleId, accuracy, exercise.minAccuracy)
    navigate(`/course/${moduleId}`)
  }

  const handleTutorialComplete = () => {
    if (!moduleId || !lessonId) return
    completeLessonIfPassed(lessonId, moduleId, 1.0, 0)
    navigate(`/course/${moduleId}`)
  }

  if (!mod || !lesson || !exercise) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-gray-500">Lição não encontrada.</p>
      </div>
    )
  }

  if (phase === 'tutorial' && tutorialSteps?.length) {
    return (
      <TutorialView
        lessonTitle={lesson.title}
        steps={tutorialSteps}
        onComplete={handleTutorialComplete}
      />
    )
  }

  if (phase === 'step-by-step' || showStepByStep) {
    const chord = chords[0] || ''
    return (
      <StepByStepGuide
        chord={chord}
        onComplete={() => {
          setShowStepByStep(false)
          setPhase('practice')
        }}
      />
    )
  }

  if (phase === 'results') {
    return (
      <ResultsScreen
        accuracy={getAccuracy()}
        minAccuracy={exercise.minAccuracy}
        chordAccuracies={getChordAccuracies()}
        totalAttempts={history.length}
        onRepeat={handleRepeat}
        onFinish={handleFinish}
      />
    )
  }

  if (isSong) {
    const songs = (courseData as unknown as {
      songs: Array<{
        id: string; title: string; artist: string; bpm: number;
        sections: Array<{ lyric: string; chord: string; beats: number }>
      }>
    }).songs
    const songData = songs?.find(s => s.title === lesson.title)

    if (songData) {
      return (
        <SongView
          song={songData}
          currentIndex={currentIndex}
          feedbackStatus={feedbackStatus}
          similarity={currentFeedback?.similarity}
          micLevel={micLevel}
          isCapturing={isCapturing}
          error={error}
          holdProgress={holdProgress}
          onStart={handleStart}
        />
      )
    }
  }

  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center gap-6">
      <div className="mb-2 text-center">
        <h3 className="text-lg font-semibold text-gray-200">{lesson.title}</h3>
        <p className="text-sm text-gray-500">{lesson.description}</p>
      </div>

      <div className="flex w-full items-center gap-4">
        <div className="flex-1">
          <div className="h-2 overflow-hidden rounded-full bg-gray-800">
            <div
              className="h-full rounded-full bg-brand-500 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / totalSteps) * 100}%` }}
            />
          </div>
        </div>
        <span className="text-sm text-gray-500">
          {currentIndex + 1} / {totalSteps}
        </span>
      </div>

      <div className="flex items-start gap-8">
        <ChordDisplay chord={currentChord} status={feedbackStatus} />
        <div className="flex flex-col gap-4 pt-4">
          <NextChord chord={nextChord} />
          {holdProgress > 0 && (
            <div className="h-1.5 overflow-hidden rounded-full bg-gray-800">
              <div
                className="h-full rounded-full bg-correct transition-all"
                style={{ width: `${holdProgress * 100}%` }}
              />
            </div>
          )}
        </div>
      </div>

      <FeedbackIndicator
        status={feedbackStatus}
        similarity={currentFeedback?.similarity}
        chord={currentChord}
        diagnosis={currentFeedback?.diagnosis}
      />

      <MicrophoneStatus level={micLevel} isActive={isCapturing} error={error} />

      {!isCapturing && (
        <div className="flex flex-col items-center gap-3">
          <button
            onClick={handleStart}
            className="rounded-xl bg-brand-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Iniciar Prática
          </button>
          {hasStepByStep && (
            <button
              onClick={() => setShowStepByStep(true)}
              className="text-xs text-gray-500 transition-colors hover:text-gray-300"
            >
              Ver passo a passo do acorde
            </button>
          )}
        </div>
      )}

      {isCapturing && (
        <div className="flex gap-3">
          <button
            onClick={() => {
              stopCapture()
              handleRepeat()
            }}
            className="rounded-xl border border-gray-700 px-6 py-2.5 text-sm text-gray-300 transition-colors hover:bg-gray-800"
          >
            Repetir Trecho
          </button>
          <button
            onClick={advanceToNext}
            className="rounded-xl border border-gray-700 px-6 py-2.5 text-sm text-gray-300 transition-colors hover:bg-gray-800"
          >
            Pular
          </button>
          {hasStepByStep && (
            <button
              onClick={() => {
                stopCapture()
                setShowStepByStep(true)
              }}
              className="rounded-xl border border-gray-700 px-6 py-2.5 text-sm text-gray-300 transition-colors hover:bg-gray-800"
            >
              Passo a passo
            </button>
          )}
        </div>
      )}
    </div>
  )
}
