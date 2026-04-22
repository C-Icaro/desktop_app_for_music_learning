import { useRef, useState, useCallback, useEffect } from 'react'

const WS_URL = 'ws://localhost:8765/ws/audio'
const BUFFER_SIZE = 4096
const SAMPLE_RATE = 44100

interface DiagnosisData {
  detected_notes: string[]
  expected_notes: string[]
  missing_notes: string[]
  extra_notes: string[]
  likely_issue: string
}

interface UseAudioCaptureOptions {
  expectedChord?: string
  onFeedback?: (data: {
    chord_detected: string
    expected: string
    similarity: number
    status: 'correct' | 'partial' | 'incorrect'
    diagnosis?: DiagnosisData
  }) => void
}

export function useAudioCapture(options: UseAudioCaptureOptions = {}) {
  const [isCapturing, setIsCapturing] = useState(false)
  const [micLevel, setMicLevel] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const audioContextRef = useRef<AudioContext | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const processorRef = useRef<ScriptProcessorNode | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const wsRef = useRef<WebSocket | null>(null)
  const animFrameRef = useRef<number>(0)

  const connectWebSocket = useCallback((): Promise<WebSocket> => {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(WS_URL)
      ws.onopen = () => {
        wsRef.current = ws
        resolve(ws)
      }
      ws.onerror = () => reject(new Error('Não foi possível conectar ao backend'))
      ws.onclose = () => { wsRef.current = null }
      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          if (data.type === 'feedback' && options.onFeedback) {
            options.onFeedback(data)
          }
        } catch { /* ignore parse errors */ }
      }
    })
  }, [options.onFeedback])

  const setExpectedChord = useCallback((chord: string) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'set_chord', chord }))
    }
  }, [])

  const startCapture = useCallback(async () => {
    try {
      setError(null)

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
          sampleRate: SAMPLE_RATE,
        },
      })
      streamRef.current = stream

      const audioContext = new AudioContext({ sampleRate: SAMPLE_RATE })
      audioContextRef.current = audioContext

      const source = audioContext.createMediaStreamSource(stream)

      const analyser = audioContext.createAnalyser()
      analyser.fftSize = 2048
      analyserRef.current = analyser
      source.connect(analyser)

      const ws = await connectWebSocket()

      if (options.expectedChord) {
        setExpectedChord(options.expectedChord)
      }

      const processor = audioContext.createScriptProcessor(BUFFER_SIZE, 1, 1)
      processorRef.current = processor

      source.connect(processor)
      processor.connect(audioContext.destination)

      processor.onaudioprocess = (event) => {
        const inputData = event.inputBuffer.getChannelData(0)
        const samples = Array.from(inputData)

        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'audio_data', samples }))
        }
      }

      const updateLevel = () => {
        if (analyserRef.current) {
          const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount)
          analyserRef.current.getByteFrequencyData(dataArray)
          const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length
          setMicLevel(avg / 255)
        }
        animFrameRef.current = requestAnimationFrame(updateLevel)
      }
      updateLevel()

      setIsCapturing(true)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro ao acessar microfone'
      setError(msg)
    }
  }, [connectWebSocket, options.expectedChord, setExpectedChord])

  const stopCapture = useCallback(() => {
    cancelAnimationFrame(animFrameRef.current)

    if (processorRef.current) {
      processorRef.current.disconnect()
      processorRef.current = null
    }

    if (audioContextRef.current) {
      audioContextRef.current.close()
      audioContextRef.current = null
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }

    if (wsRef.current) {
      wsRef.current.close()
      wsRef.current = null
    }

    setIsCapturing(false)
    setMicLevel(0)
  }, [])

  useEffect(() => {
    return () => {
      stopCapture()
    }
  }, [stopCapture])

  return {
    isCapturing,
    micLevel,
    error,
    startCapture,
    stopCapture,
    setExpectedChord,
  }
}
