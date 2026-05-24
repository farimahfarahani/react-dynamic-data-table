import { useState } from 'react'
import type { RenderRowActionsFn, RenderRowExpandContentFn } from '../lib'

/** Example: second icon + panel in the consumer app (not built into the package). */
export function useConsumerRowActions(): {
  renderRowActions: RenderRowActionsFn
  renderRowExpandContent: RenderRowExpandContentFn
} {
  const [openKey, setOpenKey] = useState<string | null>(null)

  const renderRowActions: RenderRowActionsFn = ({
    rowKey,
    onToggleMore,
    isMoreExpanded,
  }) => {
    const isCustomOpen = openKey === rowKey

    return (
      <button
        type="button"
        className={`ddt-row-action ddt-row-action--more${isCustomOpen ? ' ddt-row-action--active' : ''}`}
        aria-expanded={isCustomOpen}
        title="سرویس سفارشی"
        onClick={(e) => {
          e.stopPropagation()
          if (isMoreExpanded) onToggleMore()
          setOpenKey((prev) => (prev === rowKey ? null : rowKey))
        }}
      >
        <svg
          className="ddt-row-action__icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
        </svg>
      </button>
    )
  }

  const renderRowExpandContent: RenderRowExpandContentFn = ({ row, rowKey }) => {
    if (openKey !== rowKey) return null

    const id =
      row.OrderUniqueId != null
        ? String(row.OrderUniqueId)
        : row.orderUniqueId != null
          ? String(row.orderUniqueId)
          : '—'

    return (
      <div className="ddt-expand-panel">
        <h2 className="ddt-expand-panel__title">سرویس سفارشی</h2>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          این پنل و API call در پروژه مصرف‌کننده است — شناسه: {id}
        </p>
      </div>
    )
  }

  return { renderRowActions, renderRowExpandContent }
}
