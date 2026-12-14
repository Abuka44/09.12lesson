import { useState } from 'react'
import { Chip } from '@/components/common/Chip'
import { PageHeader } from '@/components/common/PageHeader'
import { Panel } from '@/components/common/Panel'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { Movement, MovementType } from '@/types'

const TABS = [
  { value: 'all', label: 'Все' },
  { value: 'in', label: 'Приход' },
  { value: 'out', label: 'Отгрузки' },
] as const

const formatTime = (iso: string) =>
  new Date(iso).toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })

export function JournalPage({ movements }: { movements: Movement[] }) {
  const [tab, setTab] = useState<MovementType | 'all'>('all')
  const visible = movements.filter((m) => tab === 'all' || m.type === tab)

  return (
    <>
      <PageHeader title="Журнал" description="История приходов и отгрузок">
        {TABS.map(({ value, label }) => (
          <Chip key={value} active={tab === value} onClick={() => setTab(value)}>
            {label}
          </Chip>
        ))}
      </PageHeader>
      <Panel title="Операции" description={`Записей: ${visible.length}`}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Когда</TableHead>
              <TableHead>Модель</TableHead>
              <TableHead>Размер</TableHead>
              <TableHead className="text-right">Кол-во</TableHead>
              <TableHead>Комментарий</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((m) => (
              <TableRow key={m.id}>
                <TableCell className="text-muted-foreground">{formatTime(m.date)}</TableCell>
                <TableCell className="font-medium">{m.itemName}</TableCell>
                <TableCell>{m.size}</TableCell>
                <TableCell
                  className={`text-right font-semibold tabular-nums ${m.type === 'in' ? 'text-emerald-600' : 'text-rose-600'}`}
                >
                  {m.type === 'in' ? '+' : '−'}
                  {m.quantity}
                </TableCell>
                <TableCell>{m.comment}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </>
  )
}
