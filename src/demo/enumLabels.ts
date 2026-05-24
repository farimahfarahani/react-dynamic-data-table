import type { EnumLabelsMap } from '../lib'

const orderEventState = {
  '2': 'در انتظار پرداخت',
  '4': 'لغو شده',
  '6': 'در حال پردازش',
  '7': 'پرداخت شده',
}

const psp = {
  '3': 'ملت',
}

const customerType = {
  '0': 'نامشخص',
  '1': 'حقیقی',
}

/** برچسب enumها — کلید EnumType یا نام ستون (Column) */
export const demoEnumLabels: EnumLabelsMap = {
  OrderEventStateEnum: orderEventState,
  OrderEventState: orderEventState,
  PSPEnum: psp,
  Psp: psp,
  CustomerTypeEnum: customerType,
  customerType: customerType,
}
