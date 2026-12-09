import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'

type HelloResponse = { message: string; time: string }

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [reply, setReply] = useState<HelloResponse | null>(null)
  const [loading, setLoading] = useState(false)

  async function callWorker() {
    setLoading(true)
    try {
      const res = await fetch('/api/hello')
      setReply((await res.json()) as HelloResponse)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col justify-center gap-6 p-6">
      <header className="space-y-2">
        <div className="flex flex-wrap gap-2">
          <Badge>Vite</Badge>
          <Badge variant="secondary">React</Badge>
          <Badge variant="outline">shadcn/ui</Badge>
          <Badge variant="outline">Cloudflare</Badge>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">Demo проект</h1>
        <p className="text-muted-foreground">
          Vite + React + shadcn/ui, запускается через Cloudflare Vite plugin.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Компоненты shadcn/ui</CardTitle>
          <CardDescription>Кнопка, input и состояние React</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Ваше имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <p>Привет, {name || 'незнакомец'}!</p>
          <Button onClick={() => setCount((c) => c + 1)}>
            Нажатий: {count}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cloudflare Worker</CardTitle>
          <CardDescription>
            Запрос к <code>/api/hello</code> обрабатывает worker/index.ts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="outline" onClick={callWorker} disabled={loading}>
            {loading ? 'Загрузка…' : 'Вызвать Worker'}
          </Button>
          {reply && (
            <pre className="rounded-md bg-muted p-3 text-sm">
              {JSON.stringify(reply, null, 2)}
            </pre>
          )}
        </CardContent>
      </Card>
    </main>
  )
}

export default App
