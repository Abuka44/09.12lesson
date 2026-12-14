import type { ReactNode } from 'react'
import { Moon, Shirt, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Props = {
  dark: boolean
  onToggleTheme: () => void
  /** Пункты меню */
  children: ReactNode
}

export function Sidebar({ dark, onToggleTheme, children }: Props) {
  return (
    <aside className="flex flex-wrap items-center gap-3 border-b bg-card p-3 md:sticky md:top-0 md:h-svh md:w-56 md:flex-col md:items-stretch md:border-r md:border-b-0 md:p-4">
      <div className="flex items-center gap-2 font-semibold">
        <span className="rounded-xl bg-primary p-2 text-primary-foreground">
          <Shirt className="size-5" />
        </span>
        Склад одежды
      </div>
      <nav className="order-last flex w-full gap-1 md:order-none md:mt-4 md:flex-col">
        {children}
      </nav>
      <Button
        variant="ghost"
        className="ml-auto justify-start md:mt-auto md:ml-0"
        onClick={onToggleTheme}
      >
        {dark ? <Sun /> : <Moon />}
        {dark ? 'Светлая тема' : 'Тёмная тема'}
      </Button>
    </aside>
  )
}
