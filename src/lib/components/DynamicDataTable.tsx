import { useMemo, type CSSProperties } from 'react'
import type { DynamicDataTableProps, GridRow } from '../types'
import {
  getExpandableColumnKeys,
  resolveExpandableFields,
} from '../expandable'
import { getVisibleColumns } from '../utils'
import { ColumnFilters } from './ColumnFilters'
import { DesktopTableBody } from './DesktopTableBody'
import { MobileView } from './MobileView'
import { Pagination } from './Pagination'
import '../styles/dynamic-data-table.css'

export function DynamicDataTable<TRow extends GridRow = GridRow>({
  response,
  loading = false,
  error = null,
  query,
  onQueryChange,
  filterValues = {},
  onFilterChange,
  onClearFilters,
  enumLabels,
  resolveColumnFilter,
  renderColumnFilter,
  expandableRow,
  mobileLayout,
  mobileBreakpoint = '768px',
  renderStatusBadge,
  direction = 'rtl',
  className = '',
  emptyMessage = 'داده‌ای یافت نشد',
  minColumnWidth,
  maxColumnWidth,
}: DynamicDataTableProps<TRow>) {
  const mainColumns = response?.columns ?? []
  const extraColumns = response?.extraColumns ?? []
  const rows = response?.data ?? []

  const excludeFromTable = useMemo(
    () => getExpandableColumnKeys(expandableRow, extraColumns),
    [expandableRow, extraColumns],
  )

  const columns = response
    ? getVisibleColumns(mainColumns, extraColumns, excludeFromTable)
    : []

  const expandableFields = useMemo(() => {
    if (!expandableRow || !response) return undefined
    const fields = resolveExpandableFields(
      expandableRow,
      mainColumns,
      extraColumns,
    )
    return fields.length > 0 ? fields : undefined
  }, [expandableRow, response, mainColumns, extraColumns])

  const hasExpand =
    expandableFields != null && expandableFields.length > 0

  const bodyResetKey = `${query.page ?? 0}-${query.pageSize ?? 10}-${rows.length}`
  const pageNumber = response?.pageNumber ?? (query.page ?? 0) + 1
  const pageSize = response?.pageSize ?? query.pageSize ?? 10
  const totalCount = response?.totalCount ?? 0

  const handlePageChange = (page: number) => {
    onQueryChange({ ...query, page: page - 1 })
  }

  const handlePageSizeChange = (size: number) => {
    onQueryChange({ ...query, pageSize: size, page: 0 })
  }

  const rootClass = ['ddt', className].filter(Boolean).join(' ')
  const isInitialLoading = loading && !response
  const isFetching = loading && !!response
  const showMobile = mobileLayout !== false && mobileLayout != null

  const tableVars = {
    ...(minColumnWidth && { '--ddt-col-min-width': minColumnWidth }),
    ...(maxColumnWidth && { '--ddt-col-max-width': maxColumnWidth }),
    '--ddt-mobile-breakpoint': mobileBreakpoint,
  } as CSSProperties

  const filterContext = { enumLabels }
  const expandHeaderCell = hasExpand ? (
    <th className="ddt-expand-col" scope="col" aria-label="جزئیات" />
  ) : null

  return (
    <div
      className={rootClass}
      dir={direction}
      style={tableVars}
      data-initial-loading={isInitialLoading || undefined}
      data-fetching={isFetching || undefined}
      data-mobile={showMobile || undefined}
      data-expandable={hasExpand || undefined}
    >
      {error && (
        <div className="ddt-error" role="alert">
          {error}
        </div>
      )}

      {showMobile && (
        <div className="ddt-view ddt-view--mobile">
          <MobileView
            rows={rows}
            mainColumns={mainColumns}
            extraColumns={extraColumns}
            allFilterColumns={getVisibleColumns(mainColumns, extraColumns)}
            mobileLayout={mobileLayout}
            expandableSheetFields={expandableFields}
            enumLabels={enumLabels}
            renderStatusBadge={renderStatusBadge}
            filterValues={filterValues}
            onFilterChange={onFilterChange}
            onClearFilters={onClearFilters}
            filterContext={filterContext}
            resolveColumnFilter={resolveColumnFilter}
            renderColumnFilter={renderColumnFilter}
            loading={loading}
            emptyMessage={emptyMessage}
          />
        </div>
      )}

      <div className="ddt-view ddt-view--desktop">
        <div className="ddt-desktop">
          <div className="ddt-table-wrap">
            <table className="ddt-table">
              <thead>
                <tr className="ddt-table__head-row">
                  {expandHeaderCell}
                  {columns.map((col) => (
                    <th key={col.Column} scope="col" data-type={col.Type}>
                      {col.Title}
                    </th>
                  ))}
                </tr>
                {columns.length > 0 && onFilterChange && (
                  <ColumnFilters
                    columns={columns}
                    filterValues={filterValues}
                    onFilterChange={onFilterChange}
                    filterContext={filterContext}
                    resolveColumnFilter={resolveColumnFilter}
                    renderColumnFilter={renderColumnFilter}
                    leadingCell={
                      hasExpand ? (
                        <th className="ddt-expand-col ddt-filters__cell" />
                      ) : undefined
                    }
                  />
                )}
              </thead>
              <tbody>
                <DesktopTableBody
                  key={bodyResetKey}
                  rows={rows}
                  columns={columns}
                  expandableFields={expandableFields}
                  enumLabels={enumLabels}
                  loading={loading}
                  emptyMessage={emptyMessage}
                />
              </tbody>
            </table>
          </div>

          {totalCount > 0 && (
            <Pagination
              pageNumber={pageNumber}
              pageSize={pageSize}
              totalCount={totalCount}
              loading={loading}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
            />
          )}
        </div>
      </div>

      {showMobile && totalCount > 0 && (
        <div className="ddt-view ddt-view--mobile-pagination">
          <Pagination
            pageNumber={pageNumber}
            pageSize={pageSize}
            totalCount={totalCount}
            loading={loading}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        </div>
      )}
    </div>
  )
}
