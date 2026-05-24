# react-dynamic-data-table

جدول React با **ستون‌های داینامیک از سرور**، فیلتر سمت سرور، صفحه‌بندی سمت سرور، و نمای **کارت + bottom sheet** برای موبایل.

---

## نصب

```bash
npm install react-dynamic-data-table
# یا لینک محلی بعد از build:
# npm run build && npm link
```

**Peer dependencies:** `react` و `react-dom` نسخه ۱۸+

```tsx
import { DynamicDataTable, useServerGrid } from 'react-dynamic-data-table'
import 'react-dynamic-data-table/style.css'
```

---

## شروع سریع

```tsx
import {
  DynamicDataTable,
  useServerGrid,
  type GridFetchFn,
} from 'react-dynamic-data-table'
import 'react-dynamic-data-table/style.css'

const fetchGrid: GridFetchFn = async (params) => {
  const res = await fetch('/api/grid', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  })
  return res.json()
}

function OrdersPage() {
  const { tableProps } = useServerGrid({ fetchData: fetchGrid })

  return <DynamicDataTable {...tableProps} direction="rtl" />
}
```

---

## قرارداد API سرور

### درخواست (`GridQueryParams`)

| فیلد | نوع | توضیح |
|------|-----|--------|
| `filters` | `Record<string, string>` | کلید = نام ستون (`Column`)، مقدار = متن فیلتر |
| `page` | `number` | شماره صفحه **صفر‌مبنا** |
| `pageSize` | `number` | تعداد ردیف در هر صفحه |
| `sortColumn` | `string?` | نام ستون مرتب‌سازی |
| `sortDescending` | `boolean?` | نزولی / صعودی |

نمونه:

```json
{
  "filters": { "License": "1157", "OrderEventState": "7" },
  "sortColumn": "orderCreatedDate",
  "sortDescending": true,
  "page": 0,
  "pageSize": 10
}
```

### پاسخ (`GridResponse`)

| فیلد | توضیح |
|------|--------|
| `data` | آرایه ردیف‌ها (آبجکت با کلیدهای camelCase مثل `license`, `orderUniqueId`) |
| `columns` | تعریف ستون‌های اصلی جدول + ترتیب نمایش |
| `extraColumns` | ستون‌های اضافی (مثلاً آدرس — در دسکتاپ یا bottom sheet موبایل) |
| `pageNumber` | شماره صفحه فعلی **یک‌مبنا** |
| `pageSize` | اندازه صفحه |
| `totalCount` | تعداد کل رکوردها |

نمونه ستون:

```json
{
  "Column": "OrderEventState",
  "Title": "وضعیت سفارش",
  "Visible": true,
  "Type": "enum",
  "EnumType": "OrderEventStateEnum"
}
```

**انواع `Type`:** `string` | `int` | `boolean` | `price` | `enum` | `date` | `datetime`

- فقط ستون‌هایی با `Visible: true` نمایش داده می‌شوند.
- ترتیب آرایه `columns` + `extraColumns` = ترتیب نمایش در جدول.

---

## قابلیت‌ها و نحوه استفاده

### ۱. ستون‌های داینامیک

ستون‌ها، عنوان، نوع، و visible بودن از سرور می‌آید. کتابخانه خودش ستون اضافه نمی‌کند.

- **دسکتاپ:** `columns` + `extraColumns` (هر دو با `Visible: true`)
- **مپ داده:** کلید ستون سرور (`License`) به فیلد داده (`license`) با `getRowValue` — بدون حساسیت به حروف بزرگ/کوچک

```tsx
import { getRowValue, getVisibleColumns } from 'react-dynamic-data-table'

const visible = getVisibleColumns(response.columns, response.extraColumns)
const value = getRowValue(row, 'License')
```

---

### ۲. فیلتر سمت سرور

با تغییر فیلتر، `useServerGrid` بعد از **۴۰۰ms debounce** دوباره `fetchData` را صدا می‌زند.

| چه چیزی | Prop / Hook |
|---------|-------------|
| state فیلتر + fetch | `useServerGrid` |
| نمایش inputها | `filterValues`, `onFilterChange` از `tableProps` |
| پاک کردن همه فیلترها | `clearFilters()` یا `onClearFilters` در موبایل |

**مهم:** نوع فیلتر (متن / dropdown) در **پروژه شما** تعریف می‌شود، نه بر اساس `enum` بودن ستون.

```tsx
import {
  useServerGrid,
  selectFilterFromEnumLabels,
  type ResolveColumnFilterFn,
} from 'react-dynamic-data-table'

const resolveColumnFilter: ResolveColumnFilterFn = (column, context) => {
  if (column.Column === 'OrderEventState') {
    const select = selectFilterFromEnumLabels(column, context)
    if (select) return select // { type: 'select', options: [...] }
  }
  return { type: 'text', placeholder: column.Title }
}

const { tableProps } = useServerGrid({
  fetchData: fetchGrid,
  enumLabels: yourEnumLabels,
  resolveColumnFilter,
})
```

**فیلتر کاملاً سفارشی (React component):**

```tsx
renderColumnFilter={({ column, value, onChange }) => {
  if (column.Column === 'Amount') {
    return <MyRangePicker value={value} onChange={onChange} />
  }
  return null // null = استفاده از resolveColumnFilter
}}
```

**Helperها:**

| تابع | کار |
|------|-----|
| `defaultResolveColumnFilter` | همه ستون‌ها input متنی |
| `selectFilterFromEnumLabels(column, context)` | ساخت config برای `<select>` از `enumLabels` |
| `getEnumFilterOptions(column, enumLabels)` | لیست `{ value, label }` برای dropdown |
| `dateFilterForColumn(column)` | config تقویم شمسی برای `Type: date` \| `datetime` |

**فیلتر تاریخ (تقویم شمسی):**

ستون‌های `date` و `datetime` به‌صورت پیش‌فرض **PersianDatePicker** می‌گیرند (استایل قرمز مثل پروژه اصلی). مقدار فیلتر: `1403/08/15`.

```tsx
import { dateFilterForColumn, defaultResolveColumnFilter } from 'react-dynamic-data-table'

// در resolveColumnFilter خودتان:
const date = dateFilterForColumn(column)
if (date) return date
```

`defaultResolveColumnFilter` همین کار را خودکار انجام می‌دهد. کامپوننت جدا هم export می‌شود:

```tsx
import { PersianDatePicker } from 'react-dynamic-data-table'
```

---

### ۳. برچسب enum (نمایش سلول)

برای ستون‌های `Type: "enum"` مقدار خام (مثلاً `7`) با برچسب فارسی نمایش داده می‌شود.

```tsx
const enumLabels = {
  OrderEventStateEnum: {
    '2': 'در انتظار پرداخت',
    '7': 'پرداخت شده',
  },
  PSPEnum: { '3': 'ملت' },
  // می‌توانید با نام ستون هم کلید بزنید:
  Psp: { '3': 'ملت' },
}

useServerGrid({ fetchData, enumLabels })
```

کلید `EnumType` از ستون یا نام `Column` — هر دو پشتیبانی می‌شود.

---

### ۴. صفحه‌بندی سمت سرور

Pagination خودکار از `pageNumber`, `pageSize`, `totalCount` در response.

| عمل | روش |
|-----|-----|
| تغییر صفحه | UI جدول → `onQueryChange` → `page` صفر‌مبنا |
| تغییر اندازه صفحه | `setPageSize(20)` از hook |
| کنترل دستی | `setPage(2)`, `setQuery({ ... })` |

```tsx
const { tableProps, setPage, setPageSize, clearFilters, refetch } =
  useServerGrid({ fetchData })
```

---

### ۵. نمای دسکتاپ (جدول)

| Prop | پیش‌فرض | توضیح |
|------|---------|--------|
| `direction` | — | `'rtl'` \| `'ltr'` |
| `minColumnWidth` | `8rem` | حداقل عرض ستون |
| `maxColumnWidth` | `22rem` | حداکثر عرض قبل از `...` |
| `className` | — | کلاس روی root |
| `emptyMessage` | `داده‌ای یافت نشد` | متن خالی |

جدول عرض داینامیک دارد و در viewport باریک **اسکرول افقی** فعال می‌شود.

---

### ۶. ردیف بازشونده (دسکتاپ)

ستون اول هر سطر دکمه **اطلاعات بیشتر** دارد. با کلیک، جزئیات زیر همان سطر باز می‌شود. فیلدهای پنل از **جدول اصلی حذف** می‌شوند.

**پیشنهادی — از `extraColumns` سرور:**

```tsx
useServerGrid({
  fetchData,
  enumLabels,
  expandableRow: 'extraColumns',
})
```

فقط ستون‌های `extraColumns` با `Visible: true` در پنل و bottom sheet موبایل (با `expandableRow`) نمایش داده می‌شوند. عنوان، نوع و `EnumType` همان تعریف سرور است؛ **مقدار** از `response.data` هر ردیف خوانده می‌شود.

**لیست دستی (override در اپ):**

```tsx
import type { ExpandableRowConfig } from 'react-dynamic-data-table'

const expandableRow: ExpandableRowConfig = {
  fields: [
    { column: 'phoneNumber', title: 'شماره تماس' },
    { column: 'email', title: 'ایمیل' },
  ],
}

useServerGrid({ fetchData, enumLabels, expandableRow })
```

| مقدار | توضیح |
|------|--------|
| `'extraColumns'` | فیلدهای visible از `response.extraColumns` |
| `{ fields: [...] }` | لیست ثابت در پروژه؛ `type` / `enumType` اختیاری |
| `false` | غیرفعال |

نمونه لیست دستی: `src/demo/expandableRowFields.ts`

**آیکون و پنل اضافی (فقط در پروژه مصرف‌کننده — دسکتاپ):**

```tsx
const [openKey, setOpenKey] = useState<string | null>(null)

useServerGrid({
  fetchData,
  expandableRow: 'extraColumns',
  renderRowActions: ({ rowKey, isMoreExpanded, onToggleMore }) => (
    <button
      type="button"
      className={`ddt-row-action ddt-row-action--more${openKey === rowKey ? ' ddt-row-action--active' : ''}`}
      title="سرویس من"
      onClick={() => {
        if (isMoreExpanded) onToggleMore()
        setOpenKey((k) => (k === rowKey ? null : rowKey))
      }}
    >
      <MyIcon className="ddt-row-action__icon" />
    </button>
  ),
  renderRowExpandContent: ({ row, rowKey }) =>
    openKey === rowKey ? <MyCustomPanel row={row} /> : null,
})
```

نمونه کامل: `src/demo/consumerRowActions.tsx`

---

### ۷. نمای موبایل (کارت + bottom sheet)

زیر `768px` (قابل تغییر) به‌جای جدول، هر رکورد یک **کارت** است. با کلیک، **bottom sheet** جزئیات بیشتر باز می‌شود.

```tsx
import type { MobileCardLayoutConfig } from 'react-dynamic-data-table'

const mobileLayout: MobileCardLayoutConfig = {
  header: {
    idColumn: 'License',
    titleColumns: ['firstName', 'lastName'],
    dateColumn: 'orderCreatedDate',
    metaColumn: 'OrderUniqueId',
    statusColumn: 'OrderEventState',
  },
  cardFields: ['nationalCode', 'Amount', 'Psp', 'phoneNumber'],
  sheetFields: 'extraColumns',
  sheetExtraFields: ['Description', 'email', 'province'],
  fieldLabels: {
    firstName: 'نام',
    lastName: 'نام خانوادگی',
  },
}

useServerGrid({
  fetchData,
  enumLabels,
  mobileLayout,
})
```

| فیلد `mobileLayout` | توضیح |
|---------------------|--------|
| `header.idColumn` | شناسه اصلی روی کارت |
| `header.titleColumns` | نام مشتری (چسبانده می‌شود) |
| `header.dateColumn` | تاریخ در گوشه کارت |
| `header.metaColumn` | متادیتا (مثلاً شماره سفارش) |
| `header.statusColumn` | ستون وضعیت → badge رنگی |
| `cardFields` | فیلدهای key-value روی بدنه کارت |
| `sheetFields` | فقط وقتی `expandableRow` ندارید — `'extraColumns'` یا آرایه نام ستون |
| `sheetExtraFields` | فیلدهای اضافه در sheet (بدون `expandableRow`) |

**توصیه:** همان `expandableRow` دسکتاپ را پاس دهید — bottom sheet موبایل **همان فیلدهای «اطلاعات بیشتر»** را نشان می‌دهد (یک منبع داده).
| `fieldLabels` | عنوان فارسی برای فیلدهای بدون تعریف در سرور |

| Prop | توضیح |
|------|--------|
| `mobileLayout: false` | غیرفعال کردن موبایل |
| `mobileBreakpoint` | مثلاً `"640px"` |
| `renderStatusBadge` | سفارشی‌سازی آیکن/رنگ وضعیت |

فیلتر موبایل: دکمه **«فیلترها»** → پنل عمودی (همان `resolveColumnFilter`).

---

### ۷. رنگ سطر / سلول از فرانت (`rowAppearance`)

قانون سبز/قرمز (یا هر tone دیگر) را **در پروژهٔ مصرف‌کننده** تعریف می‌کنید؛ سرور فقط مقدار فیلد را می‌فرستد.

| `applyTo` | اثر |
|---------|-----|
| `row` (پیش‌فرض) | پس‌زمینهٔ کل سطر دسکتاپ + کارت موبایل |
| `cell` | فقط سلول همان ستون در دسکتاپ |
| `badge` | pill وضعیت روی ستون + badge موبایل (با `statusColumn`) |

**بولین — true سبز، false قرمز:**

```tsx
import {
  useServerGrid,
  booleanRowAppearance,
  type RowAppearanceConfig,
} from 'react-dynamic-data-table'

const rowAppearance = booleanRowAppearance('IsPayed')

// یا مپ دلخواه:
const rowAppearanceCustom: RowAppearanceConfig = {
  column: 'OrderEventState',
  applyTo: 'badge',
  valueMap: {
    '7': 'success',
    '4': 'danger',
    '2': 'warning',
  },
}

const { tableProps } = useServerGrid({
  fetchData,
  rowAppearance,
  mobileLayout: {
    header: { idColumn: 'License', statusColumn: 'IsPayed' },
    cardFields: ['Amount'],
  },
})
```

**تابع آزاد** (هر نوع داده / منطق):

```tsx
rowAppearance: ({ row }) => {
  const paid = row.isPayed ?? row.IsPayed
  if (paid === true) return 'success'
  if (paid === false) return 'danger'
  return null
}
```

**Helperها:** `booleanRowAppearance`, `resolveRowAppearance`, `createStatusBadgeFromRowAppearance`, `normalizeRowAppearanceKey`

---

## `useServerGrid` — مرجع Hook

```tsx
const {
  response,      // آخرین GridResponse
  loading,
  error,
  query,         // query فعال (با filters debounce‌شده)
  setQuery,
  setPage,       // page صفر‌مبنا
  setPageSize,
  setFilter,     // setFilter('License', '1157')
  clearFilters,
  refetch,
  tableProps,    // spread روی <DynamicDataTable />
} = useServerGrid({
  fetchData,
  initialQuery: { page: 0, pageSize: 10 },
  enumLabels,
  resolveColumnFilter,
  renderColumnFilter,
  mobileLayout,
  renderStatusBadge,
  rowAppearance,
  expandableRow,
})
```

---

## `DynamicDataTable` — Props اصلی

همه props زیر یا مستقیم پاس داده می‌شوند یا از `tableProps` می‌آیند:

| Prop | الزامی | توضیح |
|------|--------|--------|
| `response` | ✓ | پاسخ سرور |
| `query` | ✓ | وضعیت query فعلی |
| `onQueryChange` | ✓ | به‌روزرسانی query (صفحه، فیلتر، …) |
| `loading` | | حالت بارگذاری |
| `error` | | پیام خطا |
| `filterValues` | | مقادیر لحظه‌ای input فیلتر |
| `onFilterChange` | | تغییر یک فیلتر |
| `onClearFilters` | | پاک کردن فیلترها (موبایل) |
| `enumLabels` | | برچسب enum |
| `resolveColumnFilter` | | نوع UI فیلتر هر ستون |
| `renderColumnFilter` | | فیلتر React سفارشی |
| `expandableRow` | | ردیف بازشونده دسکتاپ |
| `mobileLayout` | | config کارت موبایل |
| `mobileBreakpoint` | | پیش‌فرض `768px` |
| `renderStatusBadge` | | badge وضعیت روی کارت |
| `rowAppearance` | | رنگ سطر/سلول/badge از فرانت |
| `direction` | | `rtl` / `ltr` |

---

## Exportهای کمکی

```tsx
import {
  formatCellValue,
  getRowValue,
  getVisibleColumns,
  toDataKey,
  booleanRowAppearance,
  resolveRowAppearance,
  createStatusBadgeFromRowAppearance,
  getEnumFilterOptions,
  resolveMobileLayout,
  getExpandableColumnKeys,
  resolveExpandableFields,
  defaultResolveColumnFilter,
  selectFilterFromEnumLabels,
} from 'react-dynamic-data-table'
```

---

## ساختار پیشنهادی در پروژه مصرف‌کننده

```
src/
  api/
    gridFetch.ts          # GridFetchFn → API شما
  config/
    enumLabels.ts         # EnumLabelsMap
    resolveColumnFilter.ts  # ResolveColumnFilterFn
    expandableRowFields.ts  # ExpandableRowConfig
    mobileCardLayout.ts   # MobileCardLayoutConfig
  pages/
    OrdersPage.tsx        # useServerGrid + DynamicDataTable
```

در این repo، نمونه‌ها در `src/demo/` و داده نمونه در `src/data/grid-response.json` هستند.

---

## توسعه این پکیج

```bash
npm install
npm run dev          # دمو محلی
npm run build        # خروجی dist/ برای publish
npm run build:demo   # build اپ دمو
npm run lint
```

خروجی publish: `dist/index.js`, `dist/index.d.ts`, `dist/style.css`

---

## نکات

1. **فیلتر enum:** مقدار ارسالی به سرور همان **کد عددی** است (مثلاً `"7"`)، نه برچسب فارسی.
2. **صفحه:** در query → `page: 0`؛ در response → `pageNumber: 1`.
3. **فیلتر هنگام تایپ قطع نشود:** کتابخانه هنگام fetch فیلترها را disable نمی‌کند.
4. **سفارشی‌سازی UI:** منطق کسب‌وکار (چه ستونی dropdown باشد، چه فیلدی روی کارت) را در پروژه خودتان نگه دارید؛ کتابخانه فقط رندر و state سرور را مدیریت می‌کند.
