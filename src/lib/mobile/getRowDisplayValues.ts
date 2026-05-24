import type { EnumLabelsMap, GridColumn, GridRow } from '../types'
import { formatCellValue } from '../utils/formatCellValue'
import { getRowValue } from '../utils/getRowValue'
import { toPersianNumber } from '../utils/toPersianNumber'

export function getJoinedRowValue(
  row: GridRow,
  columns: string[],
  enumLabels?: EnumLabelsMap,
  columnDefs?: GridColumn[],
): string {
  const parts = columns
    .map((col) => {
      const raw = getRowValue(row, col)
      if (raw === null || raw === undefined || raw === '') return null
      const def = columnDefs?.find((c) => c.Column === col)
      return def
        ? formatCellValue(raw, def, enumLabels)
        : toPersianNumber(String(raw))
    })
    .filter(Boolean)
  return parts.length > 0 ? parts.join(' ') : '—'
}

export function getFormattedField(
  row: GridRow,
  column: GridColumn,
  enumLabels?: EnumLabelsMap,
): string {
  const raw = getRowValue(row, column.Column)
  return formatCellValue(raw, column, enumLabels)
}
