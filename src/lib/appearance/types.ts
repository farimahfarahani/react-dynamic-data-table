import type { GridRow } from '../types'

/** Visual tone applied to a row, cell, or status badge. */
export type RowAppearanceVariant =
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'
  | 'neutral'

/** Where `rowAppearance` styles are applied on desktop. Mobile badge uses `badge`. */
export type RowAppearanceApplyTo = 'row' | 'cell' | 'badge'

/**
 * Declarative mapping: read `column` from each row, map value → variant.
 * Keys in `valueMap` are normalized (e.g. boolean true/false, 1/0).
 */
export interface RowAppearanceConfig {
  /** Row field / server column name (matched case-insensitively). */
  column: string
  valueMap: Record<string, RowAppearanceVariant>
  defaultVariant?: RowAppearanceVariant
  /** Default `row` — light background on the whole desktop row. */
  applyTo?: RowAppearanceApplyTo
}

export interface ResolveRowAppearanceProps {
  row: GridRow
  column: string
  value: unknown
}

/** Full control: return a variant per row (any parsing logic). */
export type ResolveRowAppearanceFn = (props: {
  row: GridRow
}) => RowAppearanceVariant | null | undefined

export type RowAppearanceInput = RowAppearanceConfig | ResolveRowAppearanceFn

export interface ResolvedRowAppearance {
  variant: RowAppearanceVariant
  column: string
  value: unknown
}
