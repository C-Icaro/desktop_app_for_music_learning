import type { ChordInfo } from '../../types'

export const CHORD_DATA: Record<string, ChordInfo> = {
  Em: {
    name: 'Mi Menor',
    fingers: [
      { string: 5, fret: 2, finger: 2, label: 'corda A, casa 2' },
      { string: 4, fret: 2, finger: 3, label: 'corda D, casa 2' },
    ],
    openStrings: [6, 3, 2, 1],
    mutedStrings: [],
    tips: [
      'O acorde mais fácil! Só 2 dedos.',
      'Toque TODAS as 6 cordas.',
      'Dedos 2 e 3 lado a lado na casa 2.',
    ],
  },
  Am: {
    name: 'Lá Menor',
    fingers: [
      { string: 2, fret: 1, finger: 1, label: 'corda B, casa 1' },
      { string: 4, fret: 2, finger: 2, label: 'corda D, casa 2' },
      { string: 3, fret: 2, finger: 3, label: 'corda G, casa 2' },
    ],
    openStrings: [5, 1],
    mutedStrings: [6],
    tips: [
      '3 dedos próximos — padrão fácil de decorar.',
      'Não toque a 6ª corda (E grave).',
      'Dedo 1 na casa 1, dedos 2 e 3 na casa 2.',
    ],
  },
  D: {
    name: 'Ré Maior',
    fingers: [
      { string: 3, fret: 2, finger: 1, label: 'corda G, casa 2' },
      { string: 1, fret: 2, finger: 2, label: 'corda E agudo, casa 2' },
      { string: 2, fret: 3, finger: 3, label: 'corda B, casa 3' },
    ],
    openStrings: [4],
    mutedStrings: [6, 5],
    tips: [
      'Toque apenas as 4 cordas mais finas.',
      'Forma um triângulo pequeno com os dedos.',
      'Cuidado para não tocar as cordas E e A (grossas).',
    ],
  },
  G: {
    name: 'Sol Maior',
    fingers: [
      { string: 5, fret: 2, finger: 1, label: 'corda A, casa 2' },
      { string: 6, fret: 3, finger: 2, label: 'corda E grave, casa 3' },
      { string: 1, fret: 3, finger: 3, label: 'corda E agudo, casa 3' },
    ],
    openStrings: [4, 3, 2],
    mutedStrings: [],
    tips: [
      'Toque todas as 6 cordas.',
      'Dedos 2 e 3 ficam afastados nas pontas.',
      'Alongue os dedos — eles precisam alcançar a casa 3.',
    ],
  },
  C: {
    name: 'Dó Maior',
    fingers: [
      { string: 2, fret: 1, finger: 1, label: 'corda B, casa 1' },
      { string: 4, fret: 2, finger: 2, label: 'corda D, casa 2' },
      { string: 5, fret: 3, finger: 3, label: 'corda A, casa 3' },
    ],
    openStrings: [3, 1],
    mutedStrings: [6],
    tips: [
      'Não toque a 6ª corda (E grave).',
      'Cada dedo numa casa diferente (1, 2 e 3).',
      'Curvar bem os dedos para não abafar as cordas soltas.',
    ],
  },
  F: {
    name: 'Fá Maior',
    fingers: [
      { string: 2, fret: 1, finger: 1, label: 'corda B, casa 1' },
      { string: 1, fret: 1, finger: 1, label: 'corda E agudo, casa 1' },
      { string: 3, fret: 2, finger: 2, label: 'corda G, casa 2' },
      { string: 4, fret: 3, finger: 3, label: 'corda D, casa 3' },
    ],
    openStrings: [],
    mutedStrings: [6, 5],
    tips: [
      'Dedo 1 faz uma mini-pestana nas cordas 1 e 2.',
      'Toque apenas 4 cordas (D, G, B, e).',
      'Versão simplificada — sem pestana completa.',
    ],
  },
  Dm: {
    name: 'Ré Menor',
    fingers: [
      { string: 1, fret: 1, finger: 1, label: 'corda E agudo, casa 1' },
      { string: 3, fret: 2, finger: 2, label: 'corda G, casa 2' },
      { string: 2, fret: 3, finger: 3, label: 'corda B, casa 3' },
    ],
    openStrings: [4],
    mutedStrings: [6, 5],
    tips: [
      'Toque apenas 4 cordas (D, G, B, e).',
      'Parecido com D maior, mas dedo 1 desce para casa 1.',
    ],
  },
  A: {
    name: 'Lá Maior',
    fingers: [
      { string: 4, fret: 2, finger: 1, label: 'corda D, casa 2' },
      { string: 3, fret: 2, finger: 2, label: 'corda G, casa 2' },
      { string: 2, fret: 2, finger: 3, label: 'corda B, casa 2' },
    ],
    openStrings: [5, 1],
    mutedStrings: [6],
    tips: [
      '3 dedos lado a lado na mesma casa.',
      'Não toque a 6ª corda.',
    ],
  },
  E: {
    name: 'Mi Maior',
    fingers: [
      { string: 3, fret: 1, finger: 1, label: 'corda G, casa 1' },
      { string: 5, fret: 2, finger: 2, label: 'corda A, casa 2' },
      { string: 4, fret: 2, finger: 3, label: 'corda D, casa 2' },
    ],
    openStrings: [6, 2, 1],
    mutedStrings: [],
    tips: [
      'Toque todas as 6 cordas.',
      'Formato parecido com Am, mas uma corda acima.',
    ],
  },
}

export const CHORD_TIPS: Record<string, Record<string, string>> = {
  Em: {
    muted_string: 'Parece que uma corda está abafada. Verifique se os dedos 2 e 3 estão pressionando só as cordas A e D, sem encostar nas vizinhas.',
    wrong_fret: 'Confira se os dedos estão na casa 2 (entre o 1º e 2º traste).',
    extra_noise: 'Está soando alguma nota estranha. Em Em, todas as cordas devem soar — verifique se não está abafando nenhuma.',
    weak_signal: 'O som está fraco. Pressione as cordas com mais firmeza, com a ponta dos dedos bem perto do traste.',
  },
  Am: {
    muted_string: 'Uma nota parece abafada. Verifique se o dedo 1 (corda B, casa 1) está bem curvado e não encosta na corda E agudo.',
    wrong_fret: 'Confira as casas: dedo 1 na casa 1, dedos 2 e 3 na casa 2.',
    extra_noise: 'A corda E grave (6ª) não deve soar em Am. Tente não tocar ela ou encoste levemente o polegar.',
    weak_signal: 'Pressione mais forte com a ponta dos dedos, perto do traste metálico.',
  },
  D: {
    muted_string: 'Uma corda parece abafada. Em D, as cordas D, G, B e E agudo devem soar. Curve bem os dedos.',
    wrong_fret: 'Confira: dedo 1 na corda G casa 2, dedo 2 na corda E agudo casa 2, dedo 3 na corda B casa 3.',
    extra_noise: 'As cordas E grave e A não devem soar. Comece a palhetada na 4ª corda (D).',
    weak_signal: 'Pressione com mais firmeza. O dedo 3 na corda B casa 3 costuma ser o mais fraco — foque nele.',
  },
  G: {
    muted_string: 'Uma nota está faltando. Em G, todas as 6 cordas devem soar. Verifique se os dedos não estão abafando as cordas soltas.',
    wrong_fret: 'Confira as posições: dedo 1 corda A casa 2, dedo 2 corda E grave casa 3, dedo 3 corda E agudo casa 3.',
    extra_noise: 'Som estranho no G geralmente vem de dedos encostando em cordas vizinhas. Curve mais os dedos.',
    weak_signal: 'Pressione mais perto dos trastes. Os dedos 2 e 3 na casa 3 precisam de mais força.',
  },
  C: {
    muted_string: 'Uma corda parece abafada. Em C, verifique especialmente o dedo 1 (corda B, casa 1) — ele costuma abafar a corda E agudo.',
    wrong_fret: 'Cada dedo vai numa casa diferente: dedo 1 casa 1, dedo 2 casa 2, dedo 3 casa 3. Confira se estão nas cordas certas.',
    extra_noise: 'A 6ª corda (E grave) não deve soar em C. Evite tocá-la ou abafe com o polegar.',
    weak_signal: 'O dedo 3 na corda A casa 3 costuma ser o mais fraco. Pressione com firmeza perto do traste.',
  },
}

export function getChordTip(chord: string, issue: string): string {
  return CHORD_TIPS[chord]?.[issue] || ''
}
