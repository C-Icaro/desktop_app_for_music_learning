import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import type { ChordStat } from '../../types'

interface ChordAccuracyProps {
  stats: ChordStat[]
}

export default function ChordAccuracy({ stats }: ChordAccuracyProps) {
  const data = stats
    .filter((s) => s.attempts > 0)
    .map((s) => ({
      chord: s.chordName,
      accuracy: Math.round(s.accuracy * 100),
      attempts: s.attempts,
    }))
    .sort((a, b) => b.accuracy - a.accuracy)

  const getColor = (accuracy: number) => {
    if (accuracy >= 70) return '#16a34a'
    if (accuracy >= 50) return '#d97706'
    return '#dc2626'
  }

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
        Taxa de Acerto por Acorde
      </h3>

      {data.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-600">
          Pratique para ver suas estatísticas aqui.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="chord" stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} domain={[0, 100]} unit="%" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111827',
                border: '1px solid #374151',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value: number) => [`${value}%`, 'Acerto']}
            />
            <Bar dataKey="accuracy" radius={[4, 4, 0, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={getColor(entry.accuracy)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
