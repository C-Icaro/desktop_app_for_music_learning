import { useLocation } from 'react-router-dom'
import courseData from '../../data/course.json'

export default function Header() {
  const location = useLocation()
  const parts = location.pathname.split('/')

  let breadcrumb = 'Curso Interativo de Guitarra'

  if (parts[1] === 'course' && parts[2]) {
    const mod = courseData.modules.find((m) => m.id === parts[2])
    if (mod) breadcrumb = mod.title
  }

  if (parts[1] === 'practice' && parts[2] && parts[3]) {
    const mod = courseData.modules.find((m) => m.id === parts[2])
    if (mod) {
      const lesson = mod.lessons.find((l) => l.id === parts[3])
      breadcrumb = `${mod.title} › ${lesson?.title || 'Lição'}`
    }
  }

  if (parts[1] === 'progress') {
    breadcrumb = 'Painel de Progresso'
  }

  return (
    <header className="flex h-14 items-center border-b border-gray-800 bg-gray-900/50 px-6">
      <h2 className="text-sm font-medium text-gray-300">{breadcrumb}</h2>
    </header>
  )
}
