import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import ModuleList from './components/course/ModuleList'
import ExerciseView from './components/course/ExerciseView'
import PracticeScreen from './components/practice/PracticeScreen'
import ProgressDashboard from './components/progress/ProgressDashboard'

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/" element={<Navigate to="/course" replace />} />
            <Route path="/course" element={<ModuleList />} />
            <Route path="/course/:moduleId" element={<ExerciseView />} />
            <Route path="/practice/:moduleId/:lessonId" element={<PracticeScreen />} />
            <Route path="/progress" element={<ProgressDashboard />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
