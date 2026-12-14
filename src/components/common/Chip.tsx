import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

type Props = {
  active: boolean
  onClick: () => void
  children: ReactNode
}

/** Кнопка-переключатель: активность задаётся снаружи (управляемый компонент) */
export function Chip({ active, onClick, children }: Props) {
  return (
    <Button
      type="button"
      size="sm"
      variant={active ? 'default' : 'outline'}
      aria-pressed={active}
      className="rounded-full"
      onClick={onClick}
    >
      {children}
    </Button>
  )
}
