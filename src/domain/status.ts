import type { OrderItem } from './order'

/** Обработка заявки и оплата — две независимые оси. */
export const STAGES = [
  { id: 'received', label: 'Получена' },
  { id: 'matching', label: 'Подбираем товары' },
  { id: 'offer', label: 'Предложение готово' },
  { id: 'shipping', label: 'Отгрузка' },
  { id: 'completed', label: 'Завершена' },
] as const

export type Stage = (typeof STAGES)[number]['id']
export type Payment = 'none' | 'unpaid' | 'paid'

export const PAYMENT_LABEL: Record<Payment, string> = {
  none: 'Счёт ещё не выставлен',
  unpaid: 'Не оплачен',
  paid: 'Оплачен',
}

export interface Scenario {
  id: string
  label: string
  stage: Stage
  payment: Payment
}

export const SCENARIOS: Scenario[] = [
  { id: 'received', label: 'Получена', stage: 'received', payment: 'none' },
  { id: 'matching', label: 'Идёт подбор', stage: 'matching', payment: 'unpaid' },
  { id: 'offer', label: 'Ждёт оплаты', stage: 'offer', payment: 'unpaid' },
  { id: 'paid', label: 'Оплачена, отгрузка', stage: 'shipping', payment: 'paid' },
  { id: 'completed', label: 'Завершена', stage: 'completed', payment: 'paid' },
]

/** Состояние из order.json: 9 из 10 подобрано, не оплачено. */
export const DEFAULT_SCENARIO = SCENARIOS[1]

export const findScenario = (id: string | null) =>
  SCENARIOS.find((scenario) => scenario.id === id) ?? DEFAULT_SCENARIO

/** Пока заявка только получена, подбора ещё не было ни по одной позиции. */
export function itemsAtStage(items: OrderItem[], stage: Stage): OrderItem[] {
  if (stage !== 'received') return items
  return items.map(({ id, clientName, quantity, unit }) => ({
    id,
    clientName,
    quantity,
    unit,
    status: 'pending',
  }))
}

export interface StageCopy {
  title: string
  now: string
  next: string
  action: string
  actionRequired: boolean
}

export function describeStage(stage: Stage, matched: number, total: number): StageCopy {
  switch (stage) {
    case 'received':
      return {
        title: 'Заявка получена',
        now: `Проверяем список, в нём ${total} позиций.`,
        next: 'Подберём товары у поставщиков и покажем цены и сроки отгрузки.',
        action: 'Пока ничего. Мы уже работаем с заявкой.',
        actionRequired: false,
      }
    case 'matching':
      return {
        title: `Подбираем товары: готово ${matched} из ${total}`,
        now: 'Ищем товар для оставшейся позиции. Остальные уже с ценами и сроками.',
        next: 'Закончим подбор и подтвердим, что счёт можно оплачивать.',
        action: 'Пока ничего. Счёт можно скачать, но с оплатой лучше подождать.',
        actionRequired: false,
      }
    case 'offer':
      return {
        title: 'Предложение готово, можно оплачивать',
        now: `В счёт вошли ${matched} из ${total} позиций. Цены подтверждены.`,
        next: 'Получим оплату и начнём отгрузку. Сроки указаны у каждого товара.',
        action: 'Проверьте товары, скачайте счёт и оплатите его.',
        actionRequired: true,
      }
    case 'shipping':
      return {
        title: 'Оплата получена, готовим отгрузку',
        now: `Собираем товары по счёту: ${matched} позиций.`,
        next: 'Отгрузим товары в сроки, указанные у каждой позиции.',
        action: 'Ничего. Счёт оплачен.',
        actionRequired: false,
      }
    case 'completed':
      return {
        title: 'Заявка завершена',
        now: `Все оплаченные товары отгружены: ${matched} позиций.`,
        next: 'По этой заявке больше ничего не запланировано.',
        action: 'Ничего. Счёт остаётся доступен для скачивания.',
        actionRequired: false,
      }
  }
}

/** Подпись неподобранной позиции повторяет формулировку из PDF-счёта. */
export function pendingNote(stage: Stage): string {
  if (stage === 'received') return 'Ожидает подбора'
  if (stage === 'completed') return 'Не подобрана, в счёт и итог не включена'
  return 'Ожидает подбора, в счёт и итог не включена'
}
