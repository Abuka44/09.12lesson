import { COLORS, type Color } from '@/types'

export function ColorDot({ color }: { color: Color }) {
  return (
    <span
      title={color}
      className="inline-block size-3 shrink-0 rounded-full ring-1 ring-foreground/20"
      style={{ backgroundColor: COLORS[color] }}
    />
  )
}
