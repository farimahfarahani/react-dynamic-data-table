import type { ColumnFilterColumn, ColumnFilterConfig } from './types'

const DATE_COLUMN_TYPES = new Set(['date', 'datetime'])

/** Config فیلتر تقویم شمسی برای ستون‌های date / datetime */
export function dateFilterForColumn(
  column: ColumnFilterColumn,
  options?: { calendarPlacement?: 'above' | 'below' },
): ColumnFilterConfig | null {
  if (!DATE_COLUMN_TYPES.has(column.Type)) return null

  return {
    type: 'date',
    placeholder: column.Title,
    calendarPlacement: options?.calendarPlacement ?? 'below',
  }
}
