import type { ReactNode } from 'react'

type Props = {
  title: string
  description: string
  /** Кнопки справа от заголовка */
  children?: ReactNode
}

export function PageHeader({ title, description, children }: Props) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </header>
  )
}
