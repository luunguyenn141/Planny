import { useState } from 'react'
import { useAppStore } from '../store/useAppStore'
import { CATEGORIES, DAYS } from '../lib/constants'
import type { Category } from '../types'
import { Card, CardHeader } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import AddHabitModal from '../components/ui/AddHabitModal'

function MiniBar({ value, max, color }: { value: number; max: number; color: string }) {
  return (
    <div style={{ height: 4, borderRadius: 2, backgroundColor: 'var(--grid-line)', flex: 1 }}>
      <div style={{ height: '100%', borderRadius: 2, width: `${Math.min((value / max) * 100, 100)}%`, backgroundColor: color }} />
    </div>
  )
}

export default function HabitsView() {
  const { habits, toggleHabitDay, deleteHabit } = useAppStore()
  const [selectedHabit, setSelectedHabit] = useState<number | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)

  const longestStreak = habits.length > 0 ? Math.max(...habits.map(h => h.streak)) : 0
  const completionRate = habits.length > 0
    ? Math.round((habits.reduce((sum, h) => sum + h.completedDays.filter(Boolean).length, 0) / (habits.length * 7)) * 100)
    : 0

  return (
    <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
      {/* Stats */}
      <div className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
        {[
          { label: 'Active Habits',   value: habits.length,         color: '#3B82F6' },
          { label: 'Longest Streak',  value: `${longestStreak} days`, color: '#10B981' },
          { label: 'Completion Rate', value: `${completionRate}%`,   color: '#8B5CF6' },
        ].map((s, i) => (
          <Card key={i}>
            <div style={{ padding: 16 }}>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: s.color }}>{s.value}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Habit Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        {habits.map(habit => {
          const cat = CATEGORIES[habit.category as Category] ?? CATEGORIES.other
          const pct = Math.round((habit.completedDays.filter(Boolean).length / 7) * 100)
          const isSelected = selectedHabit === habit.id

          return (
            <Card key={habit.id} style={{ cursor: 'pointer', border: isSelected ? '1.5px solid var(--accent)' : '1px solid var(--border)' }}>
              <div onClick={() => setSelectedHabit(isSelected ? null : habit.id)} style={{ padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <span style={{ fontSize: 22 }}>{habit.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{habit.name}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 2 }}>
                      {habit.streak > 0 ? `🔥 ${habit.streak} day streak` : 'No active streak'}
                    </div>
                  </div>
                  <Badge label={cat.label} color={cat.color} bg={cat.bg} />
                  <button
                    onClick={e => { e.stopPropagation(); deleteHabit(habit.id) }}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'var(--text-tertiary)', fontSize: 15, padding: '2px 4px',
                      borderRadius: 4, lineHeight: 1,
                    }}
                    title="Delete habit"
                  >×</button>
                </div>

                {/* Week heatmap — each cell is clickable */}
                <div style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
                  {DAYS.map((d, i) => (
                    <div
                      key={d}
                      onClick={e => { e.stopPropagation(); toggleHabitDay(habit.id, i) }}
                      style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}
                    >
                      <span style={{ fontSize: 9, color: 'var(--text-tertiary)' }}>{d.charAt(0)}</span>
                      <div style={{
                        width: '100%', height: 22, borderRadius: 4,
                        backgroundColor: habit.completedDays[i] ? cat.color : 'var(--grid-line)',
                        opacity: habit.completedDays[i] ? 1 : 0.4,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 10, color: habit.completedDays[i] ? '#fff' : 'var(--text-tertiary)',
                        fontWeight: 600, transition: 'background-color 0.15s, opacity 0.15s',
                        cursor: 'pointer',
                      }}>
                        {habit.completedDays[i] ? '✓' : ''}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MiniBar value={habit.totalCompletions} max={habit.target * (365 / 30)} color={cat.color} />
                  <span style={{ fontSize: 10, color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>{pct}% this week</span>
                </div>

                {isSelected && (
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                    {[
                      { label: 'Best Streak', value: `${habit.bestStreak} days` },
                      { label: 'Total Done',  value: habit.totalCompletions },
                      { label: 'Target',      value: `${habit.target} days` },
                    ].map((s, i) => (
                      <div key={i} style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{s.value}</div>
                        <div style={{ fontSize: 9, color: 'var(--text-tertiary)', marginTop: 2 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          )
        })}

        {/* Add habit card */}
        <div
          onClick={() => setShowAddModal(true)}
          style={{
            borderRadius: 12, border: '1.5px dashed var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            minHeight: 120, cursor: 'pointer', gap: 8,
            color: 'var(--text-tertiary)', fontSize: 13, fontWeight: 500,
            transition: 'border-color 0.15s, color 0.15s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLDivElement).style.color = 'var(--accent)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLDivElement).style.color = 'var(--text-tertiary)' }}
        >
          <span style={{ fontSize: 20 }}>+</span>
          <span>New Habit</span>
        </div>
      </div>

      {/* AI Habit Coach */}
      <Card>
        <CardHeader title="✦ AI Habit Coach" subtitle="Personalized suggestions" />
        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12, color: 'var(--text-secondary)' }}>
          {[
            { icon: '🎯', text: 'Your meditation habit has low consistency. Try anchoring it to your morning exercise — completing one right after the other builds stronger neural pathways.' },
            { icon: '📈', text: 'Reading is your most consistent habit this week (100%). Consider increasing difficulty: try 45 minutes instead of 30.' },
            { icon: '⚡', text: 'You tend to break streaks on weekends. Schedule a lighter weekend version of each habit to maintain momentum.' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '8px 10px', borderRadius: 8, backgroundColor: 'var(--bg)' }}>
              <span style={{ fontSize: 14, flexShrink: 0 }}>{s.icon}</span>
              <span style={{ lineHeight: 1.6 }}>{s.text}</span>
            </div>
          ))}
        </div>
      </Card>

      {showAddModal && <AddHabitModal onClose={() => setShowAddModal(false)} />}
    </div>
  )
}
