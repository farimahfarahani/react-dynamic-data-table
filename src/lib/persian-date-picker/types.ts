import type { CalendarPlacement } from './calendarUtils'

export interface PersianDatePickerProps {
  value: string | null
  onChange: (value: string | null) => void
  placeholder?: string
  error?: boolean
  calendarPlacement?: CalendarPlacement
  /** برای فیلتر جدول — برچسب دسترس‌پذیری */
  ariaLabel?: string
  className?: string
}
