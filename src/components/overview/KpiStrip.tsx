import type { ReactNode } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { formatMoney, formatNumber, getShortages, totalUnits } from '@/lib/stock'
import type { Item } from '@/types'

function Kpi({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-semibold tabular-nums">{children}</p>
    </div>
  )
}

type Props = {
  items: Item[]
  /** Всего вещей с учётом правок из списка товаров */
  units: number
}

export function KpiStrip({ items, units }: Props) {
  const value = items.reduce((sum, i) => sum + totalUnits(i) * i.cost, 0)
  const missing = getShortages(items).filter((s) => s.quantity === 0).length

  return (
    <Card>
      <CardContent className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x">
        <Kpi label="Моделей">{items.length}</Kpi>
        <Kpi label="Вещей на складе">{formatNumber(units)}</Kpi>
        <Kpi label="Себестоимость запаса">{formatMoney(value)}</Kpi>
        <Kpi label="Пустых размеров">{missing}</Kpi>
      </CardContent>
    </Card>
  )
}
