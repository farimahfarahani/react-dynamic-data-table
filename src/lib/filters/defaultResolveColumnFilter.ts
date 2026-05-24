import { dateFilterForColumn } from './dateFilterForColumn'
import type {
  ColumnFilterColumn,
  ColumnFilterConfig,
  ResolveColumnFilterFn,
} from './types'

/** Default: تقویم شمسی برای date/datetime، بقیه input متنی */
export const defaultResolveColumnFilter: ResolveColumnFilterFn = (
  column: ColumnFilterColumn,
): ColumnFilterConfig => {
  const date = dateFilterForColumn(column)
  if (date) return date

  return { type: 'text', placeholder: column.Title }
}
