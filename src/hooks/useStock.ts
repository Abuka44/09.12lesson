import { useEffect, useState } from 'react'
import { createSeed, formatSku } from '@/data/seed'
import type { Item, Movement, NewItem, StockOperation } from '@/types'

const STORAGE_KEY = 'clothing-stock-v1'

type State = { items: Item[]; movements: Movement[] }

function loadState(): State {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const state = JSON.parse(saved) as State
      if (Array.isArray(state.items) && Array.isArray(state.movements)) {
        return state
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
