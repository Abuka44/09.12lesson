# Склад одежды

Dashboard склада одежды: модели, размерная сетка, приход и отгрузки, сезонность.
React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, Recharts и Cloudflare Vite plugin.

Демо: https://clothing-warehouse.abuka2x.workers.dev

## Возможности

- **Обзор:** показатели, тепловая размерная сетка, доли категорий, разрывы в размерах, товары вне сезона;
- **Каталог:** карточки моделей с остатками XS–XL, поиск, фильтры по категории и сезону;
- приход и отгрузка конкретного размера, добавление и удаление модели;
- **Журнал:** история операций с фильтром;
- светлая и тёмная тема, данные сохраняются в `localStorage`.

## Команды

```sh
npm install
npm run dev       # локальная разработка
npm run build     # проверка типов и сборка
npm run preview   # предпросмотр сборки в runtime Workers
npm run deploy    # деплой в Cloudflare (нужна авторизация)
```

## Дерево компонентов

```text
App
├── Sidebar                        (children: пункты меню)
│   └── NavItem × 3                (children: иконка и подпись)
├── OverviewPage
│   ├── PageHeader
│   ├── KpiStrip
│   │   └── Kpi × 4                (children: значение)
│   ├── SizeMatrix     → Panel     (children: таблица)
│   ├── CategoryDonut  → Panel     (children: диаграмма)
│   ├── ShortageList   → Panel     (children: список)
│   │   └── ColorDot
│   └── OffSeasonList  → Panel     (children: список)
│       └── ColorDot
├── Panel «Все товары»             (children: список, на «Обзоре»)
│   └── ProductRow × N             (остаток, кнопки − и +, Badge «мало»)
├── CatalogPage
│   ├── PageHeader                 (children: кнопка «Новая модель»)
│   ├── CatalogFilters
│   │   └── Chip × N               (children: подпись)
│   └── ItemCard × N               (children: кнопка «Приход / отгрузка»)
│       └── ColorDot
├── JournalPage
│   ├── PageHeader                 (children: переключатели Chip)
│   └── Panel                      (children: таблица операций)
├── ItemDialog
│   └── Modal                      (children: форма)
│       ├── Chip × 7               (операция и размер)
│       └── Field × 2              (children: Input)
└── AddItemDialog
    └── Modal                      (children: форма)
        └── Field × 11             (children: Input или select)
```

## Компоненты с `children`

| Компонент    | Что передаётся через `children` |
| ------------ | ------------------------------- |
| `Sidebar`    | пункты меню                     |
| `NavItem`    | иконка и название раздела       |
| `PageHeader` | кнопки справа от заголовка      |
| `Panel`      | содержимое блока                |
| `ItemCard`   | кнопки под карточкой            |
| `Chip`       | подпись переключателя           |
| `Modal`      | форма                           |
| `Field`      | поле ввода под подписью         |

## Управляемые компоненты и состояние

Значения всех полей и переключателей берутся из state и меняются через `onChange` / `onClick`.

| Где             | State                                     | Что хранит                |
| --------------- | ----------------------------------------- | ------------------------- |
| `useStock`      | `items`, `movements`                      | модели и история операций |
| `useTheme`      | `dark`                                    | тема                      |
| `App`           | `page`, `openItemId`, `adding`            | раздел и открытые диалоги |
| `CatalogPage`   | `filters`                                 | поиск, категория, сезон   |
| `JournalPage`   | `tab`                                     | фильтр операций           |
| `ItemDialog`    | `type`, `size`, `quantity`, `comment`, `confirmRemove` | форма операции |
| `AddItemDialog` | поля новой модели                         | форма добавления          |
| `ProductRow`    | `stock`                                   | остаток в строке товара   |

Данные идут сверху вниз через props, события — снизу вверх через callback-и.

Остаток в `ProductRow` — локальный: кнопки − и + не меняют склад и историю операций.
Значок «мало» появляется, когда остаток модели меньше 15 (по 3 штуки на размер).

## Структура

- `src/components/` — `layout/`, `overview/`, `catalog/`, `journal/`, `common/`, `ui/` (shadcn/ui)
- `src/hooks/` — `useStock`, `useTheme`
- `src/lib/stock.ts` — расчёты остатков, дефицита и сезонности
- `src/data/seed.ts` — демо-данные
- `worker/index.ts`, `cloudflare.config.ts` — Cloudflare Worker
