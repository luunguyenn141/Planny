import { useState, useMemo } from 'react'
import { useAppStore } from '../store/useAppStore'
import { CATEGORIES } from '../lib/constants'
import type { Category } from '../types'
import { Card, CardHeader } from '../components/ui/Card'

const DAILY_PRODUCTIVITY = [
  { day: 'Mon', score: 85, tasks: 5, hours: 8 },
  { day: 'Tue', score: 72, tasks: 3, hours: 5 },
  { day: 'Wed', score: 68, tasks: 4, hours: 6.5 },
  { day: 'Thu', score: 78, tasks: 3, hours: 4.5 },
  { day: 'Fri', score: 55, tasks: 2, hours: 4 },
  { day: 'Sat', score: 40, tasks: 2, hours: 6.5 },
  { day: 'Sun', score: 35, tasks: 1, hours: 4 },
]

export default function AnalyticsView() {
  const { tasks } = useAppStore()
  const [period, setPeriod] = useState<'week' | 'month' | 'quarter'>('week')
  const maxScore = Math.max(...DAILY_PRODUCTIVITY.map(d => d.score))

  const categoryBreakdown = useMemo(() => {
    const totals: Record<string, number> = {}
    tasks.forEach(t => { totals[t.category] = (totals[t.category] ?? 0) + t.duration })
    const totalH = Object.values(totals).reduce((a, b) => a + b, 0)
    return Object.entries(totals).map(([cat, hours]) => ({
      ...CATEGORIES[cat as Category], key: cat, hours, pct: Math.round((hours / totalH) * 100),
    }))
  }, [tasks])

  return (
    <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
      {/* Period selector */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {(['week', 'month', 'quarter'] as const).map(p => (
          <button key={p} onClick={() => setPeriod(p)} style={{
            padding: '6px 14px', borderRadius: 6, border: '1px solid var(--border)',
            backgroundColor: period === p ? 'var(--active-bg)' : 'transparent',
            color: period === p ? 'var(--accent)' : 'var(--text-secondary)',
            fontSize: 11, fontWeight: period === p ? 600 : 400,
            cursor: 'pointer', fontFamily: 'inherit', textTransform: 'capitalize',
          }}>{p}</button>
        ))}
      </div>

      {/* Summary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        {[
          { label: 'Total Hours',        value: '38.5h', change: '+12%', up: true },
          { label: 'Tasks Completed',    value: '23',    change: '+5',   up: true },
          { label: 'Avg Focus/Day',      value: '4.2h',  change: '-8%',  up: false },
          { label: 'Productivity Score', value: '76',    change: '+3 pts', up: true },
        ].map((s, i) => (
          <Card key={i}>
            <div style={{ padding: 16 }}>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 4 }}>{s.label}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)' }}>{s.value}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: s.up ? '#10B981' : '#EF4444' }}>
                  {s.up ? '↑' : '↓'} {s.change}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12, marginBottom: 16 }}>
        {/* Bar chart */}
        <Card>
          <CardHeader title="Daily Productivity Score" subtitle="Weighted by tasks completed & focus time" />
          <div style={{ padding: '16px 16px 12px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 160 }}>
              {DAILY_PRODUCTIVITY.map((d, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-tertiary)' }}>{d.score}</span>
                  <div style={{
                    width: '100%', borderRadius: '6px 6px 0 0',
                    height: `${(d.score / maxScore) * 120}px`,
                    background: d.score >= 75
                      ? 'linear-gradient(180deg, #10B981, #10B98160)'
                      : d.score >= 50
                      ? 'linear-gradient(180deg, #F59E0B, #F59E0B60)'
                      : 'linear-gradient(180deg, #6B7280, #6B728060)',
                  }} />
                  <span style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Donut chart */}
        <Card>
          <CardHeader title="Time by Category" subtitle="This week" />
          <div style={{ padding: 16 }}>
            <div style={{
              width: 120, height: 120, borderRadius: '50%',
              background: `conic-gradient(${categoryBreakdown.map((c, i) => {
                const start = categoryBreakdown.slice(0, i).reduce((a, b) => a + b.pct, 0)
                return `${c.color} ${start}% ${start + c.pct}%`
              }).join(', ')})`,
              margin: '0 auto 12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{
                width: 70, height: 70, borderRadius: '50%',
                backgroundColor: 'var(--card-bg)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column',
              }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                  {categoryBreakdown.reduce((a, b) => a + b.hours, 0)}h
                </span>
                <span style={{ fontSize: 9, color: 'var(--text-tertiary)' }}>total</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {categoryBreakdown.map(c => (
                <div key={c.key} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: c.color }} />
                  <span style={{ flex: 1, color: 'var(--text-secondary)' }}>{c.label}</span>
                  <span style={{ color: 'var(--text-tertiary)', fontWeight: 500 }}>{c.hours}h · {c.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader title="✦ AI Productivity Insights" subtitle="Based on this week's data" />
        <div style={{ padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { title: 'Peak Hours',       icon: '⏰', text: 'Your most productive hours are 9–11 AM. You complete tasks 40% faster during this window.',                                     color: '#3B82F6' },
              { title: 'Weekend Drop',     icon: '📉', text: 'Productivity drops 55% on weekends. Consider scheduling just 1-2 light tasks to maintain momentum.',                          color: '#EF4444' },
              { title: 'Overwork Alert',   icon: '⚠️', text: 'Tuesday had 8h of scheduled time with no breaks over 30 min. Burnout risk increases above 6h continuous.',                   color: '#F59E0B' },
              { title: 'Category Balance', icon: '⚖️', text: 'Work dominates at 48% of your time. Consider blocking dedicated study and health windows.',                                    color: '#8B5CF6' },
            ].map((insight, i) => (
              <div key={i} style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border)', backgroundColor: 'var(--bg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <span style={{ fontSize: 16 }}>{insight.icon}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: insight.color }}>{insight.title}</span>
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{insight.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
