import type { GridColumn } from '../types'

/**
 * Merges `columns` then `extraColumns` (server order), returns only Visible ones.
 * `extraColumns` are optional extension columns from the API (e.g. address fields).
 */
export function getVisibleColumns(
  columns: GridColumn[],
  extraColumns?: GridColumn[],
  excludeColumns?: string[],
): GridColumn[] {
  const exclude = new Set(
    (excludeColumns ?? []).map((name) => name.toLowerCase()),
  )
  const merged =
    extraColumns && extraColumns.length > 0
      ? [...columns, ...extraColumns]
      : columns
  return merged.filter(
    (c) => c.Visible && !exclude.has(c.Column.toLowerCase()),
  )
}
