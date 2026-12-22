import { isMatched, order, sumKopecks, type OrderItem } from '../domain/order'
import { PAYMENT_LABEL, pendingNote, type Payment, type Scenario } from '../domain/status'
import { formatMoney } from '../lib/format'

interface Props {
  scenario: Scenario
  items: OrderItem[]
}

const PAYMENT_STYLE: Record<Payment, string> = {
  none: 'bg-canvas text-muted',
  unpaid: 'bg-pipe-soft text-pipe-dark',
  paid: 'bg-done-soft text-done',
}

export function SummaryCard({ scenario, items }: Props) {
  const { stage, payment } = scenario
  const matchedCount = items.filter(isMatched).length
  const pending = items.filter((item) => !isMatched(item))
  const preliminary = stage === 'matching'

  return (
    <section aria-label="Итог и счёт" className="rounded-xl bg-white p-5">
      <h2 className="text-muted">{preliminary ? 'Предварительный итог' : 'Итого'}</h2>
      {matchedCount === 0 ? (
        <p className="mt-1 text-lg font-semibold">Рассчитаем после подбора</p>
      ) : (
        <>
          <p className="text-3xl font-bold tracking-tight tabular-nums">
            {formatMoney(sumKopecks(items))}
          </p>
          <p className="mt-1 text-sm text-muted">
            За {matchedCount} из {items.length} позиций
          </p>
          {pending.map((item) => (
            <p key={item.id} className="mt-3 text-sm text-pretty">
              Позиция {item.id}: {item.clientName}, {item.quantity} {item.unit}{' '}
              <span className="text-pipe-dark">{pendingNote(stage)}.</span>
            </p>
          ))}
        </>
      )}
      {preliminary && (
        <p className="mt-3 text-sm text-pretty">
          Когда подберём товар, назовём цену, и итог может измениться.
        </p>
      )}

      <div className="mt-5 border-t border-line pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">Оплата</h3>
          <span className={`rounded-md px-2 py-1 text-sm font-medium ${PAYMENT_STYLE[payment]}`}>
            {PAYMENT_LABEL[payment]}
          </span>
        </div>
        {payment === 'none' ? (
          <p className="mt-2 text-sm text-muted">Счёт появится здесь, когда подберём товары.</p>
        ) : (
          <InvoiceDownload primary={stage === 'offer'} />
        )}
      </div>
    </section>
  )
}

function InvoiceDownload({ primary }: { primary: boolean }) {
  const { invoice } = order
  // В данных путь от корня сайта; подставляем базовый путь сборки.
  const href = invoice.url.replace(/^\//, import.meta.env.BASE_URL)

  return (
    <>
      <p className="mt-2 text-sm text-muted">Счёт № {invoice.number}</p>
      <a
        href={href}
        download={invoice.filename}
        className={`mt-3 flex min-h-12 items-center justify-center rounded-lg px-4 font-semibold ${
          primary
            ? 'bg-pipe-dark text-white hover:bg-ink'
            : 'border-2 border-ink hover:bg-ink hover:text-white'
        }`}
      >
        Скачать счёт (PDF)
      </a>
      <p className="mt-2 text-xs text-muted">{invoice.note}</p>
    </>
  )
}
