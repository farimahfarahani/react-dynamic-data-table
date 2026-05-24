import { useMemo } from 'react'
import { getPaginationRange } from '../utils/getPaginationRange'
import { toPersianNumber } from '../utils/toPersianNumber'
import { ChevronLeft, ChevronRight } from './icons/ChevronIcons'
import { PageSizeDropdown } from './PageSizeDropdown'

export interface PaginationProps {
  /** Current page (1-based) */
  pageNumber: number
  totalCount: number
  pageSize: number
  loading?: boolean
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
  pageSizeOptions?: number[]
}

export function Pagination({
  pageNumber,
  pageSize,
  totalCount,
  loading,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 100],
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize))
  const safeCurrentPage = Math.min(Math.max(pageNumber, 1), totalPages)

  const startRow =
    totalCount === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1
  const endRow = Math.min(safeCurrentPage * pageSize, totalCount)

  const paginationRange = useMemo(
    () => getPaginationRange(totalPages, safeCurrentPage, 1),
    [totalPages, safeCurrentPage],
  )

  if (totalCount === 0) {
    return (
      <div className="ddt-pagination ddt-pagination--empty">
        موردی یافت نشد
      </div>
    )
  }

  const goPrev = () => onPageChange(Math.max(1, safeCurrentPage - 1))
  const goNext = () => onPageChange(Math.min(totalPages, safeCurrentPage + 1))
  const isPrevDisabled = loading || safeCurrentPage <= 1
  const isNextDisabled = loading || safeCurrentPage >= totalPages

  const rowInfo = (
    <>
      ردیف <span className="ddt-pagination__emph">{toPersianNumber(startRow)}</span>{' '}
      تا <span className="ddt-pagination__emph">{toPersianNumber(endRow)}</span> از{' '}
      <span className="ddt-pagination__emph">{toPersianNumber(totalCount)}</span>
    </>
  )

  const pageSizeControl = (
    <div className="ddt-pagination__page-size-wrap">
      <span className="ddt-pagination__page-size-label">نمایش:</span>
      <PageSizeDropdown
        pageSize={pageSize}
        pageSizeOptions={pageSizeOptions}
        onPageSizeChange={onPageSizeChange}
        compact
      />
      <span className="ddt-pagination__page-size-suffix ddt-pagination__page-size-suffix--desktop">
        ردیف
      </span>
    </div>
  )

  return (
    <div className="ddt-pagination" data-loading={loading || undefined}>
      {/* mobile */}
      <div className="ddt-pagination__mobile">
        <div className="ddt-pagination__mobile-top">
          <div className="ddt-pagination__info">{rowInfo}</div>
          {pageSizeControl}
        </div>

        <div className="ddt-pagination__mobile-nav">
          <button
            type="button"
            className="ddt-pagination__nav-btn"
            disabled={isPrevDisabled}
            onClick={goPrev}
            title="صفحه قبلی"
            aria-label="صفحه قبلی"
          >
            <ChevronRight className="ddt-pagination__nav-icon" />
          </button>

          <div className="ddt-pagination__mobile-page">
            {toPersianNumber(safeCurrentPage)}{' '}
            <span className="ddt-pagination__mobile-of">از</span>{' '}
            {toPersianNumber(totalPages)}
          </div>

          <button
            type="button"
            className="ddt-pagination__nav-btn"
            disabled={isNextDisabled}
            onClick={goNext}
            title="صفحه بعدی"
            aria-label="صفحه بعدی"
          >
            <ChevronLeft className="ddt-pagination__nav-icon" />
          </button>
        </div>
      </div>

      {/* desktop */}
      <div className="ddt-pagination__desktop">
        <div className="ddt-pagination__info ddt-pagination__info--desktop">
          {rowInfo}
        </div>

        <div className="ddt-pagination__desktop-controls">
          <div className="ddt-pagination__page-size-wrap ddt-pagination__page-size-wrap--desktop">
            <span className="ddt-pagination__page-size-label">نمایش:</span>
            <PageSizeDropdown
              pageSize={pageSize}
              pageSizeOptions={pageSizeOptions}
              onPageSizeChange={onPageSizeChange}
            />
            <span className="ddt-pagination__page-size-suffix ddt-pagination__page-size-suffix--desktop">
              ردیف
            </span>
          </div>

          <div className="ddt-pagination__pages">
            <button
              type="button"
              className="ddt-pagination__nav-btn"
              disabled={isPrevDisabled}
              onClick={goPrev}
              title="صفحه قبلی"
              aria-label="صفحه قبلی"
            >
              <ChevronRight className="ddt-pagination__nav-icon" />
            </button>

            {paginationRange.map((item, idx) =>
              typeof item === 'number' ? (
                <button
                  key={`page-${item}`}
                  type="button"
                  className={`ddt-pagination__page-btn${item === safeCurrentPage ? ' ddt-pagination__page-btn--active' : ''}`}
                  disabled={loading}
                  onClick={() => onPageChange(item)}
                >
                  {toPersianNumber(item)}
                </button>
              ) : (
                <span
                  key={`ellipsis-${idx}`}
                  className="ddt-pagination__ellipsis"
                  aria-hidden="true"
                >
                  ...
                </span>
              ),
            )}

            <button
              type="button"
              className="ddt-pagination__nav-btn"
              disabled={isNextDisabled}
              onClick={goNext}
              title="صفحه بعدی"
              aria-label="صفحه بعدی"
            >
              <ChevronLeft className="ddt-pagination__nav-icon" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
