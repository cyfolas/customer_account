import { useState } from 'react'
import { DemoPanel } from './components/DemoPanel'
import { ItemList } from './components/ItemList'
import { PayerCard } from './components/PayerCard'
import { StatusCard } from './components/StatusCard'
import { SummaryCard } from './components/SummaryCard'
import { order } from './domain/order'
import { findScenario, itemsAtStage, type Scenario } from './domain/status'

const readScenario = () => findScenario(new URLSearchParams(location.search).get('state'))

export function App() {
  const [scenario, setScenario] = useState(readScenario)
  const items = itemsAtStage(order.items, scenario.stage)

  function selectScenario(next: Scenario) {
    const url = new URL(location.href)
    url.searchParams.set('state', next.id)
    history.replaceState(null, '', url)
    setScenario(next)
  }

  return (
    <>
      <DemoPanel current={scenario} onSelect={selectScenario} />
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pt-10">
        <header className="mb-5 sm:mb-7">
          <p className="text-muted">Кабинет покупателя</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Заявка № {order.number}</h1>
          <p className="mt-1 text-muted">{order.payer.name}</p>
        </header>
        <main className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <div className="lg:col-span-2">
            <StatusCard scenario={scenario} items={items} />
          </div>
          {/* На телефоне итог и счёт идут раньше длинного списка товаров. */}
          <aside className="grid gap-5 lg:sticky lg:top-5 lg:col-start-2 lg:row-start-2">
            <SummaryCard scenario={scenario} items={items} />
            <div className="hidden lg:block">
              <PayerCard />
            </div>
          </aside>
          <ItemList items={items} stage={scenario.stage} />
          <div className="lg:hidden">
            <PayerCard />
          </div>
        </main>
      </div>
    </>
  )
}
