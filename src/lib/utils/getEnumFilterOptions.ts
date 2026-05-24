import type { ColumnFilterColumn } from '../filters/types'
import type { EnumLabelsMap } from '../types'

export interface EnumFilterOption {
  value: string
  label: string
}

function resolveEnumMap(
  column: ColumnFilterColumn,
  enumLabels?: EnumLabelsMap,
): Record<string, string> | undefined {
  if (!enumLabels) return undefined

  if (column.EnumType && enumLabels[column.EnumType]) {
    return enumLabels[column.EnumType]
  }

  if (enumLabels[column.Column]) {
    return enumLabels[column.Column]
  }

  if (column.EnumType) {
    const enumKey = Object.keys(enumLabels).find(
      (k) => k.toLowerCase() === column.EnumType!.toLowerCase(),
    )
    if (enumKey) return enumLabels[enumKey]
  }

  const columnKey = Object.keys(enumLabels).find(
    (k) => k.toLowerCase() === column.Column.toLowerCase(),
  )
  if (columnKey) return enumLabels[columnKey]

  return undefined
}

/** Reads option list from enumLabels — does not decide UI; use in your resolveColumnFilter. */
export function getEnumFilterOptions(
  column: ColumnFilterColumn,
  enumLabels?: EnumLabelsMap,
): EnumFilterOption[] {
  const map = resolveEnumMap(column, enumLabels)
  if (!map) return []

  return Object.entries(map).map(([value, label]) => ({ value, label }))
}
