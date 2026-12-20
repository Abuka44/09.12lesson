import { SIZES, type Item, type Season, type Size } from '@/types'

/** Меньше этого количества одного размера — пора заказывать */
export const MIN_PER_SIZE = 3
/** Минимум на модель целиком: по MIN_PER_SIZE каждого размера */
export const MIN_PER_MODEL = MIN_PER_SIZE * SIZES.length
/** Модель «заканчивается», если её осталось меньше этого количества */
export const ENDING_STOCK = 3

const numberFormat = new Intl.NumberFormat('ru-RU')
export const formatNumber = (value: number) => numberFormat.format(value)
export const formatMoney = (value: number) => `${numberFormat.format(value)} ₸`

export const totalUnits = (item: Item) =>
  SIZES.reduce((sum, size) => sum + item.stock[size], 0)

export function sizeTone(quantity: number) {
  if (quantity === 0) return 'bg-red-500/15 text-red-700 dark:text-red-300'
  if (quantity < MIN_PER_SIZE)
    return 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
  return 'bg-muted text-foreground'
}

export function currentSeason(date = new Date()): Season {
  const month = date.getMonth() + 1
  if (month === 12 || month <= 2) return 'Зима'
  if (month >= 6 && month <= 8) return 'Лето'
  return 'Демисезон'
}

export const isOffSeason = (item: Item) =>
  item.season !== 'Всесезон' && item.season !== currentSeason()

/** Все размеры, которых мало или нет; сначала самые пустые */
export function getShortages(items: Item[]) {
  return items
    .flatMap((item) =>
      SIZES.filter((size) => item.stock[size] < MIN_PER_SIZE).map(
        (size: Size) => ({ item, size, quantity: item.stock[size] }),
      ),
    )
    .sort((a, b) => a.quantity - b.quantity)
}
