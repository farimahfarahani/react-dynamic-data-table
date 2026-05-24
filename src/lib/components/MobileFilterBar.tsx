import { useState } from 'react'
import type {
  ColumnFilterContext,
  RenderColumnFilterFn,
  ResolveColumnFilterFn,
} from '../filters'
import type { GridColumn } from '../types'
import { ColumnFilterControl } from './ColumnFilterControl'

interface MobileFilterBarProps {
  columns: GridColumn[]
  filterValues: Record<string, string>
  onFilterChange: (column: string, value: string) => void
  filterContext: ColumnFilterContext
  resolveColumnFilter?: ResolveColumnFilterFn
  renderColumnFilter?: RenderColumnFilterFn
  onClear?: () => void
  hasActiveFilters: boolean
}

export function MobileFilterBar({
  columns,
  filterValues,
  onFilterChange,
  filterContext,
  resolveColumnFilter,
  renderColumnFilter,
  onClear,
  hasActiveFilters,
}: MobileFilterBarProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="ddt-mobile-filters">
      <div className="ddt-mobile-filters__bar">
        <button
          type="button"
          className="ddt-mobile-filters__toggle"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="ddt-mobile-filters__icon" aria-hidden="true">
            ☰
          </span>
          فیلترها
        </button>
        {hasActiveFilters && onClear && (
          <button
            type="button"
            className="ddt-mobile-filters__clear"
            onClick={onClear}
          >
            پاک کردن
          </button>
        )}
      </div>

      {open && (
        <div className="ddt-mobile-filters__panel">
          {columns.map((col) => (
            <label key={col.Column} className="ddt-mobile-filters__field">
              <span className="ddt-mobile-filters__label">{col.Title}</span>
              <ColumnFilterControl
                column={col}
                value={filterValues[col.Column] ?? ''}
                filterContext={filterContext}
                resolveColumnFilter={resolveColumnFilter}
                renderColumnFilter={renderColumnFilter}
                onFilterChange={onFilterChange}
              />
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
