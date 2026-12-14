import { Button } from '@/components/ui/button'

type Props = {
  name: string
  category: string
  initialStock: number
}

export function ProductRow({ name, category, initialStock }: Props) {
  // Обычная переменная, а не state: React не знает о её изменении
  // и не перерисовывает строку
  let stock = initialStock

  return (
    <li className="flex items-center gap-3 py-2">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">{category}</p>
      </div>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={`Убавить: ${name}`}
        onClick={() => {
          stock = Math.max(0, stock - 1)
          console.log(name, stock)
        }}
      >
        −
      </Button>
      <span className="w-10 text-center tabular-nums">{stock}</span>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={`Добавить: ${name}`}
        onClick={() => {
          stock = stock + 1
          console.log(name, stock)
        }}
      >
        +
      </Button>
    </li>
  )
}
