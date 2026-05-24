import { DynamicDataTable, useServerGrid } from './lib'
import { demoEnumLabels } from './demo/enumLabels'
import { demoMobileCardLayout } from './demo/mobileCardLayout'
import { demoResolveColumnFilter } from './demo/resolveColumnFilter'
import { mockGridFetch } from './demo/mockGridServer'
import './App.css'

function App() {
  const { tableProps } = useServerGrid({
    fetchData: mockGridFetch,
    enumLabels: demoEnumLabels,
    resolveColumnFilter: demoResolveColumnFilter,
    mobileLayout: demoMobileCardLayout,
    expandableRow: 'extraColumns',
  })

  return (
    <div className="app">
      <header className="app-header">
        {/* <h1>جدول داینامیک — دمو</h1> */}
      </header>

      <main className="app-main">
        <DynamicDataTable {...tableProps} direction="rtl" />
      </main>
    </div>
  )
}

export default App
