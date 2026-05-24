import type { ColumnType, EnumLabelsMap, GridColumn } from '../types'

const dateFormatter = new Intl.DateTimeFormat('fa-IR', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

const dateTimeFormatter = new Intl.DateTimeFormat('fa-IR', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
})

const priceFormatter = new Intl.NumberFormat('fa-IR')

function formatByType(
  value: unknown,
  type: ColumnType,
  enumType: string | undefined,
  enumLabels: EnumLabelsMap | undefined,
): string {
  if (value === null || value === undefined || value === '') return '—'

  switch (type) {
    case 'boolean':
      return value === true || value === 'true' || value === 1 ? 'بله' : 'خیر'
    case 'int':
      return String(value)
    case 'price':
      return `${priceFormatter.format(Number(value))} ریال`
    case 'enum': {
      const map =
        enumType && enumLabels ? enumLabels[enumType] : undefined
      const label = map?.[String(value)]
      return label ?? String(value)
    }
    case 'date': {
      const d = new Date(String(value))
      return Number.isNaN(d.getTime()) ? String(value) : dateFormatter.format(d)
    }
    case 'datetime': {
      const d = new Date(String(value))
      return Number.isNaN(d.getTime())
        ? String(value)
        : dateTimeFormatter.format(d)
    }
    default:
      return String(value)
  }
}

export function formatCellValue(
  value: unknown,
  column: GridColumn,
  enumLabels?: EnumLabelsMap,
): string {
  return formatByType(value, column.Type, column.EnumType, enumLabels)
}
