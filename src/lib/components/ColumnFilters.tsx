import type {
  ColumnFilterContext,
  RenderColumnFilterFn,
  ResolveColumnFilterFn,
} from '../filters'
import { defaultResolveColumnFilter } from '../filters'
import type { ReactNode } from 'react'
import type { GridColumn } from '../types'
import { ColumnFilterControl } from './ColumnFilterControl'

interface ColumnFiltersProps {
  columns: GridColumn[]
  filterValues: Record<string, string>
  onFilterChange: (column: string, value: string) => void
  filterContext?: ColumnFilterContext
  resolveColumnFilter?: ResolveColumnFilterFn
  renderColumnFilter?: RenderColumnFilterFn
  /** e.g. empty cell for expand-toggle column */
  leadingCell?: ReactNode
}

export function ColumnFilters({
  columns,
  filterValues,
  onFilterChange,
  filterContext = {},
  resolveColumnFilter = defaultResolveColumnFilter,
  renderColumnFilter,
  leadingCell,
}: ColumnFiltersProps) {
  return (
    <tr className="ddt-filters ddt-table__filter-row">
      {leadingCell}
      {columns.map((col) => (
        <th
          key={col.Column}
          className="ddt-filters__cell"
          data-type={col.Type}
          data-column={col.Column}
        >
          <ColumnFilterControl
            column={col}
            value={filterValues[col.Column] ?? ''}
            filterContext={filterContext}
            resolveColumnFilter={resolveColumnFilter}
            renderColumnFilter={renderColumnFilter}
            onFilterChange={onFilterChange}
          />
        </th>
      ))}
    </tr>
  )
}
