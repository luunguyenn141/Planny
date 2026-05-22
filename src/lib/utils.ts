export const formatHour = (h: number): string => {
  const hours = Math.floor(h)
  const mins = Math.round((h - hours) * 60)
  const minsStr = mins > 0 ? `:${mins.toString().padStart(2, '0')}` : ''
  if (hours === 0 || hours === 24) return `12${minsStr} AM`
  if (hours === 12) return `12${minsStr} PM`
  return hours > 12 ? `${hours - 12}${minsStr} PM` : `${hours}${minsStr} AM`
}

export const timeStringToDecimal = (t: string): number => {
  const [h, m] = t.split(':').map(Number)
  return h + m / 60
}

