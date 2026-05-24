import { Fragment, useState } from 'react'
import type { EnumLabelsMap, GridColumn, GridRow } from '../types'
import { formatCellValue, getRowValue } from '../utils'
import { ExpandableRowPanel } from './ExpandableRowPanel'
import { Info } from './icons/RowActionIcons'

interface DesktopTableBodyProps {
  rows: GridRow[]
  columns: GridColumn[]
  expandableFields?: GridColumn[]
  enumLabels?: EnumLabelsMap
  loading?: boolean
  emptyMessage: string
}

function getRowKey(row: GridRow, index: number): string {
  const id = getRowValue(row, 'OrderUniqueId') ?? getRowValue(row, 'orderUniqueId')
  const license = getRowValue(row, 'License') ?? getRowValue(row, 'license')
  const suffix =
    id != null ? String(id) : license != null ? String(license) : 'row'
  return `${index}-${suffix}`
}

function renderCellContent(
  row: GridRow,
  col: GridColumn,
  enumLabels?: EnumLabelsMap,
) {
  const raw = getRowValue(row, col.Column)
  const text = formatCellValue(raw, col, enumLabels)

  if (col.Type === 'enum') {
    return (
      <span
        className="ddt-cell-status"
        data-value={raw != null ? String(raw) : undefined}
        title={text}
      >
        {text}
      </span>
    )
  }

  return text
}

export function DesktopTableBody({
  rows,
  columns,
  expandableFields,
  enumLabels,
  loading,
  emptyMessage,
}: DesktopTableBodyProps) {
  const [expandedKey, setExpandedKey] = useState<string | null>(null)
  const hasExpand = expandableFields != null && expandableFields.length > 0
  const colSpan = columns.length + (hasExpand ? 1 : 0)

  const toggle = (key: string) => {
    setExpandedKey((prev) => (prev === key ? null : key))
  }

  if (loading && rows.length === 0) {
    return (
      <tr>
        <td colSpan={Math.max(colSpan, 1)} className="ddt-empty">
          در حال بارگذاری…
        </td>
      </tr>
    )
  }

  if (rows.length === 0) {
    return (
      <tr>
        <td colSpan={Math.max(colSpan, 1)} className="ddt-empty">
          {emptyMessage}
        </td>
      </tr>
    )
  }

  return (
    <>
      {rows.map((row, rowIndex) => {
        const rowKey = getRowKey(row, rowIndex)
        const isExpanded = expandedKey === rowKey

        return (
          <Fragment key={rowKey}>
            <tr className={isExpanded ? 'ddt-row ddt-row--expanded' : 'ddt-row'}>
              {hasExpand && (
                <td className="ddt-expand-cell">
                  <button
                    type="button"
                    className={`ddt-row-action ddt-row-action--more${isExpanded ? ' ddt-row-action--active' : ''}`}
                    aria-expanded={isExpanded}
                    aria-label={isExpanded ? 'بستن جزئیات' : 'نمایش جزئیات'}
                    title="اطلاعات بیشتر"
                    onClick={() => toggle(rowKey)}
                  >
                    <Info className="ddt-row-action__icon" />
                  </button>
                </td>
              )}
              {columns.map((col, colIndex) => {
                const raw = getRowValue(row, col.Column)
                const text = formatCellValue(raw, col, enumLabels)
                return (
                  <td
                    key={col.Column}
                    data-type={col.Type}
                    data-first-data={colIndex === 0 || undefined}
                    dir={col.Column.toLowerCase().includes('pan') ? 'ltr' : undefined}
                    title={text}
                    className={
                      col.Column.toLowerCase().includes('paymentcode')
                        ? 'ddt-cell--truncate'
                        : undefined
                    }
                  >
                    {renderCellContent(row, col, enumLabels)}
                  </td>
                )
              })}
            </tr>
            {hasExpand && isExpanded && (
              <tr className="ddt-expand-row">
                <td colSpan={colSpan}>
                  <ExpandableRowPanel
                    row={row}
                    fields={expandableFields}
                    enumLabels={enumLabels}
                    title="اطلاعات بیشتر"
                  />
                </td>
              </tr>
            )}
          </Fragment>
        )
      })}
    </>
  )
}
