import { getEnumFilterOptions } from '../utils/getEnumFilterOptions'
import type {
  ColumnFilterColumn,
  ColumnFilterConfig,
  ColumnFilterContext,
} from './types'

/**
 * Helper for your `resolveColumnFilter`: builds a select config from enumLabels.
 * Call it only for columns you want as dropdown in the consumer project.
 */
export function selectFilterFromEnumLabels(
  column: ColumnFilterColumn,
  context: ColumnFilterContext,
  emptyLabel = 'همه',
): ColumnFilterConfig | null {
  const options = getEnumFilterOptions(column, context.enumLabels)
  if (options.length === 0) return null

  return { type: 'select', options, emptyLabel }
}
