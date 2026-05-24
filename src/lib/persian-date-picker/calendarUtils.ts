import { toLatinNumber } from '../utils/toPersianNumber'
import { ensurePersianMoment } from './momentConfig'

export type CalendarPlacement = 'above' | 'below'

/** jMonth is 0-based in moment-jalaali */
export function formatJalaliDate(year: number, jMonth: number, day: number): string {
  return `${year}/${String(jMonth + 1).padStart(2, '0')}/${String(day).padStart(2, '0')}`
}

export function parseJalaliDate(value: string | null | undefined): {
  year: number
  month: number
} | null {
  if (!value?.trim()) return null
  const moment = ensurePersianMoment()
  const parsed = moment(toLatinNumber(value.trim()), 'jYYYY/jMM/jDD', true)
  if (!parsed.isValid()) return null
  return { year: parsed.jYear(), month: parsed.jMonth() }
}

export function navigateJalaliMonth(
  year: number,
  month: number,
  direction: 'prev' | 'next',
): { year: number; month: number } {
  if (direction === 'prev') {
    if (month === 0) return { year: year - 1, month: 11 }
    return { year, month: month - 1 }
  }
  if (month === 11) return { year: year + 1, month: 0 }
  return { year, month: month + 1 }
}

export function buildCalendarDays(year: number, jMonth: number): (number | null)[] {
  const moment = ensurePersianMoment()
  const firstDayOfMonth = moment(`${year}/${jMonth + 1}/1`, 'jYYYY/jMM/jDD')
  const daysInMonth = firstDayOfMonth.clone().endOf('jMonth').jDate()
  const firstDayOfWeek = (firstDayOfMonth.day() + 1) % 7
  const days: (number | null)[] = []

  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push(null)
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day)
  }
  return days
}

export function isSameJalaliDate(
  year: number,
  jMonth: number,
  day: number,
  value: string | null | undefined,
): boolean {
  if (!value) return false
  return value === formatJalaliDate(year, jMonth, day)
}

export function todayJalali(): { year: number; month: number } {
  const moment = ensurePersianMoment()
  const now = moment()
  return { year: now.jYear(), month: now.jMonth() }
}
