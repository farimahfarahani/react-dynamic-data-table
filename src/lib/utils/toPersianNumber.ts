const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const

/** Arabic-Indic (٠–٩) and Extended Arabic-Indic (۰–۹) → Latin */
const EASTERN_DIGIT_TO_LATIN: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
}

/** Display: Latin/Arabic-Indic digits → Persian (۰–۹). */
export function toPersianNumber(value: number | string): string {
  return String(value).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]!)
}

/** Parse/filter: Persian or Arabic-Indic digits → Latin (0–9). */
export function toLatinNumber(value: string): string {
  return String(value).replace(
    /[0-9\u0660-\u0669\u06F0-\u06F9]/g,
    (ch) => EASTERN_DIGIT_TO_LATIN[ch] ?? ch,
  )
}
