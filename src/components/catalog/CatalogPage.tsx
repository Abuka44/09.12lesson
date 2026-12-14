import { Plus } from 'lucide-react'
import { useState } from 'react'
import { CatalogFilters, type Filters } from '@/components/catalog/CatalogFilters'
import { ItemCard } from '@/components/catalog/ItemCard'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import type { Item } from '@/types'

type Props = {
  items: Item[]
  onOpenItem: (itemId: string) => void
  onAdd: () => void
}

export function CatalogPage({ items, onOpenItem, onAdd }: Props) {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    category: 'all',
    season: 'all',
  })
  const query = filters.search.trim().toLowerCase()
  const visible = items.filter(
    (item) =>
      `${item.name} ${item.color} ${item.sku}`.toLowerCase().includes(query) &&
      (filters.category === 'all' || item.category === filters.category) &&
      (filters.season === 'all' || item.season === filters.season),
  )

  return (
    <>
      <PageHeader
        title="Каталог"
        description={`Показано ${visible.length} из ${items.length} моделей`}
      >
        <Button onClick={onAdd}>
          <Plus /> Новая модель
        </Button>
      </PageHeader>
      <CatalogFilters filters={filters} onChange={setFilters} />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4">
        {visible.map((item) => (
          <ItemCard key={item.id} item={item}>
            <Button variant="outline" onClick={() => onOpenItem(item.id)}>
              Приход / отгрузка
            </Button>
          </ItemCard>
        ))}
      </div>
      {visible.length === 0 && (
        <p className="text-muted-foreground">Ничего не найдено</p>
      )}
    </>
  )
}
