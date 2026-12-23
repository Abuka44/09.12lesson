import { useEffect, useState } from 'react'
import { createSeed, formatSku } from '@/data/seed'
import {
  CATEGORIES,
  COLORS,
  SEASONS,
  SIZES,
  type Item,
  type Movement,
  type NewItem,
  type StockOperation,
} from '@/types'

const STORAGE_KEY = 'clothing-stock-v1'

type State = { items: Item[]; movements: Movement[] }

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)
const isNumber = (v: unknown): v is number =>
  typeof v === 'number' && Number.isFinite(v)
const oneOf = (list: readonly string[], v: unknown) =>
  typeof v === 'string' && list.includes(v)
const isSizeStock = (v: unknown) =>
  isObject(v) && SIZES.every((size) => isNumber(v[size]))

// Запись из localStorage могла быть испорчена: проверяем форму каждой модели
function isItem(v: unknown): v is Item {
  return (
    isObject(v) &&
    typeof v.id === 'string' &&
    typeof v.sku === 'string' &&
    typeof v.name === 'string' &&
    oneOf(CATEGORIES, v.category) &&
    oneOf(Object.keys(COLORS), v.color) &&
    oneOf(SEASONS, v.season) &&
    isNumber(v.price) &&
    isNumber(v.cost) &&
    isSizeStock(v.stock)
  )
}

function isMovement(v: unknown): v is Movement {
  return (
    isObject(v) &&
    typeof v.id === 'string' &&
    typeof v.itemName === 'string' &&
    oneOf(SIZES, v.size) &&
    (v.type === 'in' || v.type === 'out') &&
    isNumber(v.quantity) &&
    typeof v.comment === 'string' &&
    typeof v.date === 'string' &&
    !Number.isNaN(Date.parse(v.date))
  )
}

function loadState(): State {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const state: unknown = JSON.parse(saved)
      if (
        isObject(state) &&
        Array.isArray(state.items) &&
        Array.isArray(state.movements) &&
        state.items.every(isItem) &&
        state.movements.every(isMovement)
      ) {
        return { items: state.items, movements: state.movements }
      }
    }
  } catch {
    // повреждённые или недоступные данные — берём демо-набор
  }
  return createSeed()
}

export function useStock() {
  const [state, setState] = useState<State>(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // приватный режим — работаем без сохранения
    }
  }, [state])

  function applyOperation(op: StockOperation) {
    setState((prev) => {
      const item = prev.items.find((i) => i.id === op.itemId)
      if (!item) return prev

      const current = item.stock[op.size]
      // нельзя отгрузить больше, чем лежит на складе
      const quantity =
        op.type === 'out' ? Math.min(op.quantity, current) : op.quantity
      if (quantity <= 0) return prev

      const next = current + (op.type === 'in' ? quantity : -quantity)
      const movement: Movement = {
        id: crypto.randomUUID(),
        itemName: item.name,
        size: op.size,
        type: op.type,
        quantity,
        comment: op.comment || (op.type === 'in' ? 'Приход' : 'Отгрузка'),
        date: new Date().toISOString(),
      }

      return {
        items: prev.items.map((i) =>
          i.id === item.id ? { ...i, stock: { ...i.stock, [op.size]: next } } : i,
        ),
        movements: [movement, ...prev.movements],
      }
    })
  }

  function addItem(data: NewItem) {
    setState((prev) => {
      const last = prev.items.reduce(
        (max, i) => Math.max(max, Number(i.sku.slice(3))),
        0,
      )
      const item = { ...data, id: crypto.randomUUID(), sku: formatSku(last + 1) }
      return { ...prev, items: [item, ...prev.items] }
    })
  }

  function removeItem(id: string) {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.id !== id),
    }))
  }

  return {
    ...state,
    applyOperation,
    addItem,
    removeItem,
    reset: () => setState(createSeed()),
  }
}
