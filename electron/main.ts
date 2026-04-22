import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'path'
import { startPythonBackend, stopPythonBackend, BACKEND_URL, WS_URL } from './python-manager'

let mainWindow: BrowserWindow | null = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    title: 'Guitarra — Curso Interativo',
    backgroundColor: '#030712',
  })

  ipcMain.handle('get-backend-url', () => BACKEND_URL)
  ipcMain.handle('get-ws-url', () => WS_URL)

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

app.whenReady().then(async () => {
  try {
    await startPythonBackend()
  } catch (err) {
    console.error('Could not start Python backend, continuing anyway:', err)
  }
  createWindow()
})

app.on('window-all-closed', () => {
  stopPythonBackend()
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('before-quit', () => {
  stopPythonBackend()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
