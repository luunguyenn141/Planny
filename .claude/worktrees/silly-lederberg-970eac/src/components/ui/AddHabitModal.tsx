import { useState } from 'react'
import { useAppStore } from '../../store/useAppStore'
import type { Category } from '../../types'
import { CATEGORIES } from '../../lib/constants'

const EMOJI_PRESETS = ['🏃', '📖', '💧', '🧘', '📵', '📝', '🏋️', '🎯', '🥗', '😴', '🚴', '🎸']

export default function AddHabitModal({ onClose }: { onClose: () => void }) {
  const addHabit = useAppStore(s => s.addHabit)
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('🎯')
  const [category, setCategory] = useState<Category>('personal')
  const [target, setTarget] = useState(30)

  const handleSubmit = () => {
    if (!name.trim()) return
    addHabit({ name: name.trim(), icon, category, target })
    onClose()
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        backgroundColor: 'rgba(0,0,0,0.6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div
        className="modal-enter"
        onClick={e => e.stopPropagation()}
        style={{
          width: 360, borderRadius: 16,
          backgroundColor: 'var(--card-bg)',
          border: '1px solid var(--border)',
          boxShadow: '0 24px 48px rgba(0,0,0,0.4)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '16px 20px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>New Habit</span>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-tertiary)', fontSize: 18, lineHeight: 1, padding: 4,
          }}>×</button>
        </div>

        {/* Body */}
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Icon picker */}
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Icon</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {EMOJI_PRESETS.map(e => (
                <button
                  key={e}
                  onClick={() => setIcon(e)}
                  style={{
                    width: 36, height: 36, borderRadius: 8, border: `1.5px solid ${icon === e ? 'var(--accent)' : 'var(--border)'}`,
                    backgroundColor: icon === e ? 'var(--accent-glow)' : 'var(--bg)',
                    fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >{e}</button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Name</div>
            <input
              autoFocus
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              placeholder="e.g. Morning Run"
              style={{
                width: '100%', padding: '9px 12px', borderRadius: 8,
                border: '1px solid var(--border)', backgroundColor: 'var(--bg)',
                color: 'var(--text-primary)', fontSize: 13, fontFamily: 'inherit',
                outline: 'none', boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Category + Target row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Category</div>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as Category)}
                style={{
                  width: '100%', padding: '9px 12px', borderRadius: 8,
                  border: '1px solid var(--border)', backgroundColor: 'var(--bg)',
                  color: 'var(--text-primary)', fontSize: 13, fontFamily: 'inherit',
                  outline: 'none', cursor: 'pointer',
                }}
              >
                {(Object.entries(CATEGORIES) as [Category, { label: string }][]).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Target (days/mo)</div>
              <input
                type="number"
                min={1} max={31}
                value={target}
                onChange={e => setTarget(Math.min(31, Math.max(1, Number(e.target.value))))}
                style={{
                  width: '100%', padding: '9px 12px', borderRadius: 8,
                  border: '1px solid var(--border)', backgroundColor: 'var(--bg)',
                  color: 'var(--text-primary)', fontSize: 13, fontFamily: 'inherit',
                  outline: 'none', boxSizing: 'border-box',
                }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '12px 20px', borderTop: '1px solid var(--border)',
          display: 'flex', gap: 8, justifyContent: 'flex-end',
        }}>
          <button onClick={onClose} style={{
            padding: '8px 16px', borderRadius: 8, border: '1px solid var(--border)',
            backgroundColor: 'transparent', color: 'var(--text-secondary)',
            fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
          }}>Cancel</button>
          <button
            onClick={handleSubmit}
            disabled={!name.trim()}
            style={{
              padding: '8px 20px', borderRadius: 8, border: 'none',
              background: name.trim() ? 'linear-gradient(135deg, #3B82F6, #8B5CF6)' : 'var(--border)',
              color: name.trim() ? '#fff' : 'var(--text-tertiary)',
              fontSize: 13, fontWeight: 600, cursor: name.trim() ? 'pointer' : 'default',
              fontFamily: 'inherit',
            }}
          >Add Habit</button>
        </div>
      </div>
    </div>
  )
}
