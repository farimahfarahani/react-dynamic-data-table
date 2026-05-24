import type { GridColumn } from '../types'
import type {
  ExpandableRowConfig,
  ExpandableRowField,
  ExpandableRowFieldsConfig,
} from './types'

function columnIndex(columns: GridColumn[]): Map<string, GridColumn> {
  return new Map(columns.map((c) => [c.Column.toLowerCase(), c]))
}

function toGridColumn(
  field: ExpandableRowField,
  index: Map<string, GridColumn>,
): GridColumn {
  const fromServer = index.get(field.column.toLowerCase())
  return {
    Column: field.column,
    Title: field.title,
    Visible: true,
    Type: field.type ?? fromServer?.Type ?? 'string',
    EnumType: field.enumType ?? fromServer?.EnumType,
  }
}

export function isExpandableFieldsConfig(
  config: ExpandableRowConfig,
): config is ExpandableRowFieldsConfig {
  return config !== 'extraColumns'
}

export function getVisibleExtraColumns(extraColumns: GridColumn[] = []): GridColumn[] {
  return extraColumns.filter((c) => c.Visible)
}

export function getExpandableColumnKeys(
  config?: ExpandableRowConfig | false,
  extraColumns: GridColumn[] = [],
): string[] {
  if (!config) return []
  if (config === 'extraColumns') {
    return getVisibleExtraColumns(extraColumns).map((c) => c.Column)
  }
  return config.fields.map((f) => f.column)
}

export function resolveExpandableFields(
  config: ExpandableRowConfig,
  mainColumns: GridColumn[],
  extraColumns: GridColumn[] = [],
): GridColumn[] {
  if (config === 'extraColumns') {
    return getVisibleExtraColumns(extraColumns)
  }

  const index = columnIndex([...mainColumns, ...extraColumns])
  return config.fields.map((f) => toGridColumn(f, index))
}
