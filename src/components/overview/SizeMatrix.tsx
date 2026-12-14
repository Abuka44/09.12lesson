import { Panel } from '@/components/common/Panel'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { CATEGORIES, SIZES, type Item } from '@/types'

export function SizeMatrix({ items }: { items: Item[] }) {
  const rows = CATEGORIES.map((category) => ({
    category,
    counts: SIZES.map((size) =>
      items
        .filter((i) => i.category === category)
        .reduce((sum, i) => sum + i.stock[size], 0),
    ),
  }))
  const max = Math.max(1, ...rows.flatMap((row) => row.counts))

  return (
    <Panel
      title="Размерная сетка"
      description="Сколько вещей каждого размера по категориям: чем ярче, тем больше"
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Категория</TableHead>
            {SIZES.map((size) => (
              <TableHead key={size} className="text-center">
                {size}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ category, counts }) => (
            <TableRow key={category}>
              <TableCell className="font-medium">{category}</TableCell>
              {counts.map((count, index) => (
                <TableCell key={SIZES[index]} className="p-1">
                  <div
                    className="rounded-lg py-2 text-center tabular-nums"
                    style={{
                      backgroundColor: `color-mix(in oklab, var(--primary) ${Math.round((count / max) * 55)}%, transparent)`,
                    }}
                  >
                    {count}
                  </div>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Panel>
  )
}
