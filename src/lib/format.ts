const whole = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})
const withKopecks = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' })

/** Деньги хранятся в целых копейках; дробная часть видна, только если она есть. */
export const formatMoney = (kopecks: number) =>
  (kopecks % 100 === 0 ? whole : withKopecks).format(kopecks / 100)

/** «2-3 рабочих дня» → «2–3 рабочих дня» */
export const formatEta = (eta: string) => eta.replace(/(\d)-(\d)/g, '$1–$2')
