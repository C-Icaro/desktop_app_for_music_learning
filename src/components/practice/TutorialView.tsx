import { useState } from 'react'

interface TutorialStep {
  title: string
  content: string
  illustration: string
}

interface TutorialViewProps {
  lessonTitle: string
  steps: TutorialStep[]
  onComplete: () => void
}

const ILLUSTRATIONS: Record<string, JSX.Element> = {
  body: (
    <svg viewBox="0 0 200 260" className="h-48 w-auto">
      <ellipse cx="100" cy="160" rx="70" ry="85" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-700" />
      <circle cx="100" cy="155" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-amber-900" />
      <rect x="95" y="20" width="10" height="140" rx="3" fill="currentColor" className="text-amber-800" />
      <text x="100" y="280" textAnchor="middle" className="fill-gray-400 text-[9px]">Corpo</text>
      <line x1="60" y1="155" x2="85" y2="155" stroke="currentColor" strokeWidth="1" className="text-gray-500" strokeDasharray="3" />
      <text x="45" y="158" textAnchor="middle" className="fill-gray-500 text-[8px]">Boca</text>
      <line x1="110" y1="60" x2="140" y2="50" stroke="currentColor" strokeWidth="1" className="text-gray-500" strokeDasharray="3" />
      <text x="155" y="53" textAnchor="middle" className="fill-gray-500 text-[8px]">Braço</text>
    </svg>
  ),
  neck: (
    <svg viewBox="0 0 220 140" className="h-36 w-auto">
      <rect x="10" y="10" width="200" height="120" rx="4" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-800" />
      {[50, 90, 130, 170].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="10" x2={x} y2="130" stroke="currentColor" strokeWidth="2" className="text-gray-500" />
          <text x={x - 20} y="8" textAnchor="middle" className="fill-gray-400 text-[8px]">Casa {i + 1}</text>
        </g>
      ))}
      {[30, 50, 70, 90, 110].map((y, i) => (
        <line key={i} x1="10" y1={y} x2="210" y2={y} stroke="currentColor" strokeWidth="1" className="text-gray-600" />
      ))}
      <text x="115" y="146" textAnchor="middle" className="fill-gray-400 text-[9px]">Trastes dividem o braço em casas</text>
    </svg>
  ),
  strings: (
    <svg viewBox="0 0 200 160" className="h-36 w-auto">
      {['E', 'A', 'D', 'G', 'B', 'e'].map((name, i) => {
        const y = 20 + i * 24
        const thickness = [2.5, 2, 1.8, 1.4, 1.1, 0.8][i]
        return (
          <g key={i}>
            <line x1="30" y1={y} x2="180" y2={y} stroke="currentColor" strokeWidth={thickness} className="text-gray-400" />
            <text x="20" y={y + 4} textAnchor="end" className="fill-gray-300 text-[10px] font-bold">{name}</text>
            <text x="190" y={y + 4} textAnchor="start" className="fill-gray-500 text-[9px]">{i + 1 === 6 ? '6ª (grossa)' : i + 1 === 1 ? '1ª (fina)' : `${6 - i}ª`}</text>
          </g>
        )
      })}
    </svg>
  ),
  tuners: (
    <svg viewBox="0 0 160 120" className="h-32 w-auto">
      <rect x="50" y="10" width="60" height="100" rx="8" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-800" />
      {[0, 1, 2].map((i) => (
        <g key={`l${i}`}>
          <circle cx="35" cy={30 + i * 28} r="8" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400" />
          <line x1="43" y1={30 + i * 28} x2="50" y2={30 + i * 28} stroke="currentColor" strokeWidth="1" className="text-gray-500" />
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={`r${i}`}>
          <circle cx="125" cy={30 + i * 28} r="8" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400" />
          <line x1="110" y1={30 + i * 28} x2="117" y2={30 + i * 28} stroke="currentColor" strokeWidth="1" className="text-gray-500" />
        </g>
      ))}
      <text x="80" y="125" textAnchor="middle" className="fill-gray-400 text-[9px]">Tarraxas (mão da guitarra)</text>
    </svg>
  ),
  sitting: (
    <svg viewBox="0 0 160 160" className="h-36 w-auto">
      <circle cx="80" cy="25" r="15" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400" />
      <line x1="80" y1="40" x2="80" y2="100" stroke="currentColor" strokeWidth="2" className="text-gray-400" />
      <line x1="80" y1="100" x2="55" y2="140" stroke="currentColor" strokeWidth="2" className="text-gray-400" />
      <line x1="80" y1="100" x2="105" y2="140" stroke="currentColor" strokeWidth="2" className="text-gray-400" />
      <ellipse cx="105" cy="85" rx="25" ry="35" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-700" transform="rotate(-15, 105, 85)" />
      <line x1="80" y1="55" x2="55" y2="80" stroke="currentColor" strokeWidth="2" className="text-gray-400" />
      <line x1="80" y1="55" x2="120" y2="60" stroke="currentColor" strokeWidth="2" className="text-gray-400" />
      <text x="80" y="158" textAnchor="middle" className="fill-gray-400 text-[9px]">Guitarra apoiada na perna</text>
    </svg>
  ),
  left_hand: (
    <svg viewBox="0 0 120 140" className="h-36 w-auto">
      <rect x="30" y="10" width="60" height="100" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-amber-800" />
      <circle cx="50" cy="45" r="7" fill="currentColor" className="text-brand-500" />
      <text x="50" y="48" textAnchor="middle" className="fill-white text-[9px] font-bold">1</text>
      <text x="50" y="65" textAnchor="middle" className="fill-gray-500 text-[7px]">ponta do dedo</text>
      <ellipse cx="15" cy="55" rx="8" ry="25" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-500" />
      <text x="15" y="90" textAnchor="middle" className="fill-gray-500 text-[7px]">polegar</text>
      <text x="60" y="130" textAnchor="middle" className="fill-gray-400 text-[8px]">Polegar atrás, dedos curvados</text>
    </svg>
  ),
  right_hand: (
    <svg viewBox="0 0 160 100" className="h-28 w-auto">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1="30" y1={15 + i * 14} x2="130" y2={15 + i * 14} stroke="currentColor" strokeWidth={[2, 1.7, 1.4, 1.1, 0.9, 0.7][i]} className="text-gray-500" />
      ))}
      <path d="M 85 8 L 85 92" stroke="currentColor" strokeWidth="3" className="text-brand-500" strokeLinecap="round" />
      <path d="M 83 8 L 87 8 L 85 3 Z" fill="currentColor" className="text-brand-500" />
      <text x="105" y="60" className="fill-gray-400 text-[8px]">Passe o polegar</text>
      <text x="105" y="70" className="fill-gray-400 text-[8px]">de cima para baixo</text>
    </svg>
  ),
  string_names: (
    <svg viewBox="0 0 240 160" className="h-40 w-auto">
      {['E (Mi grave)', 'A (Lá)', 'D (Ré)', 'G (Sol)', 'B (Si)', 'e (Mi agudo)'].map((name, i) => {
        const y = 15 + i * 24
        const thickness = [2.5, 2, 1.8, 1.4, 1.1, 0.8][i]
        return (
          <g key={i}>
            <circle cx="20" cy={y} r="10" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-brand-500" />
            <text x="20" y={y + 4} textAnchor="middle" className="fill-brand-400 text-[9px] font-bold">{6 - i}</text>
            <line x1="35" y1={y} x2="130" y2={y} stroke="currentColor" strokeWidth={thickness} className="text-gray-500" />
            <text x="140" y={y + 4} textAnchor="start" className="fill-gray-300 text-[10px]">{name}</text>
          </g>
        )
      })}
    </svg>
  ),
  thick_thin: (
    <svg viewBox="0 0 200 80" className="h-24 w-auto">
      <line x1="20" y1="20" x2="180" y2="20" stroke="currentColor" strokeWidth="4" className="text-gray-400" />
      <text x="100" y="15" textAnchor="middle" className="fill-gray-300 text-[10px] font-bold">6ª corda — GROSSA (em cima)</text>
      <line x1="20" y1="60" x2="180" y2="60" stroke="currentColor" strokeWidth="0.8" className="text-gray-400" />
      <text x="100" y="75" textAnchor="middle" className="fill-gray-300 text-[10px] font-bold">1ª corda — FINA (embaixo)</text>
    </svg>
  ),
  finger_numbers: (
    <svg viewBox="0 0 180 180" className="h-44 w-auto">
      <ellipse cx="90" cy="140" rx="40" ry="30" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600" />
      {[
        { x: 50, y: 70, f: 1, c: 'text-blue-500', label: 'Indicador' },
        { x: 75, y: 45, f: 2, c: 'text-green-500', label: 'Médio' },
        { x: 100, y: 40, f: 3, c: 'text-orange-500', label: 'Anelar' },
        { x: 125, y: 60, f: 4, c: 'text-red-500', label: 'Mindinho' },
      ].map(({ x, y, f, c, label }) => (
        <g key={f}>
          <ellipse cx={x} cy={y} rx="12" ry="18" fill="none" stroke="currentColor" strokeWidth="2" className={c} />
          <circle cx={x} cy={y - 5} r="8" fill="currentColor" className={c} />
          <text x={x} y={y - 2} textAnchor="middle" className="fill-white text-[10px] font-bold">{f}</text>
          <text x={x} y={y + 25} textAnchor="middle" className="fill-gray-400 text-[7px]">{label}</text>
        </g>
      ))}
      <text x="30" y="140" textAnchor="middle" className="fill-gray-500 text-[8px]">Polegar</text>
      <text x="30" y="150" textAnchor="middle" className="fill-gray-500 text-[8px]">(atrás)</text>
    </svg>
  ),
  fingertips: (
    <svg viewBox="0 0 200 100" className="h-28 w-auto">
      <rect x="60" y="30" width="80" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-amber-800" />
      <line x1="60" y1="50" x2="140" y2="50" stroke="currentColor" strokeWidth="1" className="text-gray-600" />
      <ellipse cx="100" cy="30" rx="8" ry="14" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-500" />
      <circle cx="100" cy="23" r="4" fill="currentColor" className="text-green-500" />
      <text x="100" y="80" textAnchor="middle" className="fill-correct text-[9px]">Ponta do dedo = correto</text>
      <ellipse cx="40" cy="35" rx="14" ry="8" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-500" transform="rotate(-20, 40, 35)" />
      <text x="40" y="80" textAnchor="middle" className="fill-incorrect text-[9px]">Achatado = errado</text>
    </svg>
  ),
  diagram_overview: (
    <svg viewBox="0 0 200 160" className="h-40 w-auto">
      {['E', 'A', 'D', 'G', 'B', 'e'].map((s, i) => (
        <g key={i}>
          <line x1={30 + i * 28} y1="30" x2={30 + i * 28} y2="140" stroke="currentColor" strokeWidth={[2, 1.7, 1.4, 1.2, 1, 0.8][i]} className="text-gray-500" />
          <text x={30 + i * 28} y="22" textAnchor="middle" className="fill-gray-300 text-[9px] font-bold">{s}</text>
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="25" y1={45 + i * 28} x2="175" y2={45 + i * 28} stroke="currentColor" strokeWidth="1.5" className="text-gray-600" />
      ))}
      <text x="12" y="58" textAnchor="middle" className="fill-gray-500 text-[8px]">1</text>
      <text x="12" y="86" textAnchor="middle" className="fill-gray-500 text-[8px]">2</text>
      <text x="12" y="114" textAnchor="middle" className="fill-gray-500 text-[8px]">3</text>
      <text x="100" y="156" textAnchor="middle" className="fill-gray-400 text-[8px]">Cordas = colunas, Casas = linhas</text>
    </svg>
  ),
  diagram_dots: (
    <svg viewBox="0 0 200 140" className="h-36 w-auto">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={30 + i * 28} y1="20" x2={30 + i * 28} y2="110" stroke="currentColor" strokeWidth="1" className="text-gray-600" />
      ))}
      {[0, 1, 2].map((i) => (
        <line key={i} x1="25" y1={35 + i * 28} x2="175" y2={35 + i * 28} stroke="currentColor" strokeWidth="1.5" className="text-gray-600" />
      ))}
      <circle cx={30 + 1 * 28} cy={35 + 14} r="9" fill="currentColor" className="text-green-500" />
      <text x={30 + 1 * 28} y={35 + 18} textAnchor="middle" className="fill-white text-[9px] font-bold">2</text>
      <circle cx={30 + 2 * 28} cy={35 + 14} r="9" fill="currentColor" className="text-orange-500" />
      <text x={30 + 2 * 28} y={35 + 18} textAnchor="middle" className="fill-white text-[9px] font-bold">3</text>
      <text x="100" y="130" textAnchor="middle" className="fill-gray-400 text-[8px]">Cor e número = qual dedo usar</text>
    </svg>
  ),
  diagram_xo: (
    <svg viewBox="0 0 200 100" className="h-28 w-auto">
      <text x="30" y="25" textAnchor="middle" className="fill-incorrect text-[16px] font-bold">X</text>
      <text x="80" y="25" textAnchor="middle" className="fill-gray-300 text-[16px] font-bold">O</text>
      <text x="30" y="50" textAnchor="middle" className="fill-gray-400 text-[9px]">Não toque</text>
      <text x="30" y="62" textAnchor="middle" className="fill-gray-400 text-[9px]">esta corda</text>
      <text x="80" y="50" textAnchor="middle" className="fill-gray-400 text-[9px]">Toque solta</text>
      <text x="80" y="62" textAnchor="middle" className="fill-gray-400 text-[9px]">(sem apertar)</text>
      <circle cx="150" cy="18" r="10" fill="currentColor" className="text-blue-500" />
      <text x="150" y="22" textAnchor="middle" className="fill-white text-[10px] font-bold">1</text>
      <text x="150" y="50" textAnchor="middle" className="fill-gray-400 text-[9px]">Aperte com</text>
      <text x="150" y="62" textAnchor="middle" className="fill-gray-400 text-[9px]">o dedo 1</text>
    </svg>
  ),
}

function getIllustration(key: string): JSX.Element {
  return ILLUSTRATIONS[key] || (
    <div className="flex h-32 w-32 items-center justify-center rounded-xl bg-gray-800 text-4xl">🎸</div>
  )
}

export default function TutorialView({ lessonTitle, steps, onComplete }: TutorialViewProps) {
  const [currentStep, setCurrentStep] = useState(0)

  const step = steps[currentStep]
  const isLast = currentStep === steps.length - 1

  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center gap-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-200">{lessonTitle}</h3>
        <p className="mt-1 text-xs text-gray-500">
          {currentStep + 1} de {steps.length}
        </p>
      </div>

      <div className="flex w-full items-center gap-2">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i <= currentStep ? 'bg-brand-500' : 'bg-gray-800'
            }`}
          />
        ))}
      </div>

      <div className="w-full rounded-2xl border border-gray-800 bg-gray-900/60 p-8">
        <h4 className="mb-4 text-center text-xl font-bold text-gray-100">{step.title}</h4>

        <div className="mb-6 flex justify-center">{getIllustration(step.illustration)}</div>

        <div className="space-y-2 text-center">
          {step.content.split('\n').map((line, i) => (
            <p key={i} className={`text-sm leading-relaxed ${line.trim() === '' ? 'h-2' : 'text-gray-300'}`}>
              {line}
            </p>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        {currentStep > 0 && (
          <button
            onClick={() => setCurrentStep((s) => s - 1)}
            className="rounded-xl border border-gray-700 px-6 py-2.5 text-sm text-gray-300 transition-colors hover:bg-gray-800"
          >
            Anterior
          </button>
        )}
        <button
          onClick={() => {
            if (isLast) {
              onComplete()
            } else {
              setCurrentStep((s) => s + 1)
            }
          }}
          className="rounded-xl bg-brand-600 px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          {isLast ? 'Concluir' : 'Próximo'}
        </button>
      </div>
    </div>
  )
}
