import type { RowAppearanceVariant } from './types'

const VARIANT_CLASS: Record<RowAppearanceVariant, string> = {
  success: 'ddt-status--success',
  danger: 'ddt-status--cancelled',
  warning: 'ddt-status--pending',
  info: 'ddt-status--processing',
  neutral: 'ddt-status--default',
}

export function AppearanceStatusBadge({
  variant,
}: {
  variant: RowAppearanceVariant
}) {
  const tone = VARIANT_CLASS[variant]
  return (
    <span className={`ddt-status ${tone}`} aria-hidden="true">
      <span className="ddt-status__dot" />
    </span>
  )
}
