import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

type Props = {
  active: boolean
  onClick: () => void
  children: ReactNode
}

export function NavItem({ active, onClick, children }: Props) {
  return (
    <Button
      variant={active ? 'default' : 'ghost'}
      aria-current={active ? 'page' : undefined}
      className="flex-1 md:flex-none md:justify-start"
      onClick={onClick}
    >
      {children}
    </Button>
  )
}
