import type { FeedbackStatus } from '../../types'
import ChordDisplay from './ChordDisplay'
import FeedbackIndicator from './FeedbackIndicator'
import MicrophoneStatus from './MicrophoneStatus'

interface SongSection {
  lyric: string
  chord: string
  beats: number
}

interface Song {
  id: string
  title: string
  artist: string
  bpm: number
  sections: SongSection[]
}

interface SongViewProps {
  song: Song
  currentIndex: number
  feedbackStatus: FeedbackStatus
  similarity?: number
  micLevel: number
  isCapturing: boolean
  error: string | null
  holdProgress: number
  onStart: () => void
}

export default function SongView({
  song,
  currentIndex,
  feedbackStatus,
  similarity,
  micLevel,
  isCapturing,
  error,
  holdProgress,
  onStart,
}: SongViewProps) {
  const sections = song.sections
  const currentSection = sections[currentIndex] || sections[0]
  const progress = ((currentIndex + 1) / sections.length) * 100

  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col gap-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-200">{song.title}</h2>
        <p className="text-sm text-gray-500">{song.artist} — {song.bpm} BPM</p>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-gray-800">
        <div
          className="h-full rounded-full bg-brand-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        {currentSection.lyric && (
          <p className="max-w-md text-center text-lg italic text-gray-300">
            "{currentSection.lyric}"
          </p>
        )}

        <ChordDisplay chord={currentSection.chord} status={feedbackStatus} />

        {holdProgress > 0 && (
          <div className="w-48">
            <div className="h-1.5 overflow-hidden rounded-full bg-gray-800">
              <div
                className="h-full rounded-full bg-correct transition-all"
                style={{ width: `${holdProgress * 100}%` }}
              />
            </div>
          </div>
        )}

        <FeedbackIndicator status={feedbackStatus} similarity={similarity} />
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="flex gap-1">
          {sections.map((section, i) => (
            <div
              key={i}
              className={`flex shrink-0 flex-col items-center rounded-lg px-3 py-2 text-xs transition-all ${
                i === currentIndex
                  ? 'bg-brand-600/20 text-brand-400 ring-1 ring-brand-500/30'
                  : i < currentIndex
                    ? 'bg-correct/10 text-correct/60'
                    : 'bg-gray-800/50 text-gray-600'
              }`}
            >
              <span className="font-bold">{section.chord}</span>
              {section.lyric && (
                <span className="mt-0.5 max-w-[80px] truncate text-[10px] opacity-60">
                  {section.lyric}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-800 pt-4">
        <MicrophoneStatus level={micLevel} isActive={isCapturing} error={error} />

        {!isCapturing && (
          <button
            onClick={onStart}
            className="rounded-xl bg-brand-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Tocar Música
          </button>
        )}
      </div>
    </div>
  )
}
