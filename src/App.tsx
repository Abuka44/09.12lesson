import { History, LayoutDashboard, LayoutGrid, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { AddItemDialog } from '@/components/catalog/AddItemDialog'
import { CatalogPage } from '@/components/catalog/CatalogPage'
import { ItemDialog } from '@/components/catalog/ItemDialog'
import { Panel } from '@/components/common/Panel'
import { JournalPage } from '@/components/journal/JournalPage'
import { NavItem } from '@/components/layout/NavItem'
import { Sidebar } from '@/components/layout/Sidebar'
import { OverviewPage } from '@/components/overview/OverviewPage'
import { ProductRow } from '@/components/ProductRow'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useStock } from '@/hooks/useStock'
import { useTheme } from '@/hooks/useTheme'
import { ENDING_STOCK, totalUnits } from '@/lib/stock'
import type { Item } from '@/types'

const PAGES = [
  { id: 'overview', label: 'Обзор', icon: LayoutDashboard },
  { id: 'catalog', label: 'Каталог', icon: LayoutGrid },
  { id: 'journal', label: 'Журнал', icon: History },
] as const

type Page = (typeof PAGES)[number]['id']

const SHIFTS_KEY = 'clothing-shifts-v1'

// Начальные остатки: пока в строках товара ничего не меняли, правок нет
// и остаток каждой модели равен складскому
const startStock: Record<string, number> = {}

// Читаем сохранённые остатки; если там пусто или данные повреждены — startStock
function loadShifts(): Record<string, number> {
  try {
    const saved = localStorage.getItem(SHIFTS_KEY)
    if (saved) {
      const data: unknown = JSON.parse(saved)
      if (typeof data === 'object' && data !== null && !Array.isArray(data)) {
        return Object.fromEntries(
          Object.entries(data).filter(
            (entry): entry is [string, number] =>
              typeof entry[1] === 'number' && Number.isFinite(entry[1]),
          ),
        )
      }
    }
  } catch {
    // повреждённые или недоступные данные — берём startStock
  }
  return startStock
}

function App() {
  const { items, movements, applyOperation, addItem, removeItem, reset } =
    useStock()
  const { dark, toggleTheme } = useTheme()
  const [page, setPage] = useState<Page>('overview')
  const [openItemId, setOpenItemId] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)
  // useState со строкой: то, что набрано в поиске по списку «Все товары»
  const [search, setSearch] = useState('')

  // Остатки, которые меняют кнопки в строках товара. Хранятся здесь, а не в строке,
  // поэтому не пропадают при поиске и смене раздела. Значение — на сколько
  // остаток отличается от склада (id → разница). Начальное значение читается
  // из localStorage, поэтому остатки переживают обновление страницы
  const [shifts, setShifts] = useState<Record<string, number>>(loadShifts)

  const openItem = items.find((i) => i.id === openItemId)
  // не меньше нуля, даже если склад уменьшился после сохранённой правки
  const stockOf = (item: Item) =>
    Math.max(0, totalUnits(item) + (shifts[item.id] ?? 0))
  const changeStock = (item: Item, next: number) =>
    setShifts((prev) => ({ ...prev, [item.id]: next - totalUnits(item) }))
  const endingCount = items.filter((i) => stockOf(i) < ENDING_STOCK).length
  // Всего вещей с учётом правок из строк: его показывают «Вещей на складе»
  // и заголовок вкладки
  const totalCount = items.reduce((sum, i) => sum + stockOf(i), 0)

  useEffect(() => {
    // что делать: записать число в заголовок вкладки браузера
    document.title = `Всего товаров: ${totalCount}`
    // массив зависимостей: повторять только когда изменилось totalCount
  }, [totalCount])

  useEffect(() => {
    console.log('сохраняю остатки')
    try {
      localStorage.setItem(SHIFTS_KEY, JSON.stringify(shifts))
    } catch {
      // приватный режим — работаем без сохранения
    }
  }, [shifts])

  const foundItems = items.filter((i) =>
    i.name.toLowerCase().includes(search.trim().toLowerCase()),
  )

  return (
    <div className="min-h-svh md:flex">
      <Sidebar dark={dark} onToggleTheme={toggleTheme}>
        {PAGES.map(({ id, label, icon: Icon }) => (
          <NavItem key={id} active={page === id} onClick={() => setPage(id)}>
            <Icon /> {label}
          </NavItem>
        ))}
      </Sidebar>

      <main className="grid min-w-0 flex-1 content-start gap-5 p-4 md:p-8">
        {page === 'overview' && (
          <>
            <OverviewPage
              items={items}
              units={totalCount}
              onOpenItem={setOpenItemId}
            />
            <Panel title="Все товары">
              <p className="mb-3 text-sm">
                Заканчивается:{' '}
                <strong className="tabular-nums">{endingCount}</strong>
              </p>
              <Input
                type="search"
                aria-label="Поиск по названию"
                placeholder="Поиск по названию"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {foundItems.length === 0 && (
                <p className="py-4 text-sm text-muted-foreground">
                  По запросу «{search}» ничего не найдено
                </p>
              )}
              <ul className="divide-y">
                {foundItems.map((item) => (
                  <ProductRow
                    key={item.id}
                    name={item.name}
                    category={item.category}
                    stock={stockOf(item)}
                    onChange={(next) => changeStock(item, next)}
                  />
                ))}
              </ul>
            </Panel>
          </>
        )}
        {page === 'catalog' && (
          <CatalogPage
            items={items}
            onOpenItem={setOpenItemId}
            onAdd={() => setAdding(true)}
          />
        )}
        {page === 'journal' && <JournalPage movements={movements} />}

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs text-muted-foreground">
          Учебный проект · данные хранятся в браузере
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              reset()
              setShifts({})
            }}
          >
            <RotateCcw /> Вернуть демо-данные
          </Button>
        </footer>
      </main>

      {openItem && (
        <ItemDialog
          item={openItem}
          onApply={applyOperation}
          onRemove={removeItem}
          onClose={() => setOpenItemId(null)}
        />
      )}
      {adding && (
        <AddItemDialog onSubmit={addItem} onClose={() => setAdding(false)} />
      )}
    </div>
  )
}

export default App
