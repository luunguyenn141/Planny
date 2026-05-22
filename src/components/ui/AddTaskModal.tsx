import { useState, useRef, useEffect } from 'react'
import type { CSSProperties } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { CATEGORIES, DATES, DAYS } from '../../lib/constants'
import { formatHour, timeStringToDecimal } from '../../lib/utils'
import type { Category, Priority, Recurrence, Task } from '../../types'

const labelStyle: CSSProperties = {
  fontSize: 11, fontWeight: 600, color: 'var(--text-tertiary)',
  textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4, display: 'block',
}

const inputStyle: CSSProperties = {
  width: '100%', padding: '7px 12px', borderRadius: 8,
  border: '1px solid var(--border)', backgroundColor: 'var(--input-bg)',
  color: 'var(--text-primary)', fontSize: 13, fontFamily: 'inherit',
  outline: 'none', boxSizing: 'border-box',
}

const REPEAT_OPTIONS: { value: Recurrence; label: string }[] = [
  { value: 'none',     label: 'None' },
  { value: 'everyday', label: 'Every Day' },
  { value: 'weekdays', label: 'Weekdays' },
  { value: 'weekly',   label: 'Weekly' },
  { value: 'monthly',  label: 'Monthly' },
  { value: 'yearly',   label: 'Yearly' },
]

const PRESETS = [
  { label: '15m', minutes: 15 },
  { label: '30m', minutes: 30 },
  { label: '1h',  minutes: 60 },
  { label: '2h',  minutes: 120 },
]

const spinBtn: CSSProperties = {
  width: 28, height: 12, border: 'none', backgroundColor: 'transparent',
  color: 'var(--text-tertiary)', cursor: 'pointer', fontSize: 8,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  padding: 0, lineHeight: 1, fontFamily: 'inherit', flexShrink: 0,
}

function TimeSegment({ value, onInc, onDec, onCommit }: {
  value: number
  onInc: () => void
  onDec: () => void
  onCommit: (n: number) => void
}) {
  const [editing, setEditing] = useState(false)
  const [draft,   setDraft]   = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  const startEdit = () => { setDraft(value.toString().padStart(2, '0')); setEditing(true) }

  const commit = () => {
    const n = parseInt(draft, 10)
    if (!isNaN(n)) onCommit(n)
    setEditing(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1, flex: 1 }}>
      <button style={spinBtn} onClick={onInc}>▲</button>
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={e => setDraft(e.target.value.replace(/\D/g, '').slice(0, 2))}
          onBlur={commit}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); commit() } else if (e.key === 'Escape') setEditing(false) }}
          style={{
            width: 28, textAlign: 'center', fontSize: 14, fontWeight: 700,
            color: 'var(--accent)', background: 'transparent', border: 'none',
            outline: 'none', fontFamily: 'inherit', padding: 0, display: 'block',
          }}
          maxLength={2}
        />
      ) : (
        <span
          onClick={startEdit}
          style={{
            fontSize: 14, fontWeight: 700, color: 'var(--text-primary)',
            lineHeight: 1, cursor: 'text', userSelect: 'none',
            width: 28, textAlign: 'center', display: 'block',
          }}
        >
          {value.toString().padStart(2, '0')}
        </span>
      )}
      <button style={spinBtn} onClick={onDec}>▼</button>
    </div>
  )
}

function TimePicker({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [h, m] = value.split(':').map(Number)
  const isPM = h >= 12
  const h12  = h === 0 ? 12 : h > 12 ? h - 12 : h

  const update = (newH: number, newM: number) => {
    const hh = ((newH % 24) + 24) % 24
    const mm = ((newM % 60) + 60) % 60
    onChange(`${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}`)
  }

  const commitHour = (n: number) => {
    const c = Math.max(1, Math.min(12, n))
    update(isPM ? (c === 12 ? 12 : c + 12) : (c === 12 ? 0 : c), m)
  }

  const commitMin = (n: number) => update(h, Math.max(0, Math.min(59, n)))

  return (
    <div>
      <span style={labelStyle}>{label}</span>
      <div style={{
        display: 'flex', alignItems: 'center',
        border: '1px solid var(--border)', borderRadius: 8,
        backgroundColor: 'var(--input-bg)', height: 36, overflow: 'hidden',
      }}>
        <TimeSegment value={h12} onInc={() => update(h + 1, m)} onDec={() => update(h - 1, m)} onCommit={commitHour} />
        <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-tertiary)', padding: '0 2px', userSelect: 'none', flexShrink: 0 }}>:</span>
        <TimeSegment value={m} onInc={() => update(h, m + 1)} onDec={() => update(h, m - 1)} onCommit={commitMin} />
        <button
          onClick={() => update(isPM ? h - 12 : h + 12, m)}
          style={{
            width: 44, flexShrink: 0, height: '100%',
            border: 'none', borderLeft: '1px solid var(--border)',
            backgroundColor: 'transparent', color: 'var(--accent)',
            fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
          }}
        >
          {isPM ? 'PM' : 'AM'}
        </button>
      </div>
    </div>
  )
}

export default function AddTaskModal() {
  const { selectedDay, tasks, setShowAddTaskModal, addTask, updateTask, editingTask, setEditingTask } = useAppStore()

  const initStart = editingTask?.startHour ?? 9
  const initEnd   = initStart + (editingTask?.duration ?? 1)

  const [title,      setTitle]      = useState(editingTask?.title ?? '')
  const [category,   setCategory]   = useState<Category>(editingTask?.category ?? 'work')
  const [priority,   setPriority]   = useState<Priority>(editingTask?.priority ?? 'medium')
  const [days,       setDays]       = useState<number[]>([editingTask?.day ?? selectedDay])
  const [startTime,  setStartTime]  = useState(toTimeInput(initStart))
  const [endTime,    setEndTime]    = useState(toTimeInput(initEnd))
  const [recurrence, setRecurrence] = useState<Recurrence>(editingTask?.recurrence ?? 'none')
  const [error,      setError]      = useState('')

  const startHour = timeStringToDecimal(startTime)
  const endHour   = timeStringToDecimal(endTime)
  const duration  = endHour - startHour
  const cat       = CATEGORIES[category]

  const conflict = duration > 0
    ? days.map(d => findConflict(tasks, editingTask, d, startHour, endHour)).find(c => c != null) ?? null
    : null

  const toggleDay = (i: number) => {
    setDays(prev => prev.includes(i) ? prev.filter(d => d !== i) : [...prev, i].sort((a, b) => a - b))
    setError('')
  }

  const handleClose = () => { setShowAddTaskModal(false); setEditingTask(null) }

  const handleStartChange = (value: string) => {
    const prevDur = Math.max(duration, 0.25)
    setStartTime(value)
    setEndTime(toTimeInput(timeStringToDecimal(value) + prevDur))
    setError('')
  }

  const handleSubmit = () => {
    if (!title.trim())                 { setError('Title is required.'); return }
    if (days.length === 0)             { setError('Select at least one day.'); return }
    if (duration <= 0)                 { setError('End time must be after start time.'); return }
    if (startHour < 0 || endHour > 24) { setError('Task must fit within one day.'); return }

    const base = { title: title.trim(), category, priority, startHour, duration, status: editingTask?.status ?? 'todo' as const, recurrence }

    if (editingTask) {
      updateTask(editingTask.id, { ...base, day: days[0] })
    } else {
      days.forEach(day => addTask({ ...base, day }))
    }
    handleClose()
  }

  const daysPreview = days.length === 0
    ? 'No date'
    : days.length === 1
      ? `${DAYS[days[0]]}, Apr ${DATES[days[0]]}`
      : days.map(d => DAYS[d]).join(', ')

  const repeatLabel = REPEAT_OPTIONS.find(o => o.value === recurrence)?.label

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(6px)', padding: 24 }}
      onClick={handleClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="modal-enter"
        style={{ width: 500, maxHeight: 'calc(100vh - 48px)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--card-bg)', borderRadius: 16, border: '1px solid var(--border)', boxShadow: '0 24px 64px rgba(0,0,0,0.4)', overflow: 'hidden' }}
      >
        {/* ── Header ── */}
        <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>
              {editingTask ? 'Edit Task' : 'Schedule Task'}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 1 }}>
              {editingTask ? 'Update task details' : 'Add a task to your calendar'}
            </div>
          </div>
          <button onClick={handleClose} style={{ width: 26, height: 26, borderRadius: 7, border: '1px solid var(--border)', backgroundColor: 'transparent', color: 'var(--text-tertiary)', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'inherit', lineHeight: 1 }}>×</button>
        </div>

        {/* ── Body ── */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>

          {/* Title */}
          <div>
            <span style={labelStyle}>Title</span>
            <input
              autoFocus
              value={title}
              onChange={e => { setTitle(e.target.value); setError('') }}
              onKeyDown={e => { if (e.key === 'Enter') handleSubmit() }}
              placeholder="e.g. Deep Work: Feature Planning"
              style={{ ...inputStyle, borderColor: error && !title.trim() ? '#EF4444' : 'var(--border)' }}
            />
          </div>

          {/* Date multi-select */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: 0.5 }}>Date</span>
              {days.length > 1 && (
                <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent)', backgroundColor: 'var(--active-bg)', padding: '1px 8px', borderRadius: 10 }}>
                  {days.length} selected
                </span>
              )}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
              {DAYS.map((d, i) => {
                const sel = days.includes(i)
                return (
                  <button key={d} onClick={() => toggleDay(i)} style={{
                    padding: '5px 0', borderRadius: 7,
                    border: `1px solid ${sel ? 'var(--accent)' : 'var(--border)'}`,
                    cursor: 'pointer', fontFamily: 'inherit', textAlign: 'center',
                    backgroundColor: sel ? 'var(--accent)' : 'var(--input-bg)',
                    color: sel ? '#fff' : 'var(--text-tertiary)',
                    transition: 'all 0.12s',
                  }}>
                    <span style={{ display: 'block', fontSize: 10, fontWeight: 700 }}>{d}</span>
                    <span style={{ display: 'block', fontSize: 10, marginTop: 1, opacity: sel ? 0.85 : 0.6 }}>{DATES[i]}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Time pickers */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <TimePicker label="Start" value={startTime} onChange={handleStartChange} />
            <TimePicker label="End"   value={endTime}   onChange={v => { setEndTime(v); setError('') }} />
          </div>

          {/* Duration presets */}
          <div style={{ display: 'flex', gap: 4 }}>
            {PRESETS.map(p => {
              const active = Math.round(duration * 60) === p.minutes
              return (
                <button key={p.label} onClick={() => { setEndTime(toTimeInput(startHour + p.minutes / 60)); setError('') }} style={{
                  flex: 1, padding: '5px 0', borderRadius: 7, fontSize: 11, fontWeight: 600,
                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                  cursor: 'pointer', fontFamily: 'inherit',
                  backgroundColor: active ? 'var(--active-bg)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--text-tertiary)',
                  transition: 'all 0.12s',
                }}>{p.label}</button>
              )
            })}
          </div>

          {/* Category + Priority */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div>
              <span style={labelStyle}>Category</span>
              <select value={category} onChange={e => setCategory(e.target.value as Category)}
                style={{ ...inputStyle, cursor: 'pointer' }}>
                {Object.entries(CATEGORIES).map(([k, c]) => (
                  <option key={k} value={k}>{c.label}</option>
                ))}
              </select>
            </div>
            <div>
              <span style={labelStyle}>Priority</span>
              <select value={priority} onChange={e => setPriority(e.target.value as Priority)}
                style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          {/* Repeat */}
          <div>
            <span style={labelStyle}>Repeat</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
              {REPEAT_OPTIONS.map(opt => {
                const active = recurrence === opt.value
                return (
                  <button key={opt.value} onClick={() => {
                    setRecurrence(opt.value)
                    if (opt.value === 'everyday') setDays([0, 1, 2, 3, 4, 5, 6])
                    else if (opt.value === 'weekdays') setDays([0, 1, 2, 3, 4])
                  }} style={{
                    padding: '6px 0', borderRadius: 7, fontSize: 11, fontWeight: 600,
                    border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                    cursor: 'pointer', fontFamily: 'inherit',
                    backgroundColor: active ? 'var(--active-bg)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--text-tertiary)',
                    transition: 'all 0.12s',
                  }}>{opt.label}</button>
                )
              })}
            </div>
          </div>

          {/* Conflict warning */}
          {conflict && (
            <div style={{
              padding: '6px 10px', borderRadius: 7, backgroundColor: '#F59E0B12',
              border: '1px solid #F59E0B50', color: '#F59E0B', fontSize: 11, fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <span>⚠</span>
              Overlaps "{conflict.title}" at {formatHour(conflict.startHour)} – {formatHour(conflict.startHour + conflict.duration)}
            </div>
          )}

          {/* Error */}
          {error && (
            <div style={{
              padding: '6px 10px', borderRadius: 7, backgroundColor: '#EF444412',
              border: '1px solid #EF444440', color: '#EF4444', fontSize: 11, fontWeight: 600,
            }}>{error}</div>
          )}

          {/* Preview */}
          <div style={{ padding: '8px 12px', borderRadius: 8, backgroundColor: cat.bg, borderLeft: `3px solid ${cat.color}` }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: cat.color }}>
              {title.trim() || 'Task preview'} · {cat.label}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>
              {daysPreview} · {formatHour(startHour)} → {formatHour(endHour)}
              {recurrence !== 'none' && ` · ${repeatLabel}`}
            </div>
          </div>

        </div>

        {/* ── Footer ── */}
        <div style={{ padding: '10px 20px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8, flexShrink: 0, backgroundColor: 'var(--card-bg)' }}>
          <button onClick={handleClose} style={{
            flex: 1, padding: '9px 0', borderRadius: 8,
            border: '1px solid var(--border)', backgroundColor: 'transparent',
            color: 'var(--text-secondary)', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'inherit',
          }}>Cancel</button>
          <button onClick={handleSubmit} style={{
            flex: 2, padding: '9px 0', borderRadius: 8, border: 'none',
            background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
            color: '#fff', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'inherit',
          }}>{editingTask ? 'Save Changes' : 'Create Task'}</button>
        </div>
      </div>
    </div>
  )
}

const toTimeInput = (h: number): string => {
  const norm = ((h % 24) + 24) % 24
  const hours = Math.floor(norm)
  const mins = Math.round((norm - hours) * 60)
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`
}

const findConflict = (
  tasks: Task[],
  editingTask: Task | null,
  day: number,
  startHour: number,
  endHour: number,
) => tasks.find(task => {
  if (task.id === editingTask?.id || task.day !== day) return false
  return startHour < task.startHour + task.duration && endHour > task.startHour
}) ?? null
