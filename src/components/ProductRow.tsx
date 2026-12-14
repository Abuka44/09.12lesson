import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MIN_PER_MODEL } from '@/lib/stock'

type Props = {
  name: string
  category: string
  initialStock: number
}

export function ProductRow({ name, category, initialStock }: Props) {
  const [stock, setStock] = useState(initialStock)

  const changeStock = (next: number) => {
    setStock(next)
    console.log(name, next)
  }

  return (
    <li className="flex items-center gap-3 py-2">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">{category}</p>
      </div>
      {stock < MIN_PER_MODEL && <Badge variant="destructive">мало</Badge>}
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={`Убавить: ${name}`}
        disabled={stock === 0}
        onClick={() => changeStock(Math.max(0, stock - 1))}
      >
        −
      </Button>
      <span className="w-10 text-center tabular-nums">{stock}</span>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={`Добавить: ${name}`}
        onClick={() => changeStock(stock + 1)}
      >
        +
      </Button>
    </li>
  )
}
