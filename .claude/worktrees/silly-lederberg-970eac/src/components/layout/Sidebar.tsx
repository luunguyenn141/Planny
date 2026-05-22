import { useAppStore } from '../../store/useAppStore'
import type { View } from '../../types'

const NAV_ITEMS: { id: View; icon: string; label: string }[] = [
  { id: 'dashboard', icon: '◫', label: 'Dashboard' },
  { id: 'calendar',  icon: '◰', label: 'Calendar' },
  { id: 'tasks',     icon: '☑', label: 'Tasks' },
  { id: 'habits',    icon: '⟳', label: 'Habits' },
  { id: 'analytics', icon: '◲', label: 'Analytics' },
]

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, activeView, setActiveView } = useAppStore()

  return (
    <div style={{
      width: sidebarCollapsed ? 56 : 200,
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      transition: 'width 0.25s cubic-bezier(.4,0,.2,1)',
      overflow: 'hidden', flexShrink: 0,
      backgroundColor: 'var(--sidebar-bg)',
    }}>
      {/* Logo */}
      <div style={{
        padding: sidebarCollapsed ? '16px 0' : '16px',
        display: 'flex', alignItems: 'center', gap: 10,
        borderBottom: '1px solid var(--border)',
        justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
        minHeight: 56,
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 14, fontWeight: 700, flexShrink: 0,
        }}>P</div>
        {!sidebarCollapsed && (
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
            Planny
          </span>
        )}
      </div>

      {/* Nav */}
      <div style={{ padding: '8px 6px', flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV_ITEMS.map(item => (
          <button key={item.id} onClick={() => setActiveView(item.id)} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: sidebarCollapsed ? '10px 0' : '10px 12px',
            justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
            borderRadius: 8, border: 'none', cursor: 'pointer',
            backgroundColor: activeView === item.id ? 'var(--active-bg)' : 'transparent',
            color: activeView === item.id ? 'var(--accent)' : 'var(--text-secondary)',
            fontSize: 13, fontWeight: activeView === item.id ? 600 : 400,
            transition: 'all 0.15s', fontFamily: 'inherit',
          }}>
            <span style={{ fontSize: 16, flexShrink: 0, width: 20, textAlign: 'center' }}>{item.icon}</span>
            {!sidebarCollapsed && <span style={{ whiteSpace: 'nowrap' }}>{item.label}</span>}
          </button>
        ))}
      </div>

      <button onClick={toggleSidebar} style={{
        margin: 8, padding: 8, borderRadius: 8,
        border: '1px solid var(--border)', backgroundColor: 'transparent',
        color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit',
      }}>
        {sidebarCollapsed ? '→' : '← Collapse'}
      </button>
    </div>
  )
}
