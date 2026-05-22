import { useState } from 'react'
import { useAppStore } from '../store/useAppStore'
import { CATEGORIES, DAYS, STATUS_LABELS } from '../lib/constants'
import type { TaskStatus } from '../types'
import { Card } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import PriorityDot from '../components/ui/PriorityDot'
import { formatHour } from '../lib/utils'

const STATUS_ICON: Record<TaskStatus, { symbol: string; color: string; bg: string }> = {
  'completed':   { symbol: '✓', color: '#10B981', bg: '#10B98120' },
  'in-progress': { symbol: '◐', color: '#3B82F6', bg: '#3B82F620' },
  'todo':        { symbol: '',  color: 'var(--border)', bg: 'transparent' },
}
const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }
const STATUS_ORDER: Record<TaskStatus, number> = { 'in-progress': 0, 'todo': 1, 'completed': 2 }

export default function TasksView() {
  const { tasks, setModalTask } = useAppStore()
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState<'priority' | 'time' | 'status'>('priority')

  const filtered = tasks
    .filter(t => filter === 'all' || t.category === filter)
    .sort((a, b) => {
      if (sortBy === 'priority') return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      if (sortBy === 'time')     return a.startHour - b.startHour
      return STATUS_ORDER[a.status] - STATUS_ORDER[b.status]
    })

  const grouped = {
    'in-progress': filtered.filter(t => t.status === 'in-progress'),
    'todo':        filtered.filter(t => t.status === 'todo'),
    'completed':   filtered.filter(t => t.status === 'completed'),
  } as Record<TaskStatus, typeof filtered>

  return (
    <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
      {/* Filter bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['all', ...Object.keys(CATEGORIES)].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '6px 12px', borderRadius: 6, border: '1px solid var(--border)',
              backgroundColor: filter === f ? 'var(--active-bg)' : 'transparent',
              color: filter === f ? 'var(--accent)' : 'var(--text-secondary)',
              fontSize: 11, fontWeight: filter === f ? 600 : 400,
              cursor: 'pointer', fontFamily: 'inherit', textTransform: 'capitalize',
            }}>{f}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>Sort:</span>
          {(['priority', 'time', 'status'] as const).map(s => (
            <button key={s} onClick={() => setSortBy(s)} style={{
              padding: '5px 10px', borderRadius: 6, border: '1px solid var(--border)',
              backgroundColor: sortBy === s ? 'var(--active-bg)' : 'transparent',
              color: sortBy === s ? 'var(--accent)' : 'var(--text-secondary)',
              fontSize: 11, cursor: 'pointer', fontFamily: 'inherit', textTransform: 'capitalize',
            }}>{s}</button>
          ))}
        </div>
      </div>

      {/* Kanban columns */}
      <div className="stagger" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, alignItems: 'flex-start' }}>
        {(Object.keys(grouped) as TaskStatus[]).map(status => {
          const si = STATUS_ICON[status]
          const columnTasks = grouped[status]
          return (
            <Card key={status} style={{ minHeight: 200 }}>
              <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  border: `2px solid ${si.color}`, backgroundColor: si.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, color: si.color, fontWeight: 700,
                }}>{si.symbol}</div>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>{STATUS_LABELS[status]}</span>
                <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 10, backgroundColor: 'var(--grid-line)', color: 'var(--text-tertiary)' }}>
                  {columnTasks.length}
                </span>
              </div>
              <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {columnTasks.length === 0 && (
                  <div style={{ padding: 20, textAlign: 'center', fontSize: 11, color: 'var(--text-tertiary)' }}>No tasks</div>
                )}
                {columnTasks.map(task => {
                  const cat = CATEGORIES[task.category]
                  return (
                    <div key={task.id} onClick={() => setModalTask(task)} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border)', backgroundColor: 'var(--bg)', cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', flex: 1 }}>{task.title}</span>
                        <PriorityDot level={task.priority} />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Badge label={cat.label} color={cat.color} bg={cat.bg} />
                        <span style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>
                          {DAYS[task.day]} · {formatHour(task.startHour)}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
