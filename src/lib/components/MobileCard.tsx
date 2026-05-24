import type { RowAppearanceVariant } from '../appearance/types'
import type { MobileCardHeaderConfig, RenderMobileStatusBadgeFn } from '../mobile/types'
import type { EnumLabelsMap, GridColumn, GridRow } from '../types'
import { getFormattedField, getJoinedRowValue } from '../mobile/getRowDisplayValues'
import { getRowValue } from '../utils/getRowValue'
import { toPersianNumber } from '../utils/toPersianNumber'
import { DefaultStatusBadge } from './DefaultStatusBadge'

interface MobileCardProps {
  row: GridRow
  columnDefs: GridColumn[]
  header: MobileCardHeaderConfig
  cardFields: GridColumn[]
  enumLabels?: EnumLabelsMap
  renderStatusBadge?: RenderMobileStatusBadgeFn
  appearanceVariant?: RowAppearanceVariant
  onOpen: () => void
}

function findColumn(defs: GridColumn[], name: string): GridColumn {
  return (
    defs.find((c) => c.Column.toLowerCase() === name.toLowerCase()) ?? {
      Column: name,
      Title: name,
      Visible: true,
      Type: 'string',
    }
  )
}

export function MobileCard({
  row,
  columnDefs,
  header,
  cardFields,
  enumLabels,
  renderStatusBadge: RenderStatus = DefaultStatusBadge,
  appearanceVariant,
  onOpen,
}: MobileCardProps) {
  const id = getRowValue(row, header.idColumn)

  const title = header.titleColumns?.length
    ? getJoinedRowValue(row, header.titleColumns, enumLabels, columnDefs)
    : null

  const dateCol = header.dateColumn
    ? findColumn(columnDefs, header.dateColumn)
    : null
  const metaCol = header.metaColumn
    ? findColumn(columnDefs, header.metaColumn)
    : null
  const statusCol = header.statusColumn

  const date = dateCol ? getFormattedField(row, dateCol, enumLabels) : null
  const meta = metaCol ? getFormattedField(row, metaCol, enumLabels) : null
  const statusValue = statusCol ? getRowValue(row, statusCol) : undefined

  const cardClass = [
    'ddt-card',
    appearanceVariant && `ddt-card--appearance-${appearanceVariant}`,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article
      className={cardClass}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
    >
      <header className="ddt-card__header">
        <div className="ddt-card__header-main">
          <div className="ddt-card__id-row">
            {statusCol != null && (
              <RenderStatus
                column={statusCol}
                value={statusValue}
                row={row}
                enumLabels={enumLabels}
              />
            )}
            <span className="ddt-card__id">
              {id != null ? toPersianNumber(String(id)) : '—'}
            </span>
          </div>
          {title && title !== '—' && (
            <div className="ddt-card__title">{title}</div>
          )}
        </div>
        <div className="ddt-card__header-meta">
          {date && <div className="ddt-card__date">{date}</div>}
          {meta && <div className="ddt-card__meta">{meta}</div>}
        </div>
      </header>

      <dl className="ddt-card__fields">
        {cardFields.map((col) => (
          <div key={col.Column} className="ddt-card__field">
            <dt>{col.Title}</dt>
            <dd>{getFormattedField(row, col, enumLabels)}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
