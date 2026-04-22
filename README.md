# Guitarra — Curso Interativo

Aplicação desktop para aprender guitarra através de prática deliberada com músicas reais de rock/pop. O sistema usa o microfone para detectar acordes e fornecer feedback em tempo real.

## Requisitos

- **Node.js** 18+
- **Python** 3.11+
- **pip** (gerenciador de pacotes Python)

## Instalação

```bash
# Instalar dependências do frontend
npm install

# Instalar dependências do backend
pip install -r backend/requirements.txt
```

## Desenvolvimento

```bash
# Iniciar o backend Python (terminal 1)
cd backend && python main.py

# Iniciar o frontend com Electron (terminal 2)
npm run dev
```

## Estrutura

- `electron/` — Processo principal do Electron
- `src/` — Frontend React + TypeScript
- `backend/` — Backend Python (FastAPI + librosa)
- `src/data/course.json` — Estrutura completa do curso

## Módulos

1. **Fundamentos de Acordes** — C, G, D, Am, Em
2. **Troca de Acordes** — Transições suaves
3. **Progressões Musicais** — C-G-Am-F e outras
4. **Aplicação em Músicas** — Knockin' on Heaven's Door, Let It Be, Wonderwall
