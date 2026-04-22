interface MicrophoneStatusProps {
  level: number
  isActive: boolean
  error?: string | null
}

export default function MicrophoneStatus({ level, isActive, error }: MicrophoneStatusProps) {
  const bars = 20
  const activeBars = Math.round(level * bars)

  if (error) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-incorrect/30 bg-incorrect/10 px-3 py-2">
        <span className="text-xs text-incorrect">{error}</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <div
        className={`h-2.5 w-2.5 rounded-full ${
          isActive ? 'animate-pulse bg-correct' : 'bg-gray-600'
        }`}
      />
      <span className="text-xs text-gray-500">
        {isActive ? 'Ouvindo' : 'Microfone off'}
      </span>

      <div className="flex gap-0.5">
        {Array.from({ length: bars }).map((_, i) => (
          <div
            key={i}
            className={`h-4 w-1 rounded-full transition-colors ${
              i < activeBars
                ? i < bars * 0.6
                  ? 'bg-correct'
                  : i < bars * 0.85
                    ? 'bg-partial'
                    : 'bg-incorrect'
                : 'bg-gray-800'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
