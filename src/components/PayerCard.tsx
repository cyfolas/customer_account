import { order } from '../domain/order'

export function PayerCard() {
  const { payer } = order
  const rows = [
    ['Организация', payer.name],
    ['ИНН', payer.inn],
    ['КПП', payer.kpp],
    ['Адрес', payer.address],
    ['Почта', payer.email],
  ]

  return (
    <section aria-label="Плательщик" className="rounded-xl bg-white p-5">
      <h2 className="font-semibold">Плательщик</h2>
      <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
        {rows.map(([term, value]) => (
          <div key={term} className="contents">
            <dt className="text-muted">{term}</dt>
            <dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-muted">{payer.note}</p>
    </section>
  )
}
