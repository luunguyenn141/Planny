import type { Priority } from '../../types'

const COLORS: Record<Priority, string> = {
  high: '#EF4444',
  medium: '#F59E0B',
  low: '#6B7280',
}

export default function PriorityDot({ level }: { level: Priority }) {
  return (
    <span style={{
      width: 6, height: 6, borderRadius: '50%',
      backgroundColor: COLORS[level] ?? COLORS.low,
      display: 'inline-block', flexShrink: 0,
    }} />
  )
}
