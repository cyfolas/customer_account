import { isMatched, type OrderItem } from '../domain/order'
import { describeStage, type Scenario } from '../domain/status'
import { StageTrack } from './StageTrack'

interface Props {
  scenario: Scenario
  items: OrderItem[]
}

export function StatusCard({ scenario, items }: Props) {
  const copy = describeStage(scenario.stage, items.filter(isMatched).length, items.length)

  return (
    <section aria-label="Статус обработки" className="rounded-xl bg-white p-5 sm:p-7">
      <h2 aria-live="polite" className="text-xl font-semibold text-balance sm:text-2xl">
        {copy.title}
      </h2>
      <StageTrack stage={scenario.stage} />
      <dl className="grid gap-4 md:grid-cols-3 md:gap-6">
        <Fact term="Что происходит" text={copy.now} />
        <Fact term="Что дальше" text={copy.next} />
        <Fact term="Что нужно от вас" text={copy.action} highlight={copy.actionRequired} />
      </dl>
    </section>
  )
}

function Fact({ term, text, highlight }: { term: string; text: string; highlight?: boolean }) {
  return (
    <div className={highlight ? 'rounded-lg bg-pipe-soft p-3 md:-m-3' : ''}>
      <dt className={`text-sm ${highlight ? 'font-semibold text-pipe-dark' : 'text-muted'}`}>
        {term}
      </dt>
      <dd className="mt-0.5 text-pretty">{text}</dd>
    </div>
  )
}
