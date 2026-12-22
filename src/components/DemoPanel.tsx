import { SCENARIOS, type Scenario } from '../domain/status'

interface Props {
  current: Scenario
  onSelect: (scenario: Scenario) => void
}

/** Инструмент для проверяющего, а не часть кабинета: поэтому вынесен в отдельную полосу. */
export function DemoPanel({ current, onSelect }: Props) {
  return (
    <section aria-label="Демо-режим" className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:gap-5">
        <p className="shrink-0 text-sm text-white/75">Демо: состояние заявки</p>
        <div className="flex flex-wrap gap-1.5">
          {SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              aria-pressed={scenario.id === current.id}
              onClick={() => onSelect(scenario)}
              className="min-h-10 cursor-pointer rounded-md border border-white/25 px-3 text-sm hover:bg-white/10 aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-ink"
            >
              {scenario.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
