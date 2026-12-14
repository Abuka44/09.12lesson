export const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const
export type Size = (typeof SIZES)[number]

export const CATEGORIES = [
  'Верхняя одежда',
  'Свитеры и худи',
  'Футболки',
  'Брюки и джинсы',
  'Платья',
] as const
export type Category = (typeof CATEGORIES)[number]

export const SEASONS = ['Зима', 'Демисезон', 'Лето', 'Всесезон'] as const
export type Season = (typeof SEASONS)[number]

export const COLORS = {
  Чёрный: '#1f2937',
  Белый: '#f8fafc',
  Бежевый: '#d6c3a5',
  Синий: '#2563eb',
  Зелёный: '#3f6b4f',
  Бордовый: '#8a1c3c',
  Розовый: '#ec89b0',
  Серый: '#94a3b8',
} as const
export type Color = keyof typeof COLORS

export type SizeStock = Record<Size, number>

export type Item = {
  id: string
  sku: string
  name: string
  category: Category
  color: Color
  season: Season
  price: number
  cost: number
  stock: SizeStock
}

export type NewItem = Omit<Item, 'id' | 'sku'>

export type MovementType = 'in' | 'out'

export type Movement = {
  id: string
  itemName: string
  size: Size
  type: MovementType
  quantity: number
  comment: string
  date: string
}

export type StockOperation = {
  itemId: string
  size: Size
  type: MovementType
  quantity: number
  comment: string
}
