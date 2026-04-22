interface LessonCardProps {
  title: string
  description: string
  unlocked: boolean
  completed: boolean
  accuracy?: number
  onClick: () => void
}

export default function LessonCard({
  title,
  description,
  unlocked,
  completed,
  accuracy,
  onClick,
}: LessonCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={!unlocked}
      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all ${
        unlocked
          ? completed
            ? 'border-correct/20 bg-correct/5 hover:border-correct/40'
            : 'border-gray-800 bg-gray-900/50 hover:border-gray-700 hover:bg-gray-900'
          : 'cursor-not-allowed border-gray-800/30 bg-gray-900/10 opacity-40'
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
          completed
            ? 'bg-correct/20 text-correct'
            : unlocked
              ? 'bg-gray-800 text-gray-300'
              : 'bg-gray-800/50 text-gray-600'
        }`}
      >
        {completed ? '✓' : unlocked ? '▸' : '🔒'}
      </div>

      <div className="flex-1">
        <h4 className="text-sm font-semibold text-gray-200">{title}</h4>
        <p className="mt-0.5 text-xs text-gray-500">{description}</p>
      </div>

      {completed && accuracy !== undefined && (
        <span className="text-sm font-medium text-correct">
          {(accuracy * 100).toFixed(0)}%
        </span>
      )}
    </button>
  )
}
