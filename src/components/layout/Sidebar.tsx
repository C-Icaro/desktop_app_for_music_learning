import { NavLink } from 'react-router-dom'
import courseData from '../../data/course.json'

export default function Sidebar() {
  return (
    <aside className="flex w-60 flex-col border-r border-gray-800 bg-gray-900">
      <div className="flex items-center gap-2 border-b border-gray-800 px-5 py-4">
        <span className="text-2xl">🎸</span>
        <h1 className="text-lg font-bold tracking-tight">Guitarra</h1>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Módulos
        </p>
        {courseData.modules.map((mod) => (
          <NavLink
            key={mod.id}
            to={`/course/${mod.id}`}
            className={({ isActive }) =>
              `mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? 'bg-brand-600/20 text-brand-400'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
              }`
            }
          >
            <span className="text-base">{mod.icon}</span>
            <span className="truncate">{mod.title}</span>
          </NavLink>
        ))}

        <div className="my-4 border-t border-gray-800" />

        <NavLink
          to="/progress"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
              isActive
                ? 'bg-brand-600/20 text-brand-400'
                : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
            }`
          }
        >
          <span className="text-base">📊</span>
          <span>Progresso</span>
        </NavLink>
      </nav>

      <div className="border-t border-gray-800 px-5 py-3">
        <p className="text-xs text-gray-600">v1.0.0 — Prática Deliberada</p>
      </div>
    </aside>
  )
}
