import { getRowValue } from '../utils/getRowValue'
import type { GridRow } from '../types'
import { normalizeRowAppearanceKey } from './normalizeRowAppearanceKey'
import type {
  ResolvedRowAppearance,
  RowAppearanceConfig,
  RowAppearanceInput,
  RowAppearanceVariant,
} from './types'

export function isRowAppearanceConfig(
  input: RowAppearanceInput,
): input is RowAppearanceConfig {
  return typeof input === 'object' && input !== null && 'column' in input
}

export function getRowAppearanceApplyTo(
  input: RowAppearanceInput | undefined,
): RowAppearanceConfig['applyTo'] {
  if (!input || !isRowAppearanceConfig(input)) return 'row'
  return input.applyTo ?? 'row'
}

function lookupVariant(
  valueMap: Record<string, RowAppearanceVariant>,
  value: unknown,
  defaultVariant?: RowAppearanceVariant,
): RowAppearanceVariant | null {
  const key = normalizeRowAppearanceKey(value)
  const normalizedMap: Record<string, RowAppearanceVariant> = {}
  for (const [mapKey, variant] of Object.entries(valueMap)) {
    normalizedMap[normalizeRowAppearanceKey(mapKey)] = variant
  }
  return normalizedMap[key] ?? defaultVariant ?? null
}

export function resolveRowAppearance(
  input: RowAppearanceInput | undefined,
  row: GridRow,
): ResolvedRowAppearance | null {
  if (!input) return null

  if (typeof input === 'function') {
    const variant = input({ row })
    if (variant == null) return null
    return { variant, column: '', value: undefined }
  }

  const column = input.column
  const value = getRowValue(row, column)
  const variant = lookupVariant(input.valueMap, value, input.defaultVariant)
  if (variant == null) return null
  return { variant, column, value }
}

export function columnsMatch(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase()
}
