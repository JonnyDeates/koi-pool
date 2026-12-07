/** Default number format for charts: 1,234.5 */
export const formatNumber = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 2 })
export const percentOf = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0)

/** A clean axis maximum and its ticks (steps of 1 / 2 / 2.5 / 5 × 10^n). */
export const niceTicks = (max: number, count = 4) => {
  if (max <= 0) return { top: 100, ticks: [0, 25, 50, 75, 100] }
  const rough = max / count
  const power = 10 ** Math.floor(Math.log10(rough))
  const step = [1, 2, 2.5, 5, 10].map(m => m * power).find(s => s >= rough) ?? 10 * power
  const top = Math.ceil(max / step) * step
  return { top, ticks: Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step) }
}
