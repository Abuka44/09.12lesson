import { useState, type FormEvent } from 'react'
import { Field } from '@/components/common/Field'
import { Modal } from '@/components/common/Modal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  CATEGORIES,
  COLORS,
  SEASONS,
  SIZES,
  type Category,
  type Color,
  type NewItem,
  type Season,
} from '@/types'

const selectClass = 'h-9 rounded-lg border bg-card px-2 font-normal'

type Props = {
  onSubmit: (item: NewItem) => void
  onClose: () => void
}

export function AddItemDialog({ onSubmit, onClose }: Props) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState<Category>('Футболки')
  const [color, setColor] = useState<Color>('Чёрный')
  const [season, setSeason] = useState<Season>('Всесезон')
  const [price, setPrice] = useState('')
  const [cost, setCost] = useState('')
  const [stock, setStock] = useState({ XS: '0', S: '0', M: '0', L: '0', XL: '0' })

  const valid =
    name.trim() !== '' &&
    Number(price) > 0 &&
    Number(cost) > 0 &&
    SIZES.every((s) => Number.isInteger(Number(stock[s])) && Number(stock[s]) >= 0)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!valid) return
    onSubmit({
      name: name.trim(),
      category,
      color,
      season,
      price: Number(price),
      cost: Number(cost),
      stock: {
        XS: Number(stock.XS),
        S: Number(stock.S),
        M: Number(stock.M),
        L: Number(stock.L),
        XL: Number(stock.XL),
      },
    })
    onClose()
  }

  return (
    <Modal title="Новая модель" description="Артикул назначается автоматически" onClose={onClose}>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Field label="Название">
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <div className="grid grid-cols-3 gap-2">
          <Field label="Категория">
            <select
              className={selectClass}
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Цвет">
            <select
              className={selectClass}
              value={color}
              onChange={(e) => setColor(e.target.value as Color)}
            >
              {Object.keys(COLORS).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Сезон">
            <select
              className={selectClass}
              value={season}
              onChange={(e) => setSeason(e.target.value as Season)}
            >
              {SEASONS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Цена продажи, ₸">
            <Input type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} />
          </Field>
          <Field label="Закупочная цена, ₸">
            <Input type="number" min={0} value={cost} onChange={(e) => setCost(e.target.value)} />
          </Field>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {SIZES.map((size) => (
            <Field key={size} label={size}>
              <Input
                type="number"
                min={0}
                value={stock[size]}
                onChange={(e) => setStock({ ...stock, [size]: e.target.value })}
              />
            </Field>
          ))}
        </div>
        <Button type="submit" disabled={!valid}>
          Добавить
        </Button>
      </form>
    </Modal>
  )
}
