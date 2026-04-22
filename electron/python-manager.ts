import { ChildProcess, spawn } from 'child_process'
import path from 'path'
import fs from 'fs'
import { app } from 'electron'
import http from 'http'

let pythonProcess: ChildProcess | null = null
const BACKEND_PORT = 8765
const HEALTH_URL = `http://localhost:${BACKEND_PORT}/health`

function getBackendPath(): string {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, 'backend')
  }
  return path.join(app.getAppPath(), 'backend')
}

function getPythonPath(): string {
  const appRoot = app.isPackaged ? process.resourcesPath : app.getAppPath()
  const venvPython = path.join(appRoot, '.venv', 'bin', 'python3')
  try {
    fs.accessSync(venvPython)
    return venvPython
  } catch {
    return '/usr/bin/python3.12'
  }
}

export function startPythonBackend(): Promise<void> {
  return new Promise((resolve, reject) => {
    const backendPath = getBackendPath()
    const mainScript = path.join(backendPath, 'main.py')
    const pythonBin = getPythonPath()

    pythonProcess = spawn(pythonBin, [mainScript], {
      cwd: backendPath,
      stdio: ['pipe', 'pipe', 'pipe'],
    })

    pythonProcess.stdout?.on('data', (data: Buffer) => {
      console.log(`[Python] ${data.toString().trim()}`)
    })

    pythonProcess.stderr?.on('data', (data: Buffer) => {
      console.error(`[Python] ${data.toString().trim()}`)
    })

    pythonProcess.on('error', (err) => {
      console.error('Failed to start Python backend:', err)
      reject(err)
    })

    pythonProcess.on('exit', (code) => {
      console.log(`Python backend exited with code ${code}`)
      pythonProcess = null
    })

    waitForHealth(30, 500)
      .then(resolve)
      .catch(reject)
  })
}

function waitForHealth(retries: number, delayMs: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const attempt = (remaining: number) => {
      http
        .get(HEALTH_URL, (res) => {
          if (res.statusCode === 200) {
            console.log('Python backend is ready')
            resolve()
          } else if (remaining > 0) {
            setTimeout(() => attempt(remaining - 1), delayMs)
          } else {
            reject(new Error('Backend health check failed'))
          }
        })
        .on('error', () => {
          if (remaining > 0) {
            setTimeout(() => attempt(remaining - 1), delayMs)
          } else {
            reject(new Error('Backend did not start in time'))
          }
        })
    }
    attempt(retries)
  })
}

export function stopPythonBackend(): void {
  if (pythonProcess) {
    pythonProcess.kill('SIGTERM')
    pythonProcess = null
  }
}

export const BACKEND_URL = `http://localhost:${BACKEND_PORT}`
export const WS_URL = `ws://localhost:${BACKEND_PORT}`
