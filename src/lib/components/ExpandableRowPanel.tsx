import type { EnumLabelsMap, GridColumn, GridRow } from '../types'
import { getFormattedField } from '../mobile/getRowDisplayValues'

interface ExpandableRowPanelProps {
  row: GridRow
  fields: GridColumn[]
  enumLabels?: EnumLabelsMap
  title?: string
}

export function ExpandableRowPanel({
  row,
  fields,
  enumLabels,
  title,
}: ExpandableRowPanelProps) {
  return (
    <div className="ddt-expand-panel">
      <div className="ddt-expand-panel__section">
        {title && <h2 className="ddt-expand-panel__title">{title}</h2>}
        <div className="ddt-expand-panel__grid">
          {fields.map((col) => (
            <div key={col.Column} className="ddt-expand-panel__card">
              <span className="ddt-expand-panel__label">{col.Title}</span>
              <span className="ddt-expand-panel__value">
                {getFormattedField(row, col, enumLabels)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
