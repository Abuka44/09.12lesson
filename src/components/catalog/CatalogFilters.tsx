import { Chip } from '@/components/common/Chip'
import { Input } from '@/components/ui/input'
import { CATEGORIES, SEASONS, type Category, type Season } from '@/types'

export type Filters = {
  search: string
  category: Category | 'all'
  season: Season | 'all'
}

type Props = {
  filters: Filters
  onChange: (filters: Filters) => void
}

export function CatalogFilters({ filters, onChange }: Props) {
  return (
    <div className="grid gap-3">
      <Input
        aria-label="Поиск"
        placeholder="Поиск по названию, цвету или артикулу"
        className="max-w-md bg-card"
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
      />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Категория">
        {(['all', ...CATEGORIES] as const).map((category) => (
          <Chip
            key={category}
            active={filters.category === category}
            onClick={() => onChange({ ...filters, category })}
          >
            {category === 'all' ? 'Все категории' : category}
          </Chip>
        ))}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Сезон">
        {(['all', ...SEASONS] as const).map((season) => (
          <Chip
            key={season}
            active={filters.season === season}
            onClick={() => onChange({ ...filters, season })}
          >
            {season === 'all' ? 'Любой сезон' : season}
          </Chip>
        ))}
      </div>
    </div>
  )
}
