import { useState } from 'react'
import FretboardDiagram, { FingerLegend } from './FretboardDiagram'
import { CHORD_DATA } from './chordData'
import type { FingerPosition } from '../../types'

interface StepByStepGuideProps {
  chord: string
  onComplete: () => void
}

export default function StepByStepGuide({ chord, onComplete }: StepByStepGuideProps) {
  const data = CHORD_DATA[chord]
  const [currentStep, setCurrentStep] = useState(0)

  if (!data) {
    return (
      <div className="text-center text-gray-500">
        Dados não disponíveis para o acorde {chord}.
      </div>
    )
  }

  const totalSteps = data.fingers.length + 1
  const isFingerStep = currentStep < data.fingers.length
  const isLastStep = currentStep === totalSteps - 1

  const currentFinger: FingerPosition | null = isFingerStep ? data.fingers[currentStep] : null
  const highlightFinger = currentFinger?.finger

  const FINGER_NAMES = ['', 'Indicador', 'Médio', 'Anelar', 'Mindinho']
  const STRING_NAMES: Record<number, string> = {
    1: 'E agudo (1ª)',
    2: 'B (2ª)',
    3: 'G (3ª)',
    4: 'D (4ª)',
    5: 'A (5ª)',
    6: 'E grave (6ª)',
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-200">
          Montando o acorde {chord}
        </h3>
        <p className="mt-1 text-sm text-gray-500">{data.name} — passo a passo</p>
      </div>

      <div className="flex w-full items-center gap-1.5">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i <= currentStep ? 'bg-brand-500' : 'bg-gray-800'
            }`}
          />
        ))}
      </div>

      <div className="flex items-start gap-8">
        <FretboardDiagram
          fingers={data.fingers}
          openStrings={data.openStrings}
          mutedStrings={data.mutedStrings}
          highlightFinger={isFingerStep ? highlightFinger : undefined}
        />

        <div className="flex flex-col gap-4 pt-2">
          <FingerLegend
            fingers={data.fingers}
            highlightFinger={isFingerStep ? highlightFinger : undefined}
          />
        </div>
      </div>

      <div className="w-full rounded-xl border border-gray-800 bg-gray-900/60 p-5">
        {isFingerStep && currentFinger ? (
          <>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-400">
              Passo {currentStep + 1} de {totalSteps}
            </p>
            <p className="text-base text-gray-200">
              Coloque o <strong>dedo {currentFinger.finger} ({FINGER_NAMES[currentFinger.finger]})</strong> na{' '}
              <strong>corda {STRING_NAMES[currentFinger.string]}</strong>, <strong>casa {currentFinger.fret}</strong>.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Pressione com a ponta do dedo, bem perto do traste metálico.
            </p>
          </>
        ) : (
          <>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-correct">
              Todos os dedos posicionados
            </p>
            <p className="text-base text-gray-200">
              Agora toque todas as cordas de uma vez, de cima para baixo.
              {data.mutedStrings.length > 0 && (
                <span className="text-gray-400">
                  {' '}Exceto: {data.mutedStrings.map((s) => STRING_NAMES[s]).join(', ')}.
                </span>
              )}
            </p>
            {data.tips[0] && (
              <p className="mt-2 text-sm text-gray-500">{data.tips[0]}</p>
            )}
          </>
        )}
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
            if (isLastStep) {
              onComplete()
            } else {
              setCurrentStep((s) => s + 1)
            }
          }}
          className="rounded-xl bg-brand-600 px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          {isLastStep ? 'Começar Prática' : 'Próximo'}
        </button>
      </div>
    </div>
  )
}
