# Vite + React + shadcn/ui + Cloudflare

Demo-проект: React 19, Tailwind CSS v4, shadcn/ui и [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).
Фронтенд раздаётся как SPA, а `/api/*` обрабатывает Worker (`worker/index.ts`) в runtime workerd.

## Команды

```sh
npm install
npm run dev       # локальная разработка (Vite + workerd)
npm run build     # проверка типов и сборка в .cloudflare/output
npm run preview   # предпросмотр сборки в runtime Workers
npm run deploy    # деплой через cf CLI (нужна авторизация Cloudflare)
```

## Структура

- `src/` — React-приложение, `src/components/ui/` — компоненты shadcn/ui
- `worker/index.ts` — Cloudflare Worker (пример: `GET /api/hello`)
- `cloudflare.config.ts` — конфигурация Worker и статических ассетов
- `components.json` — настройки shadcn/ui

Добавить компонент: `npx shadcn@latest add <name>`.
