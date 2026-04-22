import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { LessonProgress } from '../../types'

interface EvolutionChartProps {
  progress: LessonProgress[]
}

export default function EvolutionChart({ progress }: EvolutionChartProps) {
  const data = progress
    .filter((p) => p.completedAt)
    .sort((a, b) => (a.completedAt || '').localeCompare(b.completedAt || ''))
    .map((p, i) => ({
      session: i + 1,
      accuracy: Math.round(p.accuracy * 100),
      lesson: p.lessonId,
    }))

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
        Evolução ao Longo do Tempo
      </h3>

      {data.length < 2 ? (
        <p className="py-8 text-center text-sm text-gray-600">
          Complete mais lições para ver seu gráfico de evolução.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="session" stroke="#6b7280" fontSize={12} label={{ value: 'Sessão', position: 'insideBottom', offset: -5, fill: '#6b7280', fontSize: 11 }} />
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
            <Line
              type="monotone"
              dataKey="accuracy"
              stroke="#6172f3"
              strokeWidth={2}
              dot={{ fill: '#6172f3', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
