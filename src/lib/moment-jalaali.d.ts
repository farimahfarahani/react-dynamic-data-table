declare module 'moment-jalaali' {
  import type { Moment } from 'moment'

  interface MomentJalaali extends Moment {
    jYear(): number
    jMonth(): number
    jDate(): number
    endOf(unit: 'jMonth' | string): MomentJalaali
    clone(): MomentJalaali
    day(): number
    isValid(): boolean
  }

  interface MomentJalaaliConstructor {
    (
      input?: string,
      format?: string,
      strict?: boolean,
    ): MomentJalaali
    loadPersian(options?: {
      usePersianDigits?: boolean
      dialect?: string
    }): void
  }

  const momentJalaali: MomentJalaaliConstructor
  export default momentJalaali
}
