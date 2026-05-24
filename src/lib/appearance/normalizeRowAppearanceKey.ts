/** Stable string key for valueMap lookup (boolean, int, string). */
export function normalizeRowAppearanceKey(value: unknown): string {
  if (value === true || value === 'true' || value === 1 || value === '1') {
    return 'true'
  }
  if (value === false || value === 'false' || value === 0 || value === '0') {
    return 'false'
  }
  if (value === null || value === undefined) return ''
  return String(value)
}
