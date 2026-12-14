import { ColorDot } from '@/components/common/ColorDot'
import { Panel } from '@/components/common/Panel'
import { Button } from '@/components/ui/button'
import { getShortages, MIN_PER_SIZE, sizeTone } from '@/lib/stock'
import type { Item } from '@/types'

type Props = {
  items: Item[]
  onOpen: (itemId: string) => void
}

export function ShortageList({ items, onOpen }: Props) {
  const shortages = getShortages(items)

  return (
    <Panel
      title="Разрывы в размерах"
      description={`Меньше ${MIN_PER_SIZE} шт. одного размера`}
    >
      <ul className="grid max-h-80 gap-1 overflow-y-auto">
        {shortages.map(({ item, size, quantity }) => (
          <li key={`${item.id}-${size}`} className="flex items-center gap-2">
            <ColorDot color={item.color} />
            <span className="min-w-0 flex-1 truncate">{item.name}</span>
            <span className={`rounded-md px-2 text-xs ${sizeTone(quantity)}`}>
              {size}: {quantity}
            </span>
            <Button variant="ghost" size="sm" onClick={() => onOpen(item.id)}>
              Открыть
            </Button>
          </li>
        ))}
      </ul>
      {shortages.length === 0 && (
        <p className="text-muted-foreground">Все размеры в наличии</p>
      )}
    </Panel>
  )
}
