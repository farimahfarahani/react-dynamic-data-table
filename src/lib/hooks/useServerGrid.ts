import { useCallback, useEffect, useMemo, useState } from 'react'
import type {
  GridQueryParams,
  GridResponse,
  GridRow,
  UseServerGridOptions,
  UseServerGridResult,
} from '../types'
import { useDebouncedValue } from './useDebouncedValue'

const DEFAULT_PAGE_SIZE = 10

export function useServerGrid<TRow extends GridRow = GridRow>(
  options: UseServerGridOptions<TRow>,
): UseServerGridResult<TRow> {
  const {
    fetchData,
    initialQuery,
    enumLabels,
    resolveColumnFilter,
    renderColumnFilter,
    mobileLayout,
    renderStatusBadge,
    rowAppearance,
    expandableRow,
    renderRowActions,
    renderRowExpandContent,
  } = options

  const [page, setPage] = useState(initialQuery?.page ?? 0)
  const [pageSize, setPageSize] = useState(
    initialQuery?.pageSize ?? DEFAULT_PAGE_SIZE,
  )
  const [filters, setFilters] = useState<Record<string, string>>(
    initialQuery?.filters ?? {},
  )
  const [sortColumn, setSortColumn] = useState(initialQuery?.sortColumn)
  const [sortDescending, setSortDescending] = useState(
    initialQuery?.sortDescending,
  )

  const debouncedFilters = useDebouncedValue(filters, 400)

  const query = useMemo<GridQueryParams>(
    () => ({
      page,
      pageSize,
      filters: debouncedFilters,
      sortColumn,
      sortDescending,
    }),
    [page, pageSize, debouncedFilters, sortColumn, sortDescending],
  )

  const [response, setResponse] = useState<GridResponse<TRow> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshToken, setRefreshToken] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function run() {
      setLoading(true)
      setError(null)
      try {
        const result = await fetchData(query)
        if (!cancelled) {
          setResponse(result)
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'خطا در دریافت داده')
          setResponse(null)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void run()
    return () => {
      cancelled = true
    }
  }, [fetchData, query, refreshToken])

  const setQuery = useCallback((next: GridQueryParams) => {
    setPage(next.page ?? 0)
    setPageSize(next.pageSize ?? DEFAULT_PAGE_SIZE)
    setFilters(next.filters ?? {})
    setSortColumn(next.sortColumn)
    setSortDescending(next.sortDescending)
  }, [])

  const setPageOnly = useCallback((p: number) => {
    setPage(p)
  }, [])

  const setPageSizeOnly = useCallback((size: number) => {
    setPageSize(size)
    setPage(0)
  }, [])

  const setFilter = useCallback((column: string, value: string) => {
    setFilters((prev) => {
      const next = { ...prev }
      if (value.trim() === '') {
        delete next[column]
      } else {
        next[column] = value
      }
      return next
    })
    setPage(0)
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({})
    setPage(0)
  }, [])

  const refetch = useCallback(() => {
    setRefreshToken((n) => n + 1)
  }, [])

  const onQueryChange = useCallback((next: GridQueryParams) => {
    setQuery(next)
  }, [setQuery])

  const tableProps = useMemo(
    () => ({
      response,
      loading,
      error,
      query: { page, pageSize, filters, sortColumn, sortDescending },
      onQueryChange,
      filterValues: filters,
      onFilterChange: setFilter,
      enumLabels,
      resolveColumnFilter,
      renderColumnFilter,
      mobileLayout,
      renderStatusBadge,
      rowAppearance,
      onClearFilters: clearFilters,
      expandableRow,
      renderRowActions,
      renderRowExpandContent,
    }),
    [
      response,
      loading,
      error,
      page,
      pageSize,
      filters,
      sortColumn,
      sortDescending,
      onQueryChange,
      setFilter,
      enumLabels,
      resolveColumnFilter,
      renderColumnFilter,
      mobileLayout,
      renderStatusBadge,
      rowAppearance,
      clearFilters,
      expandableRow,
      renderRowActions,
      renderRowExpandContent,
    ],
  )

  return {
    response,
    loading,
    error,
    query,
    setQuery,
    setPage: setPageOnly,
    setPageSize: setPageSizeOnly,
    setFilter,
    clearFilters,
    refetch,
    tableProps,
  }
}
