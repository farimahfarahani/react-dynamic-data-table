import type { ExpandableRowConfig } from '../lib'

/** لیست دستی فیلدهای expand — اگر از سرور می‌خواهید: expandableRow: 'extraColumns' */
export const demoExpandableRowConfig: ExpandableRowConfig = {
  fields: [
    { column: 'economicNumber', title: 'کد اقتصادی' },
    { column: 'tellCode', title: 'کد شهر' },
    { column: 'phoneNumber', title: 'شماره تماس' },
    { column: 'email', title: 'ایمیل' },
    { column: 'companyName', title: 'شرکت' },
    { column: 'uniqueIdentifier', title: 'شناسه ثبتی' },
    {
      column: 'customerType',
      title: 'نوع مشتری',
      type: 'enum',
      enumType: 'CustomerTypeEnum',
    },
    { column: 'province', title: 'استان' },
    { column: 'city', title: 'شهر' },
    { column: 'postalCode', title: 'کد پستی' },
    { column: 'fullAddress', title: 'آدرس' },
    { column: 'street', title: 'خیابان' },
    { column: 'plaqueNo', title: 'پلاک' },
    { column: 'paymentCode', title: 'کد پیگیری' },
    { column: 'CardHolderPan', title: 'شماره کارت' },
    {
      column: 'OrderEventState',
      title: 'نوع سفارش',
      type: 'enum',
      enumType: 'OrderEventStateEnum',
    },
  ],
}
