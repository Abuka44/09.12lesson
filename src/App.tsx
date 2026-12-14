import { History, LayoutDashboard, LayoutGrid, RotateCcw } from 'lucide-react'
import { useState } from 'react'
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
import { useStock } from '@/hooks/useStock'
import { useTheme } from '@/hooks/useTheme'
import { totalUnits } from '@/lib/stock'

const PAGES = [
  { id: 'overview', label: 'Обзор', icon: LayoutDashboard },
  { id: 'catalog', label: 'Каталог', icon: LayoutGrid },
  { id: 'journal', label: 'Журнал', icon: History },
] as const

type Page = (typeof PAGES)[number]['id']

function App() {
  const { items, movements, applyOperation, addItem, removeItem, reset } =
    useStock()
  const { dark, toggleTheme } = useTheme()
  const [page, setPage] = useState<Page>('overview')
  const [openItemId, setOpenItemId] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)

  const openItem = items.find((i) => i.id === openItemId)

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
            <OverviewPage items={items} onOpenItem={setOpenItemId} />
            <Panel title="Все товары">
              <ul className="divide-y">
                {items.map((item) => (
                  <ProductRow
                    // остаток в ключе: после прихода или отгрузки строка
                    // создаётся заново и берёт новое значение
                    key={`${item.id}:${totalUnits(item)}`}
                    name={item.name}
                    category={item.category}
                    initialStock={totalUnits(item)}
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
          <Button variant="ghost" size="sm" onClick={reset}>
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
