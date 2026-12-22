import type { ReactNode } from 'react'
import { isMatched, type OrderItem } from '../domain/order'
import { pendingNote, type Stage } from '../domain/status'
import { formatEta, formatMoney } from '../lib/format'

interface Props {
  items: OrderItem[]
  stage: Stage
}

const COLUMNS = 'md:grid-cols-[1.5rem_minmax(0,1fr)_4.5rem_6rem_6.5rem] md:gap-x-4'

export function ItemList({ items, stage }: Props) {
  return (
    <section aria-label="Товары" className="rounded-xl bg-white">
      <h2 className="px-5 pt-5 text-xl font-semibold sm:px-7">Товары</h2>
      <div
        aria-hidden
        className={`hidden px-7 pt-4 pb-2 text-sm text-muted md:grid ${COLUMNS}`}
      >
        <span>№</span>
        <span>Ваша позиция и наш подбор</span>
        <span className="text-right">Кол-во</span>
        <span className="text-right">Цена</span>
        <span className="text-right">Сумма</span>
      </div>
      <ol className="mt-3 md:mt-0">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} stage={stage} />
        ))}
      </ol>
    </section>
  )
}

function ItemRow({ item, stage }: { item: OrderItem; stage: Stage }) {
  const matched = isMatched(item)

  return (
    <li
      className={`grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2 border-t border-line px-5 py-4 last:rounded-b-xl sm:px-7 ${COLUMNS} ${
        !matched && stage !== 'received' ? 'bg-pipe-soft' : ''
      }`}
    >
      <span className="text-muted tabular-nums">{item.id}</span>
      <div className="min-w-0">
        <p className="text-sm text-muted">В заявке: {item.clientName}</p>
        {matched ? (
          <>
            <p className="mt-0.5 font-medium text-pretty">
              <span className="sr-only">Подобрали: </span>
              {item.supplierName}
            </p>
            <p className="mt-1 text-sm text-muted">
              Арт. {item.supplierSku}
              <br />
              Отгрузка: {item.shippingEta ? formatEta(item.shippingEta) : 'срок уточняем'}
            </p>
          </>
        ) : (
          <p className="mt-0.5 font-medium text-pipe-dark">{pendingNote(stage)}</p>
        )}
      </div>
      <dl className="col-start-2 mt-3 grid grid-cols-3 gap-2 md:contents">
        <Cell label="Кол-во">
          {item.quantity} {item.unit}
        </Cell>
        <Cell label="Цена">{matched ? formatMoney(item.unitPriceKopecks) : <NoPrice />}</Cell>
        <Cell label="Сумма" strong={matched}>
          {matched ? formatMoney(item.lineTotalKopecks) : <NoPrice />}
        </Cell>
      </dl>
    </li>
  )
}

function Cell({ label, strong, children }: { label: string; strong?: boolean; children: ReactNode }) {
  return (
    <div className="md:text-right">
      <dt className="text-xs text-muted md:sr-only">{label}</dt>
      <dd className={`whitespace-nowrap tabular-nums ${strong ? 'font-semibold' : ''}`}>
        {children}
      </dd>
    </div>
  )
}

const NoPrice = () => (
  <span className="text-muted">
    <span aria-hidden>—</span>
    <span className="sr-only">пока нет</span>
  </span>
)
