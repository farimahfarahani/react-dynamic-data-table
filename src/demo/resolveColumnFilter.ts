import {
  dateFilterForColumn,
  selectFilterFromEnumLabels,
  type ColumnFilterConfig,
  type ColumnFilterContext,
  type ColumnFilterColumn,
  type ResolveColumnFilterFn,
} from '../lib'

/** ستون‌هایی که در پروژه شما dropdown می‌خواهند — اینجا تعریف کنید، نه در خود کتابخانه */
const SELECT_FILTER_COLUMNS = new Set([
  'OrderEventState',
  'Psp',
  'customerType',
])

export const demoResolveColumnFilter: ResolveColumnFilterFn = (
  column: ColumnFilterColumn,
  context: ColumnFilterContext,
): ColumnFilterConfig => {
  const date = dateFilterForColumn(column)
  if (date) return date

  if (SELECT_FILTER_COLUMNS.has(column.Column)) {
    const select = selectFilterFromEnumLabels(column, context)
    if (select) return select
  }

  return { type: 'text', placeholder: column.Title }
}
