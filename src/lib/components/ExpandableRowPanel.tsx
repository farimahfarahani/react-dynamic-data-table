import type { EnumLabelsMap, GridColumn, GridRow } from '../types'
import { getFormattedField } from '../mobile/getRowDisplayValues'

interface ExpandableRowPanelProps {
  row: GridRow
  fields: GridColumn[]
  enumLabels?: EnumLabelsMap
  title?: string
}

const WIDE_FIELD_KEYS = new Set([
  'fulladdress',
  'email',
  'description',
  'companyname',
  'street',
  'paymentcode',
  'cardholderpan',
])

function isWideField(column: string): boolean {
  return WIDE_FIELD_KEYS.has(column.toLowerCase())
}

export function ExpandableRowPanel({
  row,
  fields,
  enumLabels,
  title,
}: ExpandableRowPanelProps) {
  return (
    <div className="ddt-expand-panel">
      {title && <h2 className="ddt-expand-panel__title">{title}</h2>}
      <dl className="ddt-expand-panel__grid">
        {fields.map((col) => {
          const text = getFormattedField(row, col, enumLabels)
          const empty = !text || text === '—'

          return (
            <div
              key={col.Column}
              data-column={col.Column}
              className={[
                'ddt-expand-panel__item',
                isWideField(col.Column) && 'ddt-expand-panel__item--wide',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <dt className="ddt-expand-panel__label">{col.Title}</dt>
              <dd
                className={[
                  'ddt-expand-panel__value',
                  empty && 'ddt-expand-panel__value--empty',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {text}
              </dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
