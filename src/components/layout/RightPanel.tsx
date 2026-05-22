import { useAppStore } from '../../store/useAppStore'
import { CATEGORIES, TODAY_INDEX, FULL_DAYS } from '../../lib/constants'
import { formatHour } from '../../lib/utils'
import PriorityDot from '../ui/PriorityDot'

export default function RightPanel() {
  const { tasks } = useAppStore()
  const todayTasks = tasks.filter(t => t.day === TODAY_INDEX).sort((a, b) => a.startHour - b.startHour)
  const completedCount = todayTasks.filter(t => t.status === 'completed').length

  return (
    <div style={{
      width: 260, borderLeft: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      overflow: 'auto', flexShrink: 0,
      backgroundColor: 'var(--sidebar-bg)',
    }}>
      {/* AI Plan My Day */}
      <div style={{ padding: 16, borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 14 }}>✦</span> AI Plan My Day
        </div>
        <button style={{
          width: '100%', padding: '10px 0', borderRadius: 8, border: 'none',
          background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
          color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
        }}>Generate Smart Schedule</button>
        <p style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 8, lineHeight: 1.5 }}>
          AI analyzes your priorities, deadlines, and energy patterns to suggest an optimized daily plan.
        </p>
      </div>

      {/* Today's Progress */}
      <div style={{ padding: 16, borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>Today's Progress</div>
        <div style={{ height: 6, borderRadius: 3, backgroundColor: 'var(--grid-line)', overflow: 'hidden', marginBottom: 6 }}>
          <div style={{
            height: '100%', borderRadius: 3,
            width: `${todayTasks.length > 0 ? (completedCount / todayTasks.length) * 100 : 0}%`,
            background: 'linear-gradient(90deg, #10B981, #3B82F6)',
          }} />
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{completedCount}/{todayTasks.length} tasks completed</div>
      </div>

      {/* Tuesday's Schedule */}
      <div style={{ padding: 16, flex: 1 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>{FULL_DAYS[TODAY_INDEX]}'s Schedule</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {todayTasks.map(task => {
            const cat = CATEGORIES[task.category]
            const done = task.status === 'completed'
            return (
              <div key={task.id} style={{
                padding: '8px 10px', borderRadius: 8,
                backgroundColor: 'var(--card-bg)', border: '1px solid var(--border)',
                opacity: done ? 0.5 : 1,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, textDecoration: done ? 'line-through' : 'none' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: cat.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-primary)', flex: 1 }}>{task.title}</span>
                  <PriorityDot level={task.priority} />
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 3, marginLeft: 14 }}>
                  {formatHour(task.startHour)} – {formatHour(task.startHour + task.duration)}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Upcoming Reminders */}
      <div style={{ padding: 16, borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>Upcoming Reminders</div>
        {[
          { label: 'Team Standup', time: 'in 15 min', icon: '🔔' },
          { label: 'Submit report', time: 'Today 5 PM', icon: '⚠️' },
        ].map((r, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', fontSize: 11 }}>
            <span>{r.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{r.label}</div>
              <div style={{ color: 'var(--text-tertiary)', fontSize: 10 }}>{r.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
