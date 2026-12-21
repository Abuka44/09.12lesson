import { PageHeader } from '@/components/common/PageHeader'
import { CategoryDonut } from '@/components/overview/CategoryDonut'
import { KpiStrip } from '@/components/overview/KpiStrip'
import { OffSeasonList } from '@/components/overview/OffSeasonList'
import { ShortageList } from '@/components/overview/ShortageList'
import { SizeMatrix } from '@/components/overview/SizeMatrix'
import type { Item } from '@/types'

type Props = {
  items: Item[]
  /** Всего вещей с учётом правок из списка товаров */
  units: number
  onOpenItem: (itemId: string) => void
}

export function OverviewPage({ items, units, onOpenItem }: Props) {
  return (
    <>
      <PageHeader title="Обзор" description="Состояние запасов на сегодня" />
      <KpiStrip items={items} units={units} />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] [&>*]:min-w-0">
        <SizeMatrix items={items} />
        <CategoryDonut items={items} />
      </div>
      <div className="grid gap-4 xl:grid-cols-2 [&>*]:min-w-0">
        <ShortageList items={items} onOpen={onOpenItem} />
        <OffSeasonList items={items} />
      </div>
    </>
  )
}
