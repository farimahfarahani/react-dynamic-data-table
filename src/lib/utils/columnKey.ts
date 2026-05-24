/** PascalCase / camelCase column name → camelCase data key. */
export function toDataKey(column: string): string {
  if (!column) return column
  return column.charAt(0).toLowerCase() + column.slice(1)
}
