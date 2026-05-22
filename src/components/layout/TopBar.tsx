import { useAppStore } from '../../store/useAppStore'
import type { View } from '../../types'

const VIEW_TITLES: Record<View, { title: string; sub: string }> = {
  dashboard: { title: 'Dashboard',       sub: 'Your productivity overview' },
  calendar:  { title: 'Weekly Schedule', sub: 'April 20 - 26, 2026' },
  tasks:     { title: 'Task Manager',    sub: 'Organize and prioritize' },
  habits:    { title: 'Habit Tracker',   sub: 'Build consistency' },
  analytics: { title: 'Analytics',       sub: 'Performance insights' },
}

export default function TopBar() {
  const { darkMode, toggleDarkMode, activeView, setShowAddTaskModal } = useAppStore()
  const vt = VIEW_TITLES[activeView]

  return (
    <div style={{
      padding: '12px 20px',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexShrink: 0, backgroundColor: 'var(--sidebar-bg)',
    }}>
      <div>
        <h1 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>{vt.title}</h1>
        <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{vt.sub}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={toggleDarkMode} style={{
          width: 36, height: 36, borderRadius: 8, border: '1px solid var(--border)',
          backgroundColor: 'transparent', color: 'var(--text-secondary)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12,
        }}>{darkMode ? 'Light' : 'Dark'}</button>
        <button onClick={() => setShowAddTaskModal(true)} style={{
          padding: '8px 14px', borderRadius: 8, border: 'none',
          background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
          color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer',
          fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span style={{ fontSize: 16, lineHeight: 1 }}>+</span> Add Task
        </button>
      </div>
    </div>
  )
}
