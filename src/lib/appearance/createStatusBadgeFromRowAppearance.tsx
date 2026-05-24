import type { RenderMobileStatusBadgeFn } from '../mobile/types'
import { AppearanceStatusBadge } from './AppearanceStatusBadge'
import { resolveRowAppearance } from './resolveRowAppearance'
import type { RowAppearanceInput } from './types'

/** Use with `renderStatusBadge` or let the table auto-wire when `rowAppearance` is set. */
export function createStatusBadgeFromRowAppearance(
  input: RowAppearanceInput,
): RenderMobileStatusBadgeFn {
  return function RowAppearanceStatusBadge({ row }) {
    const resolved = resolveRowAppearance(input, row)
    if (!resolved) return null
    return <AppearanceStatusBadge variant={resolved.variant} />
  }
}
