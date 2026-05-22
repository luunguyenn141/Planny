import type { CSSProperties, ReactNode } from 'react'

export function Card({ children, style = {}, className }: { children: ReactNode; style?: CSSProperties; className?: string }) {
  return (
    <div className={`card-lift ${className ?? ''}`} style={{
      borderRadius: 12, border: '1px solid var(--border)',
      backgroundColor: 'var(--card-bg)', overflow: 'hidden',
      ...style,
    }}>{children}</div>
  )
}

export function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div style={{
      padding: '14px 16px', borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>{subtitle}</div>}
      </div>
      {action}
    </div>
  )
}
