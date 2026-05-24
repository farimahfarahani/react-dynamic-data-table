export type ColumnType =
  | 'string'
  | 'int'
  | 'boolean'
  | 'price'
  | 'enum'
  | 'date'
  | 'datetime'

export interface GridColumn {
  Column: string
  Title: string
  Visible: boolean
  Type: ColumnType
  EnumType?: string
}

export type GridRow = Record<string, unknown>

/** Query params sent to the server (page is zero-based). */
export interface GridQueryParams {
  filters?: Record<string, string>
  sortColumn?: string
  sortDescending?: boolean
  page?: number
  pageSize?: number
}

/** Response shape from the server grid API. */
export interface GridResponse<TRow extends GridRow = GridRow> {
  data: TRow[]
  columns: GridColumn[]
  extraColumns?: GridColumn[]
  pageNumber: number
  pageSize: number
  totalCount: number
}

export type GridFetchFn<TRow extends GridRow = GridRow> = (
  params: GridQueryParams,
) => Promise<GridResponse<TRow>>

/** Maps enum type name → value → display label. */
export type EnumLabelsMap = Record<string, Record<string, string>>

import type {
  RenderColumnFilterFn,
  ResolveColumnFilterFn,
} from './filters/types'
import type { ExpandableRowConfig } from './expandable/types'
import type {
  MobileCardLayoutConfig,
  RenderMobileStatusBadgeFn,
} from './mobile/types'

export type {
  ColumnFilterConfig,
  ColumnFilterContext,
  ColumnFilterColumn,
  ColumnFilterOption,
  ColumnFilterRenderProps,
  RenderColumnFilterFn,
  ResolveColumnFilterFn,
} from './filters/types'

export type {
  ExpandableRowConfig,
  ExpandableRowField,
  ExpandableRowFieldsConfig,
} from './expandable/types'

export type {
  MobileCardHeaderConfig,
  MobileCardLayoutConfig,
  MobileStatusBadgeProps,
  RenderMobileStatusBadgeFn,
} from './mobile/types'

export interface DynamicDataTableProps<TRow extends GridRow = GridRow> {
  response: GridResponse<TRow> | null
  loading?: boolean
  error?: string | null
  query: GridQueryParams
  onQueryChange: (query: GridQueryParams) => void
  /** Immediate filter input values (debounce handled by useServerGrid). */
  filterValues?: Record<string, string>
  onFilterChange?: (column: string, value: string) => void
  /** Labels for cell display and optional use inside resolveColumnFilter. */
  enumLabels?: EnumLabelsMap
  /**
   * Define filter UI per column in your app (text, select, etc.).
   * Default: text input for all columns.
   */
  resolveColumnFilter?: ResolveColumnFilterFn
  /** Fully custom filter control; return null to use resolveColumnFilter. */
  renderColumnFilter?: RenderColumnFilterFn
  direction?: 'rtl' | 'ltr'
  className?: string
  emptyMessage?: string
  /** CSS length, e.g. "10rem" — min width per column (default 8rem). */
  minColumnWidth?: string
  /** CSS length — max width per column before ellipsis (default 22rem). */
  maxColumnWidth?: string
  /** Card layout below this width (default 768px). Set false to disable. */
  mobileLayout?: MobileCardLayoutConfig | false
  mobileBreakpoint?: string
  renderStatusBadge?: RenderMobileStatusBadgeFn
  onClearFilters?: () => void
  /**
   * Desktop expand row below each record.
   * `'extraColumns'` = visible fields from `response.extraColumns` (server).
   * `{ fields: [...] }` = manual list; those columns are hidden from the main table.
   */
  expandableRow?: ExpandableRowConfig | false
}

export interface UseServerGridOptions<TRow extends GridRow = GridRow> {
  fetchData: GridFetchFn<TRow>
  initialQuery?: GridQueryParams
  enumLabels?: EnumLabelsMap
  resolveColumnFilter?: ResolveColumnFilterFn
  renderColumnFilter?: RenderColumnFilterFn
  mobileLayout?: MobileCardLayoutConfig | false
  renderStatusBadge?: RenderMobileStatusBadgeFn
  expandableRow?: ExpandableRowConfig | false
}

export interface UseServerGridResult<TRow extends GridRow = GridRow> {
  response: GridResponse<TRow> | null
  loading: boolean
  error: string | null
  query: GridQueryParams
  setQuery: (query: GridQueryParams) => void
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void
  setFilter: (column: string, value: string) => void
  clearFilters: () => void
  refetch: () => void
  tableProps: Pick<
    DynamicDataTableProps<TRow>,
    | 'response'
    | 'loading'
    | 'error'
    | 'query'
    | 'onQueryChange'
    | 'filterValues'
    | 'onFilterChange'
    | 'enumLabels'
    | 'resolveColumnFilter'
    | 'renderColumnFilter'
    | 'mobileLayout'
    | 'renderStatusBadge'
    | 'onClearFilters'
    | 'expandableRow'
  >
}
