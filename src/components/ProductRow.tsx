import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatNumber, MIN_PER_MODEL } from '@/lib/stock'

type Props = {
  name: string
  category: string
  /** Остаток хранит App: строка только показывает его */
  stock: number
  onChange: (next: number) => void
}

export function ProductRow({ name, category, stock, onChange }: Props) {
  // useState со строкой: подпись о последнем действии
  const [message, setMessage] = useState('')

  const changeStock = (delta: number) => {
    // остаток не может быть меньше нуля
    const next = Math.max(0, stock + delta)
    const changed = formatNumber(Math.abs(next - stock))
    onChange(next)
    setMessage(delta > 0 ? `Добавили ${changed}` : `Списали ${changed}`)
    console.log(name, next)
  }

  return (
    <li className="flex flex-wrap items-center gap-2 py-2">
      <div className="min-w-40 flex-1">
        <p className="truncate font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">{category}</p>
        {message && <p className="text-xs text-primary">{message}</p>}
      </div>
      <div className="ml-auto flex items-center gap-2">
        {stock < MIN_PER_MODEL && <Badge variant="destructive">мало</Badge>}
        <span className="w-10 text-center tabular-nums">{stock}</span>
        <Button
          variant="outline"
          size="sm"
          aria-label={`Убавить 1: ${name}`}
          disabled={stock === 0}
          onClick={() => changeStock(-1)}
        >
          −1
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label={`Добавить 1: ${name}`}
          onClick={() => changeStock(1)}
        >
          +1
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label={`Добавить 2: ${name}`}
          onClick={() => changeStock(2)}
        >
          +2
        </Button>
      </div>
    </li>
  )
}
