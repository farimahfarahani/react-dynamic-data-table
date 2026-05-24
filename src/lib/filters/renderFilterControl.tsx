import { PersianDatePicker } from '../persian-date-picker'
import type { GridColumn } from '../types'
import type { ColumnFilterConfig } from './types'

export function renderFilterControl(
  config: ColumnFilterConfig,
  column: GridColumn,
  value: string,
  onFilterChange: (column: string, value: string) => void,
) {
  if (config.type === 'date') {
    return (
      <PersianDatePicker
        value={value || null}
        onChange={(next) => onFilterChange(column.Column, next ?? '')}
        placeholder={config.placeholder ?? column.Title}
        calendarPlacement={config.calendarPlacement ?? 'below'}
        ariaLabel={`فیلتر تاریخ ${column.Title}`}
      />
    )
  }

  if (config.type === 'select') {
    const emptyLabel = config.emptyLabel ?? 'همه'
    return (
      <select
        className="ddt-filters__control ddt-filters__control--select"
        value={value}
        onChange={(e) => onFilterChange(column.Column, e.target.value)}
        aria-label={`فیلتر ستون ${column.Title}`}
      >
        <option value="">{emptyLabel}</option>
        {config.options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    )
  }

  return (
    <input
      type="search"
      className="ddt-filters__control ddt-filters__control--text"
      placeholder={config.placeholder ?? column.Title}
      value={value}
      onChange={(e) => onFilterChange(column.Column, e.target.value)}
      aria-label={`فیلتر ستون ${column.Title}`}
    />
  )
}
