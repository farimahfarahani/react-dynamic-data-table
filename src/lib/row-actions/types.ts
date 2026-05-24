import type { ReactNode } from 'react'
import type { GridRow } from '../types'

export interface RowActionsRenderProps<TRow extends GridRow = GridRow> {
  row: TRow
  rowIndex: number
  /** Stable key for this row (use in your open/close state). */
  rowKey: string
  isMoreExpanded: boolean
  onToggleMore: () => void
}

/** Extra icon buttons in the sticky action column (desktop). */
export type RenderRowActionsFn<TRow extends GridRow = GridRow> = (
  props: RowActionsRenderProps<TRow>,
) => ReactNode

export interface RowExpandContentRenderProps<TRow extends GridRow = GridRow> {
  row: TRow
  rowIndex: number
  rowKey: string
}

/**
 * Optional second expand row below the record (desktop).
 * Return `null` when closed; return content when your icon is active.
 */
export type RenderRowExpandContentFn<TRow extends GridRow = GridRow> = (
  props: RowExpandContentRenderProps<TRow>,
) => ReactNode | null
