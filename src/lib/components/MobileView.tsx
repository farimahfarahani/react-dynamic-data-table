import { useMemo, useState } from 'react'
import type {
  ColumnFilterContext,
  RenderColumnFilterFn,
  ResolveColumnFilterFn,
} from '../filters'
import { resolveMobileLayout } from '../mobile/resolveMobileLayout'
import type {
  MobileCardLayoutConfig,
  RenderMobileStatusBadgeFn,
} from '../mobile/types'
import { getFormattedField } from '../mobile/getRowDisplayValues'
import { getRowAppearanceApplyTo, resolveRowAppearance } from '../appearance'
import type { RowAppearanceInput } from '../appearance/types'
import type { EnumLabelsMap, GridColumn, GridRow } from '../types'
import { getRowValue } from '../utils/getRowValue'
import { BottomSheet } from './BottomSheet'
import { MobileCard } from './MobileCard'
import { MobileFilterBar } from './MobileFilterBar'

interface MobileViewProps {
  rows: GridRow[]
  mainColumns: GridColumn[]
  extraColumns?: GridColumn[]
  allFilterColumns: GridColumn[]
  mobileLayout: MobileCardLayoutConfig
  /** Same fields as desktop expandable row — used for bottom sheet when set */
  expandableSheetFields?: GridColumn[]
  enumLabels?: EnumLabelsMap
  renderStatusBadge?: RenderMobileStatusBadgeFn
  rowAppearance?: RowAppearanceInput
  filterValues: Record<string, string>
  onFilterChange?: (column: string, value: string) => void
  onClearFilters?: () => void
  filterContext: ColumnFilterContext
  resolveColumnFilter?: ResolveColumnFilterFn
  renderColumnFilter?: RenderColumnFilterFn
  loading?: boolean
  emptyMessage?: string
}

function getRowKey(row: GridRow, index: number): string {
  const id = getRowValue(row, 'OrderUniqueId') ?? getRowValue(row, 'orderUniqueId')
  const license = getRowValue(row, 'License') ?? getRowValue(row, 'license')
  const suffix =
    id != null ? String(id) : license != null ? String(license) : 'row'
  return `${index}-${suffix}`
}

export function MobileView({
  rows,
  mainColumns,
  extraColumns = [],
  allFilterColumns,
  mobileLayout,
  expandableSheetFields,
  enumLabels,
  renderStatusBadge,
  rowAppearance,
  filterValues,
  onFilterChange,
  onClearFilters,
  filterContext,
  resolveColumnFilter,
  renderColumnFilter,
  loading,
  emptyMessage = 'داده‌ای یافت نشد',
}: MobileViewProps) {
  const [sheetRow, setSheetRow] = useState<GridRow | null>(null)

  const { cardFields, sheetFields: layoutSheetFields } = useMemo(
    () => resolveMobileLayout(mobileLayout, mainColumns, extraColumns),
    [mobileLayout, mainColumns, extraColumns],
  )

  const sheetFields = useMemo(() => {
    if (expandableSheetFields && expandableSheetFields.length > 0) {
      return expandableSheetFields
    }
    return layoutSheetFields
  }, [expandableSheetFields, layoutSheetFields])

  const hasActiveFilters = Object.keys(filterValues).length > 0
  const mobileCardAppearance =
    rowAppearance && getRowAppearanceApplyTo(rowAppearance) === 'row'
      ? rowAppearance
      : undefined

  const sheetTitle = sheetRow
    ? String(
        getRowValue(sheetRow, mobileLayout.header.idColumn) ??
          mobileLayout.header.idColumn,
      )
    : ''

  return (
    <div className="ddt-mobile" data-loading={loading || undefined}>
      {onFilterChange && (
        <MobileFilterBar
          columns={allFilterColumns}
          filterValues={filterValues}
          onFilterChange={onFilterChange}
          filterContext={filterContext}
          resolveColumnFilter={resolveColumnFilter}
          renderColumnFilter={renderColumnFilter}
          onClear={onClearFilters}
          hasActiveFilters={hasActiveFilters}
        />
      )}

      <div className="ddt-mobile__list">
        {loading && rows.length === 0 ? (
          <p className="ddt-empty">{emptyMessage}</p>
        ) : rows.length === 0 ? (
          <p className="ddt-empty">{emptyMessage}</p>
        ) : (
          rows.map((row, index) => {
            const appearance = mobileCardAppearance
              ? resolveRowAppearance(mobileCardAppearance, row)
              : null
            return (
              <MobileCard
                key={getRowKey(row, index)}
                row={row}
                columnDefs={[...mainColumns, ...extraColumns]}
                header={mobileLayout.header}
                cardFields={cardFields}
                enumLabels={enumLabels}
                renderStatusBadge={renderStatusBadge}
                appearanceVariant={
                  appearance ? appearance.variant : undefined
                }
                onOpen={() => setSheetRow(row)}
              />
            )
          })
        )}
      </div>

      <BottomSheet
        open={sheetRow != null}
        title={sheetTitle ? `اطلاعات بیشتر — ${sheetTitle}` : 'اطلاعات بیشتر'}
        onClose={() => setSheetRow(null)}
      >
        {sheetRow && (
          <dl className="ddt-sheet__list">
            {sheetFields.map((col) => (
              <div key={col.Column} className="ddt-sheet__row">
                <dt>{col.Title}</dt>
                <dd>{getFormattedField(sheetRow, col, enumLabels)}</dd>
              </div>
            ))}
          </dl>
        )}
      </BottomSheet>
    </div>
  )
}
