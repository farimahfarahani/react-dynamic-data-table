import type { RowAppearanceConfig, RowAppearanceVariant } from './types'

export interface BooleanRowAppearanceOptions {
  applyTo?: RowAppearanceConfig['applyTo']
  defaultVariant?: RowAppearanceVariant
}

/** Shorthand: `true` → success (green), `false` → danger (red) by default. */
export function booleanRowAppearance(
  column: string,
  when: {
    true?: RowAppearanceVariant
    false?: RowAppearanceVariant
  } = {},
  options: BooleanRowAppearanceOptions = {},
): RowAppearanceConfig {
  return {
    column,
    applyTo: options.applyTo ?? 'row',
    defaultVariant: options.defaultVariant,
    valueMap: {
      true: when.true ?? 'success',
      false: when.false ?? 'danger',
    },
  }
}
