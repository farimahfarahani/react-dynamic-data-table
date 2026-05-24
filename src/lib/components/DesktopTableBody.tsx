import { Fragment, useState } from 'react'
import {
  columnsMatch,
  getRowAppearanceApplyTo,
  resolveRowAppearance,
} from '../appearance'
import type { ResolvedRowAppearance, RowAppearanceInput } from '../appearance/types'
import type {
  EnumLabelsMap,
  GridColumn,
  GridRow,
  RenderRowActionsFn,
  RenderRowExpandContentFn,
} from '../types'
import { formatCellValue, getRowValue } from '../utils'
import { ExpandableRowPanel } from './ExpandableRowPanel'
import { Info } from './icons/RowActionIcons'

interface DesktopTableBodyProps<TRow extends GridRow = GridRow> {
  rows: TRow[]
  columns: GridColumn[]
  expandableFields?: GridColumn[]
  enumLabels?: EnumLabelsMap
  rowAppearance?: RowAppearanceInput
  renderRowActions?: RenderRowActionsFn<TRow>
  renderRowExpandContent?: RenderRowExpandContentFn<TRow>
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

function buildRowClass(
  isActive: boolean,
  appearance: ResolvedRowAppearance | null,
  applyTo: ReturnType<typeof getRowAppearanceApplyTo>,
): string {
  const parts = ['ddt-row']
  if (isActive) parts.push('ddt-row--expanded')
  if (appearance && applyTo === 'row') {
    parts.push(`ddt-row--appearance-${appearance.variant}`)
  }
  return parts.join(' ')
}

function shouldRenderStatusPill(
  col: GridColumn,
  appearance: ResolvedRowAppearance | null,
  applyTo: ReturnType<typeof getRowAppearanceApplyTo>,
): boolean {
  if (col.Type === 'enum') return true
  if (!appearance || applyTo !== 'badge') return false
  return columnsMatch(col.Column, appearance.column)
}

function renderCellContent(
  row: GridRow,
  col: GridColumn,
  enumLabels: EnumLabelsMap | undefined,
  appearance: ResolvedRowAppearance | null,
  applyTo: ReturnType<typeof getRowAppearanceApplyTo>,
) {
  const raw = getRowValue(row, col.Column)
  const text = formatCellValue(raw, col, enumLabels)
  const useStatusPill = shouldRenderStatusPill(col, appearance, applyTo)
  const badgeAppearance =
    appearance &&
    applyTo === 'badge' &&
    columnsMatch(col.Column, appearance.column)
      ? `ddt-cell-status--appearance-${appearance.variant}`
      : undefined

  if (useStatusPill) {
    return (
      <span
        className={['ddt-cell-status', badgeAppearance].filter(Boolean).join(' ')}
        data-value={raw != null ? String(raw) : undefined}
        data-appearance={badgeAppearance ? appearance?.variant : undefined}
        title={text}
      >
        {text}
      </span>
    )
  }

  return text
}

export function DesktopTableBody<TRow extends GridRow = GridRow>({
  rows,
  columns,
  expandableFields,
  enumLabels,
  rowAppearance,
  renderRowActions,
  renderRowExpandContent,
  loading,
  emptyMessage,
}: DesktopTableBodyProps<TRow>) {
  const [expandedKey, setExpandedKey] = useState<string | null>(null)
  const hasMoreExpand = expandableFields != null && expandableFields.length > 0
  const hasActionCol = hasMoreExpand || renderRowActions != null
  const colSpan = columns.length + (hasActionCol ? 1 : 0)
  const applyTo = getRowAppearanceApplyTo(rowAppearance)

  const toggleMore = (key: string) => {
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
        const isMoreExpanded = expandedKey === rowKey
        const appearance = resolveRowAppearance(rowAppearance, row)
        const customPanel = renderRowExpandContent?.({ row, rowIndex, rowKey })
        const hasCustomPanel = customPanel != null
        const isRowActive = isMoreExpanded || hasCustomPanel
        const actionCtx = {
          row,
          rowIndex,
          rowKey,
          isMoreExpanded,
          onToggleMore: () => toggleMore(rowKey),
        }

        return (
          <Fragment key={rowKey}>
            <tr className={buildRowClass(isRowActive, appearance, applyTo)}>
              {hasActionCol && (
                <td className="ddt-expand-cell">
                  <div className="ddt-expand-cell__actions">
                    {hasMoreExpand && (
                      <button
                        type="button"
                        className={`ddt-row-action ddt-row-action--more${isMoreExpanded ? ' ddt-row-action--active' : ''}`}
                        aria-expanded={isMoreExpanded}
                        aria-label={isMoreExpanded ? 'بستن جزئیات' : 'نمایش جزئیات'}
                        title="اطلاعات بیشتر"
                        onClick={() => toggleMore(rowKey)}
                      >
                        <Info className="ddt-row-action__icon" />
                      </button>
                    )}
                    {renderRowActions?.(actionCtx)}
                  </div>
                </td>
              )}
              {columns.map((col, colIndex) => {
                const raw = getRowValue(row, col.Column)
                const text = formatCellValue(raw, col, enumLabels)
                const cellAppearance =
                  appearance &&
                  applyTo === 'cell' &&
                  columnsMatch(col.Column, appearance.column)
                    ? `ddt-td--appearance-${appearance.variant}`
                    : undefined
                const truncate = col.Column.toLowerCase().includes('paymentcode')
                  ? 'ddt-cell--truncate'
                  : undefined
                const tdClass = [cellAppearance, truncate].filter(Boolean).join(' ') || undefined

                return (
                  <td
                    key={col.Column}
                    data-type={col.Type}
                    data-column={col.Column}
                    data-first-data={colIndex === 0 || undefined}
                    data-appearance={
                      cellAppearance ? appearance?.variant : undefined
                    }
                    dir={col.Column.toLowerCase().includes('pan') ? 'ltr' : undefined}
                    title={text}
                    className={tdClass}
                  >
                    {renderCellContent(
                      row,
                      col,
                      enumLabels,
                      appearance,
                      applyTo,
                    )}
                  </td>
                )
              })}
            </tr>
            {hasMoreExpand && isMoreExpanded && (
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
            {hasCustomPanel && (
              <tr className="ddt-expand-row">
                <td colSpan={colSpan}>{customPanel}</td>
              </tr>
            )}
          </Fragment>
        )
      })}
    </>
  )
}
