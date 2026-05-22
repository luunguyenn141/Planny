import { useAppStore } from '../store/useAppStore'
import { CATEGORIES, WEEKLY_HOURS, TODAY_INDEX } from '../lib/constants'
import type { Category } from '../types'
import { formatHour } from '../lib/utils'
import { Card, CardHeader } from '../components/ui/Card'
import Badge from '../components/ui/Badge'

export default function DashboardView() {
  const { tasks } = useAppStore()
  const todayTasks = tasks.filter(t => t.day === TODAY_INDEX)
  const completed = todayTasks.filter(t => t.status === 'completed').length
  const total = todayTasks.length

  const statsCards = [
    { label: "Today's Tasks",   value: `${completed}/${total}`, sub: 'completed',    color: '#3B82F6' },
    { label: 'This Week',       value: `${tasks.length}`,       sub: 'total tasks',  color: '#8B5CF6' },
    { label: 'Focus Hours',     value: '6.5h',                  sub: 'today',        color: '#10B981' },
    { label: 'Habit Streak',    value: '12 days',               sub: 'best active',  color: '#F59E0B' },
  ]

  return (
    <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
      {/* Stats Row */}
      <div className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        {statsCards.map((s, i) => (
          <Card key={i}>
            <div style={{ padding: 16 }}>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 500, marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 4 }}>{s.sub}</div>
            </div>
          </Card>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        {/* AI Daily Briefing */}
        <Card>
          <CardHeader title="✦ AI Daily Briefing" subtitle="Monday, April 21" />
          <div style={{ padding: 16, fontSize: 12, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
            <p style={{ marginBottom: 10 }}>Good morning! Here's your day at a glance:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { icon: '⚡', text: 'You have 5 tasks today — 2 are high priority. Consider tackling Team Standup first, then Deep Work while your energy is high.' },
                { icon: '⏰', text: 'Your schedule has a 2-hour gap after lunch. Great window for Read Chapter 5 or a focus block.' },
                { icon: '🔥', text: "Your exercise streak is at 12 days — keep it going with today's Gym Session at 7 AM!" },
                { icon: '💡', text: "Tip: You've been scheduling deep work later in the day. Research suggests morning blocks are 23% more productive." },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{ flexShrink: 0, fontSize: 14 }}>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Today's Timeline */}
        <Card>
          <CardHeader title="Today's Timeline" subtitle={`${completed} of ${total} done`} />
          <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {todayTasks.sort((a, b) => a.startHour - b.startHour).map(task => {
              const cat = CATEGORIES[task.category]
              const done = task.status === 'completed'
              return (
                <div key={task.id} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '8px 10px', borderRadius: 8,
                  backgroundColor: done ? 'var(--active-bg)' : 'transparent',
                  opacity: done ? 0.6 : 1,
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%',
                    border: `2px solid ${done ? '#10B981' : 'var(--border)'}`,
                    backgroundColor: done ? '#10B98120' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, color: '#10B981', flexShrink: 0,
                  }}>{done ? '✓' : ''}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', textDecoration: done ? 'line-through' : 'none' }}>{task.title}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>{formatHour(task.startHour)} – {formatHour(task.startHour + task.duration)}</div>
                  </div>
                  <div style={{ width: 8, height: 8, borderRadius: 3, backgroundColor: cat.color }} />
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {/* Weekly Workload */}
        <Card>
          <CardHeader title="Weekly Workload" subtitle="Hours by category" />
          <div style={{ padding: 16 }}>
            {WEEKLY_HOURS.map((d, i) => {
              const totalH = d.work + d.study + d.health + d.personal
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ width: 28, fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 500 }}>{d.day}</span>
                  <div style={{ flex: 1, display: 'flex', height: 18, borderRadius: 4, overflow: 'hidden', backgroundColor: 'var(--grid-line)' }}>
                    {[
                      { val: d.work,     color: CATEGORIES.work.color },
                      { val: d.study,    color: CATEGORIES.study.color },
                      { val: d.health,   color: CATEGORIES.health.color },
                      { val: d.personal, color: CATEGORIES.personal.color },
                    ].map((seg, j) => seg.val > 0 ? (
                      <div key={j} style={{ width: `${(seg.val / 10) * 100}%`, backgroundColor: seg.color }} />
                    ) : null)}
                  </div>
                  <span style={{ width: 30, fontSize: 10, color: 'var(--text-tertiary)', textAlign: 'right' }}>{totalH}h</span>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader title="Upcoming Deadlines" subtitle="Next 7 days" />
          <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[
              { title: 'Submit Project Proposal', due: 'Tomorrow',     cat: 'work',     urgency: 'high' },
              { title: 'Chapter 5 Quiz',          due: 'Wed, Apr 23',  cat: 'study',    urgency: 'medium' },
              { title: 'Tax Documents',           due: 'Fri, Apr 25',  cat: 'personal', urgency: 'high' },
              { title: 'Sprint Demo Prep',        due: 'Thu, Apr 24',  cat: 'work',     urgency: 'medium' },
              { title: 'Renew Gym Membership',    due: 'Sun, Apr 27',  cat: 'health',   urgency: 'low' },
            ].map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, border: '1px solid var(--border)' }}>
                <div style={{ width: 4, height: 28, borderRadius: 2, backgroundColor: d.urgency === 'high' ? '#EF4444' : d.urgency === 'medium' ? '#F59E0B' : '#6B7280' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{d.title}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>{d.due}</div>
                </div>
                <Badge label={CATEGORIES[d.cat as Category].label} color={CATEGORIES[d.cat as Category].color} bg={CATEGORIES[d.cat as Category].bg} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
