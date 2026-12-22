import rawOrder from '../data/order.json'

interface ItemBase {
  id: number
  clientName: string
  quantity: number
  unit: string
}

export interface MatchedItem extends ItemBase {
  status: 'matched'
  supplierName: string
  supplierSku: string
  unitPriceKopecks: number
  lineTotalKopecks: number
  /** Срок может быть неизвестен и у подобранного товара. */
  shippingEta: string | null
}

/** У неподобранной позиции цены нет в самом типе: показать её как «0 ₽» нельзя. */
export interface PendingItem extends ItemBase {
  status: 'pending'
}

export type OrderItem = MatchedItem | PendingItem

type RawItem = (typeof rawOrder.items)[number]

function parseItem(raw: RawItem): OrderItem {
  const { id, clientName, quantity, unit } = raw
  const base = { id, clientName, quantity, unit }

  if (raw.status === 'pending') return { ...base, status: 'pending' }

  const { supplierName, supplierSku, unitPriceKopecks, lineTotalKopecks, shippingEta } = raw
  if (
    raw.status !== 'matched' ||
    supplierName === null ||
    supplierSku === null ||
    unitPriceKopecks === null ||
    lineTotalKopecks === null
  ) {
    throw new Error(`Позиция ${id}: неизвестный статус или неполные данные`)
  }
  return {
    ...base,
    status: 'matched',
    supplierName,
    supplierSku,
    unitPriceKopecks,
    lineTotalKopecks,
    shippingEta,
  }
}

export const order = {
  number: rawOrder.number,
  payer: rawOrder.payer,
  invoice: rawOrder.invoice,
  items: rawOrder.items.map(parseItem),
}

export const isMatched = (item: OrderItem): item is MatchedItem => item.status === 'matched'

export const sumKopecks = (items: OrderItem[]) =>
  items.filter(isMatched).reduce((sum, item) => sum + item.lineTotalKopecks, 0)
