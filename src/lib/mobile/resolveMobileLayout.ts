import type { GridColumn } from '../types'
import type { MobileCardLayoutConfig, ResolvedMobileLayout } from './types'

function columnIndex(columns: GridColumn[]): Map<string, GridColumn> {
  return new Map(columns.map((c) => [c.Column, c]))
}

function syntheticColumn(name: string, title?: string): GridColumn {
  return {
    Column: name,
    Title: title ?? name,
    Visible: true,
    Type: 'string',
  }
}

function resolveFieldColumns(
  names: string[],
  mainCols: GridColumn[],
  extraCols: GridColumn[],
  fieldLabels?: Record<string, string>,
): GridColumn[] {
  const index = columnIndex([...mainCols, ...extraCols])
  return names.map(
    (name) => index.get(name) ?? syntheticColumn(name, fieldLabels?.[name]),
  )
}

export function resolveMobileLayout(
  config: MobileCardLayoutConfig,
  mainColumns: GridColumn[],
  extraColumns: GridColumn[] = [],
): ResolvedMobileLayout {
  const visibleExtra = extraColumns.filter((c) => c.Visible)

  const sheetNames = (() => {
    if (config.sheetFields === 'extraColumns' || config.sheetFields === undefined) {
      return [
        ...visibleExtra.map((c) => c.Column),
        ...(config.sheetExtraFields ?? []),
      ]
    }
    return config.sheetFields
  })()

  const headerUsed = new Set([
    config.header.idColumn,
    ...(config.header.titleColumns ?? []),
    config.header.dateColumn,
    config.header.metaColumn,
    config.header.statusColumn,
  ].filter(Boolean) as string[])

  const cardFields = resolveFieldColumns(
    config.cardFields.filter((f) => !headerUsed.has(f)),
    mainColumns,
    extraColumns,
    config.fieldLabels,
  )

  const sheetFields = resolveFieldColumns(
    sheetNames,
    mainColumns,
    extraColumns,
    config.fieldLabels,
  )

  return { cardFields, sheetFields }
}
