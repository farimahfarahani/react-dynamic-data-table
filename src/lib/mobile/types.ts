import type { ReactNode } from 'react'
import type { EnumLabelsMap, GridColumn, GridRow } from '../types'

export interface MobileCardHeaderConfig {
  /** Primary id on card (e.g. License) */
  idColumn: string
  /** Combined title, e.g. firstName + lastName */
  titleColumns?: string[]
  dateColumn?: string
  metaColumn?: string
  statusColumn?: string
}

export interface MobileCardLayoutConfig {
  header: MobileCardHeaderConfig
  /** Key-value fields on the card body */
  cardFields: string[]
  /**
   * Fields in bottom sheet (only if `expandableRow` is not passed to the table).
   * `'extraColumns'` = visible extraColumns from server.
   * Or explicit column / data field names.
   */
  sheetFields?: string[] | 'extraColumns'
  /** Appended after extraColumns when sheetFields is 'extraColumns' */
  sheetExtraFields?: string[]
  /** Titles for data fields not defined in columns/extraColumns */
  fieldLabels?: Record<string, string>
}

export interface MobileStatusBadgeProps {
  column: string
  value: unknown
  row: GridRow
  enumLabels?: EnumLabelsMap
}

export type RenderMobileStatusBadgeFn = (
  props: MobileStatusBadgeProps,
) => ReactNode

export interface ResolvedMobileLayout {
  cardFields: GridColumn[]
  sheetFields: GridColumn[]
}
