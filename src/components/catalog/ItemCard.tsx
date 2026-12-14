import type { ReactNode } from 'react'
import { Shirt } from 'lucide-react'
import { ColorDot } from '@/components/common/ColorDot'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { formatMoney, sizeTone, totalUnits } from '@/lib/stock'
import { COLORS, SIZES, type Item } from '@/types'

type Props = {
  item: Item
  /** Кнопки под карточкой */
  children: ReactNode
}

export function ItemCard({ item, children }: Props) {
  return (
    <Card className="pt-0">
      <div
        className="relative grid h-28 place-items-center"
        style={{
          background: `color-mix(in oklab, ${COLORS[item.color]} 22%, var(--muted))`,
        }}
      >
        <Shirt
          className="size-14 drop-shadow"
          style={{ color: 'var(--foreground)', fill: COLORS[item.color] }}
          strokeWidth={1}
        />
        <Badge variant="secondary" className="absolute top-2 right-2">
          {item.season}
        </Badge>
      </div>
      <CardContent className="grid gap-3">
        <div>
          <p className="font-medium">{item.name}</p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ColorDot color={item.color} />
            {item.color} · {item.sku}
          </p>
        </div>
        <ul className="grid grid-cols-5 gap-1 text-center text-xs">
          {SIZES.map((size) => (
            <li key={size} className={`rounded-md py-1 ${sizeTone(item.stock[size])}`}>
              <span className="block font-semibold">{size}</span>
              {item.stock[size]}
            </li>
          ))}
        </ul>
        <div className="flex items-baseline justify-between">
          <span className="text-lg font-semibold">{formatMoney(item.price)}</span>
          <span className="text-xs text-muted-foreground">
            всего {totalUnits(item)} шт
          </span>
        </div>
        {children}
      </CardContent>
    </Card>
  )
}
