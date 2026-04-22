interface NextChordProps {
  chord: string | null
  label?: string
}

export default function NextChord({ chord, label = 'Próximo' }: NextChordProps) {
  if (!chord) return null

  return (
    <div className="flex items-center gap-3 rounded-xl border border-gray-800 bg-gray-900/50 px-4 py-3">
      <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
        {label}
      </span>
      <span className="text-2xl font-bold text-gray-300">{chord}</span>
    </div>
  )
}
