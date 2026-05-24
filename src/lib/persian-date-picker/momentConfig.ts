import moment from 'moment-jalaali'

let configured = false

export function ensurePersianMoment(): typeof moment {
  if (!configured) {
    moment.loadPersian({
      usePersianDigits: false,
      dialect: 'persian-modern',
    })
    configured = true
  }
  return moment
}
