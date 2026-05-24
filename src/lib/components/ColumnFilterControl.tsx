import type {
  ColumnFilterContext,
  RenderColumnFilterFn,
  ResolveColumnFilterFn,
} from '../filters'
import { defaultResolveColumnFilter, renderFilterControl } from '../filters'
import type { GridColumn } from '../types'

export interface ColumnFilterControlProps {
  column: GridColumn
  value: string
  filterContext?: ColumnFilterContext
  resolveColumnFilter?: ResolveColumnFilterFn
  renderColumnFilter?: RenderColumnFilterFn
  onFilterChange: (column: string, value: string) => void
}

export function ColumnFilterControl({
  column,
  value,
  filterContext = {},
  resolveColumnFilter = defaultResolveColumnFilter,
  renderColumnFilter,
  onFilterChange,
}: ColumnFilterControlProps) {
  const renderProps = {
    column,
    value,
    onChange: (v: string) => onFilterChange(column.Column, v),
    context: filterContext,
  }

  const custom = renderColumnFilter?.(renderProps)
  if (custom != null) {
    return custom
  }

  const config = resolveColumnFilter(column, filterContext)
  return renderFilterControl(config, column, value, onFilterChange)
}
