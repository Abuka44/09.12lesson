import { ColorDot } from '@/components/common/ColorDot'
import { Panel } from '@/components/common/Panel'
import { Badge } from '@/components/ui/badge'
import { currentSeason, formatMoney, isOffSeason, totalUnits } from '@/lib/stock'
import type { Item } from '@/types'

export function OffSeasonList({ items }: { items: Item[] }) {
  const offSeason = items
    .filter((i) => isOffSeason(i) && totalUnits(i) > 0)
    .sort((a, b) => totalUnits(b) - totalUnits(a))

  return (
    <Panel
      title="Вне сезона"
      description={`Сейчас сезон «${currentSeason()}» — кандидаты на распродажу`}
    >
      <ul className="grid max-h-80 gap-2 overflow-y-auto">
        {offSeason.map((item) => (
          <li key={item.id} className="flex items-center gap-2">
            <ColorDot color={item.color} />
            <span className="min-w-0 flex-1 truncate">{item.name}</span>
            <Badge variant="outline">{item.season}</Badge>
            <span className="text-right tabular-nums">
              {totalUnits(item)} шт · {formatMoney(totalUnits(item) * item.price)}
            </span>
          </li>
        ))}
      </ul>
      {offSeason.length === 0 && (
        <p className="text-muted-foreground">Всё по сезону</p>
      )}
    </Panel>
  )
}
