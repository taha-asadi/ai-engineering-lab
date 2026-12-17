// Synthetic release records match the public experiment. Scores are ranking signals.
export const cases = [
  [98, 'Orion owner', 'Mira', 'Mira'],
  [94, 'Vega status', 'Pilot', 'Pilot'],
  [91, 'Orion date', 'June 8', 'May 2'],
  [84, 'Vega owner', 'Jo', 'Jo'],
  [73, 'Orion status', 'Live', 'Live'],
  [65, 'Vega date', 'June 8', 'June 8'],
  [52, 'Orion region', 'West', 'East'],
  [33, 'Vega region', 'East', 'West']
]
export function evaluate(threshold, data = cases) {
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100)
    throw new RangeError('Threshold must be between 0 and 100')
  const accepted = data.filter(([score]) => score >= threshold)
  const errors = accepted.filter(([, , prediction, label]) => prediction !== label)
  return {
    threshold,
    coverage: data.length ? accepted.length / data.length : null,
    accuracy: accepted.length ? (accepted.length - errors.length) / accepted.length : null,
    errors: errors.length,
    withheld: data.length - accepted.length
  }
}
export function jaccard(left, right) {
  const words = text => new Set(text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
  const a = words(left), b = words(right)
  const size = new Set([...a,...b]).size
  return size ? [...a].filter(word => b.has(word)).length / size : null
}
