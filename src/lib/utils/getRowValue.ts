import type { GridRow } from '../types'
import { toDataKey } from './columnKey'

function findKey(row: GridRow, column: string): string | undefined {
  if (column in row) return column

  const camel = toDataKey(column)
  if (camel in row) return camel

  const lower = column.toLowerCase()
  return Object.keys(row).find((k) => k.toLowerCase() === lower)
}

export function getRowValue(row: GridRow, column: string): unknown {
  const key = findKey(row, column)
  return key !== undefined ? row[key] : undefined
}
