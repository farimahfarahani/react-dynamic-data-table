import type { MobileCardLayoutConfig } from '../lib'

/**
 * چیدمان کارت موبایل — در پروژه مصرف‌کننده سفارشی کنید.
 * bottom sheet از همان `expandableRow` دسکتاپ پر می‌شود (expandableRowFields.ts).
 */
export const demoMobileCardLayout: MobileCardLayoutConfig = {
  header: {
    idColumn: 'License',
    titleColumns: ['firstName', 'lastName'],
    dateColumn: 'orderCreatedDate',
    metaColumn: 'OrderUniqueId',
    statusColumn: 'OrderEventState',
  },
  cardFields: ['nationalCode', 'Amount', 'Psp'],
  fieldLabels: {
    firstName: 'نام',
    lastName: 'نام خانوادگی',
    nationalCode: 'کد ملی',
  },
}
