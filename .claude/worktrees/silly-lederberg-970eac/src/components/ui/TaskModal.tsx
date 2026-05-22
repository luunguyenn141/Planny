import type { Recurrence, Task } from '../../types'
import { CATEGORIES, FULL_DAYS, STATUS_LABELS } from '../../lib/constants'
import { formatHour } from '../../lib/utils'
import { useAppStore } from '../../store/useAppStore'
import Badge from './Badge'

const RECURRENCE_LABELS: Record<Recurrence, string> = {
  none:     'None',
  everyday: 'Every Day',
  weekdays: 'Weekdays',
  weekly:   'Weekly',
  monthly:  'Monthly',
  yearly:   'Yearly',
}

export default function TaskModal({ task, onClose }: { task: Task | null; onClose: () => void }) {
  const { updateTaskStatus, setShowAddTaskModal, setEditingTask, deleteTask } = useAppStore()

  if (!task) return null
  const cat = CATEGORIES[task.category]
  const isCompleted = task.status === 'completed'

  const priorityColor = task.priority === 'high' ? '#EF4444' : task.priority === 'medium' ? '#F59E0B' : '#6B7280'
  const priorityBg = task.priority === 'high' ? '#EF444420' : task.priority === 'medium' ? '#F59E0B20' : '#6B728020'

  const handleMarkComplete = () => {
    updateTaskStatus(task.id, isCompleted ? 'todo' : 'completed')
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)',
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="modal-enter" style={{
        width: 380, backgroundColor: 'var(--card-bg)',
        borderRadius: 16, border: '1px solid var(--border)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)', overflow: 'hidden',
      }}>
        <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <Badge label={cat.label} color={cat.color} bg={cat.bg} />
              <Badge label={task.priority} color={priorityColor} bg={priorityBg} />
              {isCompleted && <Badge label="Completed" color="#10B981" bg="#10B98120" />}
            </div>
            <h3 style={{
              fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', margin: 0,
              textDecoration: isCompleted ? 'line-through' : 'none',
              opacity: isCompleted ? 0.6 : 1,
            }}>{task.title}</h3>
          </div>
          <button onClick={onClose} style={{
            width: 28, height: 28, borderRadius: 8, border: '1px solid var(--border)',
            backgroundColor: 'transparent', color: 'var(--text-tertiary)',
            cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>x</button>
        </div>

        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { label: 'Day', value: FULL_DAYS[task.day] },
            { label: 'Time', value: `${formatHour(task.startHour)} - ${formatHour(task.startHour + task.duration)}` },
            { label: 'Duration', value: `${Math.round(task.duration * 60)} minutes` },
            { label: 'Repeat', value: RECURRENCE_LABELS[task.recurrence ?? 'none'] },
            { label: 'Status', value: STATUS_LABELS[task.status] },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span style={{ color: 'var(--text-tertiary)' }}>{row.label}</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 500, textTransform: 'capitalize' }}>{row.value}</span>
            </div>
          ))}
        </div>

        <div style={{ padding: '0 20px 20px', display: 'flex', gap: 8 }}>
          <button
            onClick={() => { deleteTask(task.id); onClose() }}
            style={{
              flex: 1, padding: '10px 0', borderRadius: 8,
              border: '1px solid #EF444460', backgroundColor: '#EF444410',
              color: '#EF4444', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>
            Delete
          </button>
          <button
            onClick={() => { setEditingTask(task); onClose(); setShowAddTaskModal(true) }}
            style={{
              flex: 1, padding: '10px 0', borderRadius: 8,
              border: '1px solid var(--border)', backgroundColor: 'transparent',
              color: 'var(--text-primary)', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>
            Edit Task
          </button>
          <button
            onClick={handleMarkComplete}
            style={{
              flex: 1, padding: '10px 0', borderRadius: 8, border: 'none',
              background: isCompleted
                ? 'linear-gradient(135deg, #6B7280, #4B5563)'
                : 'linear-gradient(135deg, #10B981, #3B82F6)',
              color: '#fff', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>
            {isCompleted ? 'Mark Incomplete' : 'Mark Complete'}
          </button>
        </div>
      </div>
    </div>
  )
}
