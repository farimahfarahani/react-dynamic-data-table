import moment from 'moment-jalaali'
import type {
  GridColumn,
  GridFetchFn,
  GridQueryParams,
  GridResponse,
} from '../lib'
import { getRowValue } from '../lib'
import gridTemplate from '../data/grid-response.json'

const JALALI_DATE_FILTER = /^\d{4}\/\d{2}\/\d{2}$/

const ALL_ROWS = gridTemplate.data as Record<string, unknown>[]
const COLUMN_DEF = gridTemplate.columns as GridColumn[]
const EXTRA_COLUMNS = gridTemplate.extraColumns as GridColumn[]
const ALL_COLUMNS = [...COLUMN_DEF, ...EXTRA_COLUMNS]

const MOCK_TOTAL = 1471

const columnByKey = new Map(
  ALL_COLUMNS.map((c) => [c.Column, c] as const),
)

function matchesFilters(
  row: Record<string, unknown>,
  filters: Record<string, string> | undefined,
): boolean {
  if (!filters || Object.keys(filters).length === 0) return true

  return Object.entries(filters).every(([column, filterValue]) => {
    const trimmed = filterValue.trim()
    if (trimmed === '') return true

    const raw = getRowValue(row, column)
    const cell = raw === null || raw === undefined ? '' : String(raw)
    const colDef = columnByKey.get(column)

    if (colDef?.Type === 'enum') {
      return cell === trimmed
    }

    if (
      (colDef?.Type === 'date' || colDef?.Type === 'datetime') &&
      JALALI_DATE_FILTER.test(trimmed)
    ) {
      const parsed = moment(cell)
      if (!parsed.isValid()) return false
      return parsed.format('jYYYY/jMM/jDD') === trimmed
    }

    return cell.toLowerCase().includes(trimmed.toLowerCase())
  })
}

/** Simulates a server grid API for local development. */
export const mockGridFetch: GridFetchFn = async (
  params: GridQueryParams,
): Promise<GridResponse> => {
  await new Promise((r) => setTimeout(r, 350))

  const page = params.page ?? 0
  const pageSize = params.pageSize ?? 10
  const filtered = ALL_ROWS.filter((row) =>
    matchesFilters(row, params.filters),
  )

  const totalCount =
    Object.keys(params.filters ?? {}).length > 0
      ? filtered.length
      : MOCK_TOTAL

  const start = page * pageSize
  const hasFilters = Object.keys(params.filters ?? {}).length > 0

  let pageRows: Record<string, unknown>[]
  if (hasFilters) {
    pageRows = filtered.slice(start, start + pageSize)
  } else if (start < filtered.length) {
    pageRows = filtered.slice(start, start + pageSize)
  } else {
    pageRows = Array.from({ length: pageSize }, (_, i) => {
      const idx = (start + i) % ALL_ROWS.length
      return ALL_ROWS[idx]!
    })
  }

  return {
    data: pageRows,
    columns: COLUMN_DEF,
    extraColumns: EXTRA_COLUMNS,
    pageNumber: page + 1,
    pageSize,
    totalCount,
  }
}
