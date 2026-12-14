import { SIZES, type Category, type Color, type Item, type Movement, type Season } from '@/types'

// [название, категория, цвет, сезон, цена, закуп, остатки XS..XL]
type Row = [string, Category, Color, Season, number, number, number[]]

const ROWS: Row[] = [
  ['Пуховик оверсайз', 'Верхняя одежда', 'Чёрный', 'Зима', 48900, 29500, [2, 6, 9, 7, 3]],
  ['Шерстяное пальто', 'Верхняя одежда', 'Бежевый', 'Демисезон', 56900, 34000, [0, 4, 5, 3, 1]],
  ['Джинсовая куртка', 'Верхняя одежда', 'Синий', 'Демисезон', 24900, 14200, [3, 8, 10, 6, 4]],
  ['Свитер крупной вязки', 'Свитеры и худи', 'Бордовый', 'Зима', 18900, 10400, [4, 7, 2, 0, 5]],
  ['Худи базовое', 'Свитеры и худи', 'Серый', 'Всесезон', 14900, 7600, [8, 15, 21, 17, 9]],
  ['Водолазка в рубчик', 'Свитеры и худи', 'Белый', 'Зима', 9900, 4800, [5, 11, 12, 8, 2]],
  ['Футболка хлопковая', 'Футболки', 'Белый', 'Всесезон', 5900, 2600, [12, 24, 30, 22, 14]],
  ['Футболка с принтом', 'Футболки', 'Розовый', 'Лето', 6900, 3100, [6, 9, 11, 4, 0]],
  ['Поло классическое', 'Футболки', 'Зелёный', 'Лето', 8900, 4200, [0, 2, 7, 9, 6]],
  ['Джинсы прямые', 'Брюки и джинсы', 'Синий', 'Всесезон', 19900, 10900, [7, 14, 18, 12, 5]],
  ['Брюки карго', 'Брюки и джинсы', 'Зелёный', 'Демисезон', 17900, 9300, [3, 5, 1, 6, 4]],
  ['Платье миди', 'Платья', 'Бордовый', 'Всесезон', 22900, 12100, [4, 8, 6, 2, 0]],
  ['Платье льняное', 'Платья', 'Бежевый', 'Лето', 19900, 9800, [9, 13, 10, 7, 5]],
]

export const formatSku = (number: number) =>
  `CL-${String(number).padStart(3, '0')}`

export function createSeed(): { items: Item[]; movements: Movement[] } {
  const items = ROWS.map(
    ([name, category, color, season, price, cost, quantities], index): Item => ({
      id: formatSku(index + 1),
      sku: formatSku(index + 1),
      name,
      category,
      color,
      season,
      price,
      cost,
      stock: Object.fromEntries(
        SIZES.map((size, i) => [size, quantities[i]]),
      ) as Item['stock'],
    }),
  )

  const movements = Array.from({ length: 16 }, (_, i): Movement => {
    const type = i % 3 === 0 ? 'in' : 'out'
    return {
      id: `seed-${i}`,
      itemName: items[(i * 5) % items.length].name,
      size: SIZES[(i * 3) % SIZES.length],
      type,
      quantity: type === 'in' ? 5 + (i % 4) * 3 : 1 + (i % 3),
      comment: type === 'in' ? 'Поставка коллекции' : 'Продажа',
      date: new Date(Date.now() - (i * 7 + 1) * 3_600_000).toISOString(),
    }
  })

  return { items, movements }
}
