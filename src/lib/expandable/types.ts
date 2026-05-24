import type { ColumnType } from '../types'

export interface ExpandableRowField {
  /** Data / column key (e.g. economicNumber, OrderEventState) */
  column: string
  title: string
  type?: ColumnType
  enumType?: string
}

/** Manual list of expand-panel fields (legacy / override). */
export interface ExpandableRowFieldsConfig {
  fields: ExpandableRowField[]
}

/**
 * `'extraColumns'` — use visible entries from `GridResponse.extraColumns` (server).
 * Or pass `{ fields: [...] }` for a fixed list in the app.
 */
export type ExpandableRowConfig = 'extraColumns' | ExpandableRowFieldsConfig
