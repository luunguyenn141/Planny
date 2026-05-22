import type React from 'react'
import { useAppStore } from './store/useAppStore'
import Sidebar from './components/layout/Sidebar'
import TopBar from './components/layout/TopBar'
import AIInputBar from './components/layout/AIInputBar'
import RightPanel from './components/layout/RightPanel'
import TaskModal from './components/ui/TaskModal'
import AddTaskModal from './components/ui/AddTaskModal'
import DashboardView from './views/DashboardView'
import CalendarView from './views/CalendarView'
import TasksView from './views/TasksView'
import HabitsView from './views/HabitsView'
import AnalyticsView from './views/AnalyticsView'

const THEME_DARK = {
  '--bg': '#0F1117', '--sidebar-bg': '#13151C', '--card-bg': '#1A1D27',
  '--border': '#262A36', '--grid-line': '#1E2230',
  '--text-primary': '#E8EAED', '--text-secondary': '#9CA3B0', '--text-tertiary': '#5F6672',
  '--accent': '#3B82F6', '--accent-glow': '#3B82F620',
  '--active-bg': '#1E2436', '--input-bg': '#1A1D27',
} as React.CSSProperties

const THEME_LIGHT = {
  '--bg': '#F5F6F8', '--sidebar-bg': '#FFFFFF', '--card-bg': '#FFFFFF',
  '--border': '#E2E5EB', '--grid-line': '#F0F1F4',
  '--text-primary': '#1A1D27', '--text-secondary': '#5F6672', '--text-tertiary': '#9CA3B0',
  '--accent': '#3B82F6', '--accent-glow': '#3B82F620',
  '--active-bg': '#EFF3FF', '--input-bg': '#F5F6F8',
} as React.CSSProperties

export default function App() {
  const { darkMode, activeView, modalTask, setModalTask, showAddTaskModal, editingTask } = useAppStore()
  const theme = darkMode ? THEME_DARK : THEME_LIGHT

  return (
    <div style={{
      ...theme,
      backgroundColor: 'var(--bg)',
      color: 'var(--text-primary)',
      width: '100%',
      height: '100vh',
      display: 'flex',
      fontFamily: "'DM Sans', 'Segoe UI', -apple-system, sans-serif",
      fontSize: 14,
      overflow: 'hidden',
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');`}</style>

      <Sidebar />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <TopBar />
        <AIInputBar />

        <div key={activeView} className="view-enter" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {activeView === 'dashboard' && <DashboardView />}
          {activeView === 'calendar'  && <CalendarView />}
          {activeView === 'tasks'     && <TasksView />}
          {activeView === 'habits'    && <HabitsView />}
          {activeView === 'analytics' && <AnalyticsView />}
        </div>
      </div>

      <RightPanel />
      <TaskModal task={modalTask} onClose={() => setModalTask(null)} />
      {showAddTaskModal && <AddTaskModal key={editingTask?.id ?? 'new'} />}
    </div>
  )
}
