export default function Badge({ label, color, bg }: { label: string; color: string; bg: string }) {
  return (
    <span style={{
      padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 600,
      backgroundColor: bg, color, textTransform: 'uppercase', letterSpacing: 0.5,
    }}>{label}</span>
  )
}
