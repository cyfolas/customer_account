import { STAGES, type Stage } from '../domain/status'

/** Этапы как трубопровод: заполненный участок трубы — пройденный путь. */
export function StageTrack({ stage }: { stage: Stage }) {
  const currentIndex = STAGES.findIndex(({ id }) => id === stage)
  const finished = stage === 'completed'

  return (
    <ol className="my-6 grid sm:my-8 sm:grid-cols-5">
      {STAGES.map(({ id, label }, index) => {
        const done = index < currentIndex || finished
        const current = index === currentIndex && !finished
        const reached = done || current
        return (
          <li
            key={id}
            aria-current={index === currentIndex ? 'step' : undefined}
            className="relative flex min-h-11 items-start gap-3 sm:block sm:min-h-0 sm:pr-3"
          >
            {index < STAGES.length - 1 && (
              <span
                aria-hidden
                className={`absolute top-3 left-2 h-full w-2 sm:top-2 sm:left-3 sm:h-2 sm:w-full ${
                  index < currentIndex ? 'bg-pipe' : 'bg-line'
                }`}
              />
            )}
            <span
              aria-hidden
              className={`relative grid size-6 shrink-0 place-items-center rounded-md text-white ${
                reached ? 'bg-pipe' : 'bg-line'
              } ${current ? 'ring-4 ring-pipe/25' : ''}`}
            >
              {done && (
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor">
                  <path d="m3 8.5 3.2 3.2L13 5" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              )}
              {current && <span className="size-2 rounded-full bg-white" />}
            </span>
            <span
              className={`leading-6 sm:mt-2 sm:block sm:leading-snug ${
                current ? 'font-semibold' : reached ? '' : 'text-muted'
              }`}
            >
              {label}
              {done && <span className="sr-only"> — пройден</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
