import { Cell, Pie, PieChart } from 'recharts'
import { Panel } from '@/components/common/Panel'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { totalUnits } from '@/lib/stock'
import { CATEGORIES, type Item } from '@/types'

const PALETTE = ['#7c5cd6', '#e0607e', '#e8a13a', '#2f9e8f', '#4a86d9']

export function CategoryDonut({ items }: { items: Item[] }) {
  const data = CATEGORIES.map((name, index) => ({
    name,
    fill: PALETTE[index],
    value: items
      .filter((i) => i.category === name)
      .reduce((sum, i) => sum + totalUnits(i), 0),
  }))

  return (
    <Panel title="Доли категорий" description="Вещей на складе">
      <ChartContainer config={{}} className="mx-auto h-52 w-full">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            paddingAngle={3}
            isAnimationActive={false}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>
      <ul className="mt-3 grid gap-1">
        {data.map((entry) => (
          <li key={entry.name} className="flex items-center gap-2">
            <span className="size-3 rounded-sm" style={{ background: entry.fill }} />
            <span className="flex-1">{entry.name}</span>
            <span className="tabular-nums">{entry.value}</span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
