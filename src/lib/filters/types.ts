import type { ReactNode } from 'react'

export interface ColumnFilterOption {
  value: string
  label: string
}

export type ColumnFilterConfig =
  | { type: 'text'; placeholder?: string }
  | {
      type: 'select'
      options: ColumnFilterOption[]
      emptyLabel?: string
    }
  | {
      type: 'date'
      placeholder?: string
      calendarPlacement?: 'above' | 'below'
    }

/** Minimal column shape — compatible with GridColumn from the package. */
export interface ColumnFilterColumn {
  Column: string
  Title: string
  Type: string
  EnumType?: string
}

export interface ColumnFilterContext {
  enumLabels?: Record<string, Record<string, string>>
}

export type ResolveColumnFilterFn = (
  column: ColumnFilterColumn,
  context: ColumnFilterContext,
) => ColumnFilterConfig

export interface ColumnFilterRenderProps {
  column: ColumnFilterColumn
  value: string
  onChange: (value: string) => void
  context: ColumnFilterContext
}

export type RenderColumnFilterFn = (
  props: ColumnFilterRenderProps,
) => ReactNode | null
