import { useRef, useEffect } from 'react'
import { useAppStore } from '../store/useAppStore'
import { CATEGORIES, HOURS, DAYS, DATES, TODAY_INDEX } from '../lib/constants'
import { formatHour } from '../lib/utils'
import type { Task } from '../types'
import PriorityDot from '../components/ui/PriorityDot'

function TaskBlock({ task, onClick }: { task: Task; onClick: (t: Task) => void }) {
  const cat = CATEGORIES[task.category] ?? CATEGORIES.other
  const height = Math.max(task.duration * 60 - 4, 24)
  return (
    <div onClick={() => onClick(task)} style={{
      position: 'absolute', top: (task.startHour - 6) * 60 + 2,
      left: 4, right: 4, height,
      backgroundColor: cat.bg, borderLeft: `3px solid ${cat.color}`,
      borderRadius: 6, padding: '4px 8px', cursor: 'pointer',
      overflow: 'hidden', fontSize: 11, zIndex: 2,
    }}>
      <div style={{ fontWeight: 600, color: cat.color, lineHeight: 1.3, marginBottom: 2 }}>{task.title}</div>
      {height > 36 && (
        <div style={{ color: 'var(--text-tertiary)', fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
          {formatHour(task.startHour)} – {formatHour(task.startHour + task.duration)}
          <PriorityDot level={task.priority} />
        </div>
      )}
    </div>
  )
}

export default function CalendarView() {
  const { tasks, selectedDay, setSelectedDay, setModalTask } = useAppStore()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = 3 * 60 }, [])

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '0 20px 16px' }}>
      {/* Legend */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
        {Object.entries(CATEGORIES).map(([key, cat]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text-tertiary)' }}>
            <div style={{ width: 8, height: 8, borderRadius: 3, backgroundColor: cat.color }} />{cat.label}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRadius: 12, border: '1px solid var(--border)', backgroundColor: 'var(--card-bg)', overflow: 'hidden' }}>
        {/* Day headers */}
        <div style={{ display: 'grid', gridTemplateColumns: '48px repeat(7, 1fr)', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
          <div style={{ padding: 8 }} />
          {DAYS.map((d, i) => (
            <div key={d} onClick={() => setSelectedDay(i)} style={{
              padding: '10px 8px', textAlign: 'center', cursor: 'pointer',
              borderLeft: '1px solid var(--border)',
              backgroundColor: selectedDay === i ? 'var(--active-bg)' : 'transparent',
            }}>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}>{d}</div>
              <div style={{
                fontSize: 18, fontWeight: 700, marginTop: 2,
                color: i === TODAY_INDEX ? 'var(--accent)' : 'var(--text-primary)',
                width: 32, height: 32, borderRadius: '50%',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: i === TODAY_INDEX ? 'var(--accent-glow)' : 'transparent',
              }}>{DATES[i]}</div>
            </div>
          ))}
        </div>

        {/* Time slots */}
        <div ref={scrollRef} style={{ flex: 1, overflow: 'auto', position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '48px repeat(7, 1fr)', position: 'relative', minHeight: HOURS.length * 60 }}>
            <div style={{ position: 'relative' }}>
              {HOURS.map(h => (
                <div key={h} style={{ position: 'absolute', top: (h - 6) * 60 - 7, right: 8, fontSize: 10, color: 'var(--text-tertiary)' }}>
                  {formatHour(h)}
                </div>
              ))}
            </div>
            {DAYS.map((_, dayIndex) => (
              <div key={dayIndex} style={{ position: 'relative', borderLeft: '1px solid var(--border)', minHeight: HOURS.length * 60 }}>
                {HOURS.map(h => (
                  <div key={h} style={{ position: 'absolute', top: (h - 6) * 60, left: 0, right: 0, borderTop: '1px solid var(--grid-line)' }} />
                ))}
                {tasks.filter(t => t.day === dayIndex).map(t => (
                  <TaskBlock key={t.id} task={t} onClick={setModalTask} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
