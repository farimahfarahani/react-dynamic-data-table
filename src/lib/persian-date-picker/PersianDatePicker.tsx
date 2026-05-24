import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { createPortal } from 'react-dom'
import { toPersianNumber } from '../utils/toPersianNumber'
import { formatJalaliDate, parseJalaliDate, todayJalali } from './calendarUtils'
import { CalendarIcon, CloseIcon } from './icons'
import { PersianDatePickerCalendar } from './PersianDatePickerCalendar'
import type { PersianDatePickerProps } from './types'
import '../styles/persian-date-picker.css'

const CALENDAR_WIDTH = 280
const CALENDAR_HEIGHT_ESTIMATE = 340

export function PersianDatePicker({
  value,
  onChange,
  placeholder = 'انتخاب تاریخ',
  error = false,
  calendarPlacement = 'below',
  ariaLabel,
  className,
}: PersianDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({ visibility: 'hidden' })
  const today = todayJalali()
  const [currentMonth, setCurrentMonth] = useState(today.month)
  const [currentYear, setCurrentYear] = useState(today.year)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const updatePosition = useCallback(() => {
    const el = triggerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const spaceBelow = window.innerHeight - rect.bottom
    const spaceAbove = rect.top
    const openUp =
      calendarPlacement === 'above' ||
      (calendarPlacement === 'below' &&
        spaceBelow < CALENDAR_HEIGHT_ESTIMATE &&
        spaceAbove > spaceBelow)

    setMenuStyle({
      position: 'fixed',
      width: CALENDAR_WIDTH,
      zIndex: 99999,
      visibility: 'visible',
      ...(openUp
        ? { top: rect.top - 8, transform: 'translateY(-100%)' }
        : { top: rect.bottom + 8 }),
      // در RTL تراز با لبه راست اینپوت
      left: Math.max(8, rect.right - CALENDAR_WIDTH),
    })
  }, [calendarPlacement])

  useLayoutEffect(() => {
    if (!isOpen) return
    updatePosition()
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [isOpen, updatePosition])

  useEffect(() => {
    if (!isOpen) return
    const parsed = parseJalaliDate(value)
    if (parsed) {
      setCurrentMonth(parsed.month)
      setCurrentYear(parsed.year)
    }
  }, [isOpen, value])

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (triggerRef.current?.contains(target)) return
      if (menuRef.current?.contains(target)) return
      setIsOpen(false)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    const timerId = window.setTimeout(() => {
      document.addEventListener('mousedown', handlePointerDown, true)
      document.addEventListener('keydown', handleKeyDown)
    }, 0)

    return () => {
      window.clearTimeout(timerId)
      document.removeEventListener('mousedown', handlePointerDown, true)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const label = value ? toPersianNumber(value) : placeholder
  const rootClass = [
    'ddt-pdp',
    error ? 'ddt-pdp--error' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const handleClear = (event: React.MouseEvent) => {
    event.stopPropagation()
    onChange(null)
    setIsOpen(false)
  }

  const handleDaySelect = (day: number) => {
    onChange(formatJalaliDate(currentYear, currentMonth, day))
    setIsOpen(false)
  }

  return (
    <div className={rootClass}>
      <div className="ddt-pdp__trigger" dir="rtl">
        <button
          ref={triggerRef}
          type="button"
          className="ddt-pdp__trigger-btn"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label={ariaLabel ?? placeholder}
        >
          <span className="ddt-pdp__label">{label}</span>
          <CalendarIcon className="ddt-pdp__calendar-icon" />
        </button>
        {value && (
          <button
            type="button"
            className="ddt-pdp__clear"
            onClick={handleClear}
            title="پاک کردن"
            aria-label="پاک کردن تاریخ"
          >
            <CloseIcon className="ddt-pdp__clear-icon" />
          </button>
        )}
      </div>

      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <PersianDatePickerCalendar
            menuRef={menuRef}
            style={menuStyle}
            year={currentYear}
            month={currentMonth}
            value={value}
            placement={calendarPlacement}
            onDaySelect={handleDaySelect}
            onNavigate={(year, month) => {
              setCurrentYear(year)
              setCurrentMonth(month)
            }}
          />,
          document.body,
        )}
    </div>
  )
}
