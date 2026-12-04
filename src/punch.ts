// Hollerith punch-card encoding (IBM 80-column card).
// Rows top to bottom: 12, 11, 0, 1–9. Each character punches 0–2 holes in one column.
export const ROWS = ['12', '11', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const

const digitRow = (d: number) => 2 + d

export function holes(ch: string): number[] {
  const c = ch.toUpperCase()
  if (c >= '0' && c <= '9') return [digitRow(+c)]
  const i = c.charCodeAt(0) - 65
  if (i >= 0 && i <= 8) return [0, digitRow(i + 1)] // A–I: 12 + 1–9
  if (i >= 9 && i <= 17) return [1, digitRow(i - 8)] // J–R: 11 + 1–9
  if (i >= 18 && i <= 25) return [2, digitRow(i - 16)] // S–Z: 0 + 2–9
  return [] // space and anything else: blank column
}

export const encode = (text: string) => Array.from(text, (ch) => ({ ch, holes: holes(ch) }))
