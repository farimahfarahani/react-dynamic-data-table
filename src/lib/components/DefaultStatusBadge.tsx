import type { MobileStatusBadgeProps } from '../mobile/types'

const STATE_CLASS: Record<string, string> = {
  '2': 'ddt-status--pending',
  '4': 'ddt-status--cancelled',
  '6': 'ddt-status--processing',
  '7': 'ddt-status--success',
}

export function DefaultStatusBadge({ value }: MobileStatusBadgeProps) {
  const key = String(value ?? '')
  const className = STATE_CLASS[key] ?? 'ddt-status--default'

  return (
    <span className={`ddt-status ${className}`} aria-hidden="true">
      <span className="ddt-status__dot" />
    </span>
  )
}
