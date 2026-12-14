import { useState, type FormEvent } from 'react'
import { Chip } from '@/components/common/Chip'
import { Field } from '@/components/common/Field'
import { Modal } from '@/components/common/Modal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SIZES, type Item, type MovementType, type Size, type StockOperation } from '@/types'

type Props = {
  item: Item
  onApply: (operation: StockOperation) => void
  onRemove: (itemId: string) => void
  onClose: () => void
}

export function ItemDialog({ item, onApply, onRemove, onClose }: Props) {
  const [type, setType] = useState<MovementType>('in')
  const [size, setSize] = useState<Size>('M')
  const [quantity, setQuantity] = useState('1')
  const [comment, setComment] = useState('')
  const [confirmRemove, setConfirmRemove] = useState(false)

  const amount = Number(quantity)
  const available = item.stock[size]
  const tooMany = type === 'out' && amount > available
  const valid = Number.isInteger(amount) && amount > 0 && !tooMany

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!valid) return
    onApply({ itemId: item.id, size, type, quantity: amount, comment: comment.trim() })
    onClose()
  }

  return (
    <Modal title={item.name} description={`${item.sku} · ${item.color}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="flex gap-2" role="group" aria-label="Операция">
          <Chip active={type === 'in'} onClick={() => setType('in')}>
            Приход
          </Chip>
          <Chip active={type === 'out'} onClick={() => setType('out')}>
            Отгрузка
          </Chip>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Размер">
          {SIZES.map((s) => (
            <Chip key={s} active={size === s} onClick={() => setSize(s)}>
              {s} · {item.stock[s]}
            </Chip>
          ))}
        </div>
        <Field label="Количество">
          <Input
            type="number"
            min={1}
            step={1}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          {tooMany && (
            <span className="text-xs text-destructive">
              Размера {size} на складе только {available}
            </span>
          )}
        </Field>
        <Field label="Комментарий">
          <Input
            placeholder="Например: заказ №15"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </Field>
        <Button type="submit" disabled={!valid}>
          {type === 'in' ? 'Принять на склад' : 'Отгрузить'}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="text-destructive"
          onClick={() => {
            if (!confirmRemove) return setConfirmRemove(true)
            onRemove(item.id)
            onClose()
          }}
        >
          {confirmRemove ? 'Нажмите ещё раз, чтобы удалить' : 'Удалить модель'}
        </Button>
      </form>
    </Modal>
  )
}
