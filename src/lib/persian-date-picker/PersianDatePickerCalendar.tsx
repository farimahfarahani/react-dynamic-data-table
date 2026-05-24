import type { CSSProperties, RefObject } from 'react'
import { ChevronLeft, ChevronRight } from '../components/icons/ChevronIcons'
import { toPersianNumber } from '../utils/toPersianNumber'
import { PERSIAN_DAYS, PERSIAN_MONTHS } from './persianCalendar'
import {
  buildCalendarDays,
  isSameJalaliDate,
  navigateJalaliMonth,
  type CalendarPlacement,
} from './calendarUtils'

interface PersianDatePickerCalendarProps {
  year: number
  month: number
  value: string | null
  placement: CalendarPlacement
  onDaySelect: (day: number) => void
  onNavigate: (year: number, month: number) => void
  menuRef?: RefObject<HTMLDivElement | null>
  style?: CSSProperties
}

export function PersianDatePickerCalendar({
  year,
  month,
  value,
  placement,
  onDaySelect,
  onNavigate,
  menuRef,
  style,
}: PersianDatePickerCalendarProps) {
  const days = buildCalendarDays(year, month)

  const goMonth = (direction: 'prev' | 'next') => {
    const next = navigateJalaliMonth(year, month, direction)
    onNavigate(next.year, next.month)
  }

  return (
    <div
      ref={menuRef}
      className={`ddt-pdp__calendar ddt-pdp__calendar--anchored ddt-pdp__calendar--${placement}`}
      style={style}
      dir="rtl"
      role="dialog"
      aria-label="تقویم شمسی"
      onMouseDown={(e) => e.stopPropagation()}
    >
      <div className="ddt-pdp__calendar-header">
        <button
          type="button"
          className="ddt-pdp__nav-btn"
          onClick={() => goMonth('prev')}
          aria-label="ماه قبل"
        >
          <ChevronRight className="ddt-pdp__nav-icon" />
        </button>
        <span className="ddt-pdp__month-label">
          {PERSIAN_MONTHS[month]} {toPersianNumber(year)}
        </span>
        <button
          type="button"
          className="ddt-pdp__nav-btn"
          onClick={() => goMonth('next')}
          aria-label="ماه بعد"
        >
          <ChevronLeft className="ddt-pdp__nav-icon" />
        </button>
      </div>

      <div className="ddt-pdp__weekdays">
        {PERSIAN_DAYS.map((day) => (
          <div key={day} className="ddt-pdp__weekday">
            {day}
          </div>
        ))}
      </div>

      <div className="ddt-pdp__days">
        {days.map((day, index) => (
          <div key={index} className="ddt-pdp__day-cell">
            {day != null && (
              <button
                type="button"
                className={`ddt-pdp__day-btn${
                  isSameJalaliDate(year, month, day, value)
                    ? ' ddt-pdp__day-btn--selected'
                    : ''
                }`}
                onClick={() => onDaySelect(day)}
              >
                {toPersianNumber(day)}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
