# Layout-компоненты altum

Гайд: **что выбрать** для панели `Layout`, flex-примитивов `Flex` / `Flex.Item`, сетки `Grid` и контентной колонки `Container`.

Стили — CSS Modules + токены `--altum-g-space-*` (8pt).

```tsx
import {
  Layout,
  Flex,
  Grid,
  Container,
  Box,
  Separator,
} from 'altum';
```

Связанные: **TextField** — см. [COMPONENTS.md](./COMPONENTS.md), миграция — [MIGRATION.md](./MIGRATION.md).

---

## Быстрый выбор

| Задача | Компонент |
|--------|-----------|
| Панель: шапка + скролл корня + футер (Modal / Sheet / страница) | **Layout** + Header / Content / Footer |
| Блоки друг под другом (форма, секции) | **Flex** `direction="column"` |
| Чипы / бейджи / мелкие кнопки в ряд с переносом | **Flex** `gap="sm" align="center" width="auto"` |
| Слева заголовок, справа действия | **Flex** `justify="between" align="center"` |
| Поля + Chip + Button в одной строке фильтров | **Flex** `gap="sm" align="center" role="group"` |
| Одному ребёнку — `flex: 1` или «не сжимать» | **Flex.Item** (`grow` / `shrink={false}`) |
| Колонки сетки | **Grid** |
| Контентная колонка с полями страницы | **Container** (`padded`, `verticalPadding`) |
| Один дополнительный шаг между соседями | `gap` у **Flex** или CSS `gap: var(--altum-g-space-*)` |
| Оболочка input (label / prefix / clear) | **TextField** |

---

## Общие токены

| Тип | Значения | Назначение |
|-----|----------|------------|
| `SpacingValue` | `none` \| `xs` \| `sm` \| `md` \| `lg` \| `xl`, число (px) или CSS-строка | `gap` → `--altum-flex-gap`; `none` 0, `xs` 4, `sm` 8, `md` 12, `lg` 16, `xl` 24px |
| `FlexAlign` | `start` \| `center` \| `end` \| `baseline` \| `stretch` | Поперечная ось |
| `FlexJustify` | `start` \| `center` \| `end` \| `between` \| `around` \| `evenly` | Главная ось |

Для ритма предпочитайте токены: число или CSS-строка — точечный случай, компонент сам положит значение в `--altum-flex-gap`.

---

## Flex

Единственный публичный flex-контейнер: направление, перенос, выравнивание и ширина — `data-*`, промежуток — `--altum-flex-gap`.

| Проп | По умолчанию | Смысл |
|------|--------------|--------|
| `direction` | `row` | `row` \| `column` |
| `gap` | `md` | Токен / число / CSS-строка |
| `align` | `stretch` | Поперечная ось |
| `justify` | `start` | Главная ось |
| `wrap` | `true` | `false` — запретить перенос |
| `width` | `full` | `full` — 100% родителя; `auto` — по содержимому |
| `as` | `div` | Любой `ElementType` |
| `rootRef` | — | DOM-узел корня |

```tsx
<Flex direction="column" gap="md">
  <TextField label="Имя" width="full" />
  <TextField label="Эл. почта" width="full" />
  <Button variant="primary">Сохранить</Button>
</Flex>
```

Кластер чипов не растягивается на всю строку и не сжимает соседний заголовок:

```tsx
<Flex gap="sm" align="center" width="auto" wrap>
  <Chip selected>Все</Chip>
  <Chip>Активные</Chip>
  <Chip>Архив</Chip>
</Flex>
```

Края: заголовок слева, действия справа.

```tsx
<Flex justify="between" align="center">
  <Title level={2}>Команда</Title>
  <Button variant="primary">Пригласить</Button>
</Flex>
```

Ряд смешанных контролов: `role="group"` задаёт доступное имя группы.

```tsx
<Flex gap="sm" align="center" role="group" aria-label="Фильтры">
  <Flex.Item grow>
    <SearchField label="Поиск" width="full" />
  </Flex.Item>
  <Button variant="secondary">Сброс</Button>
</Flex>
```

Для вертикального ритма у `align="center"` помните: `width="auto"` нужен только вложенному кластеру; форма и секции остаются `full`.

---

## Flex.Item

Ячейка внутри `Flex`.

| Проп | По умолчанию | Смысл |
|------|--------------|--------|
| `grow` | `false` | `flex: 1` — занять оставшееся место |
| `shrink` | `true` | `false` — не сжимать кнопку, иконку или чип |
| `as` | `div` | Любой `ElementType` |
| `rootRef` | — | DOM-узел ячейки |

```tsx
<Flex gap="sm" align="center">
  <Flex.Item grow>
    <SearchField label="Поиск" width="full" />
  </Flex.Item>
  <Flex.Item shrink={false}>
    <Button>Найти</Button>
  </Flex.Item>
</Flex>
```

Оборачивайте в `Flex.Item` только там, где нужны `grow` / `shrink`; обычные дети наследуют поведение flex-контейнера.

---

## Layout (панель)

Корневая **колонка** для Modal, Sheet, Sidebar, страницы: **скролл на `Layout`**, шапка/футер опционально липкие.

### Состав

| Часть | Роль | Ключевые пропсы |
|-------|------|-----------------|
| `Layout` | Корень-scrollport (`overflow-y: auto`, flex-колонка) | `as`, `padding` (`sm` 12px, `md` 20px, `lg` 28px), `gap` (12 / 16 / 24px), `scrollRef` |
| `Layout.Header` | Шапка | `sticky`, `variant` (`primary` \| `tinted` \| `secondary`), `as="header"` |
| `Layout.Content` | Середина (без собственного overflow) | `as` |
| `Layout.Footer` | Низ с действиями | `sticky`, `variant`, `align` (`start` \| `center` \| `end` \| `between`), `as="footer"` |

`sticky` — элемент остаётся у края при скролле **`Layout`**. Без `sticky` Header/Footer уезжают вместе с контентом.

`scrollRef` ссылается на корневой scrollport. Тот же узел доступен через `LayoutScrollContext`: `VirtualList` без собственной `height`, `scrollElement` и `useWindowScroll` использует его напрямую, без поиска скроллящегося предка в DOM.

`variant` вместе со `sticky` красит шапку, когда скролл ушёл от верха, и подвал, пока список не докручен до низа. Без `variant` фон не появляется.

`gap` делится пополам. Нижнее поле `Layout.Header` и верхнее поле `Layout.Footer` — половина `gap`, вторая половина остаётся зазором между секциями. Сверху и по бокам остаётся `padding`.

`<form>` прямым ребёнком `Layout` может оборачивать секции `Layout.Header` / `Layout.Content` / `Layout.Footer` (типовой submit из `Modal.Footer`): форма становится продолжением колонки, отступы `padding`, `gap` и `sticky` сохраняются.

**`Header`** внутри `Layout.Header`: черта вкладок на всю ширину панели и совпадает с нижним краем шапки. До контента остаётся полный `gap`, фон липкой шапки под черту не заходит.

### Пример (sticky chrome)

```tsx
<Layout>
  <Layout.Header sticky>
    <Flex justify="between" align="center">
      <Title level={2}>Настройки</Title>
      <Button variant="ghost" iconOnly aria-label="Закрыть" prefix={<IconCross />} />
    </Flex>
  </Layout.Header>
  <Layout.Content>
    <Flex direction="column" gap="md">
      {/* поля */}
    </Flex>
  </Layout.Content>
  <Layout.Footer sticky>
    <Flex justify="between" align="center">
      <Button variant="secondary">Отмена</Button>
      <Button variant="primary">Сохранить</Button>
    </Flex>
  </Layout.Footer>
</Layout>
```

### Состав объекта

На `Layout` висят только `Layout.Header`, `Layout.Content` и `Layout.Footer`.

Части доступны только через compound: `Layout.Header`, `Layout.Content`, `Layout.Footer`. Отдельные значения `LayoutRoot` / `LayoutHeader` / `LayoutContent` / `LayoutFooter` из главного барреля удалены (0.0.21); типы пропсов остаются публичными.

---

## Grid и Container

`Grid` — колонки и auto-fit/auto-fill; `GridItem` задаёт `span`. Для dashboard-сеток используйте `columns` и `gap` у `Grid`, а не ручной `grid-template-columns`.

`Container` — контентная колонка: `size` (`sm` 640 / `md` 768 / `lg` 960 / `xl` 1200 / `full`), `padded` (горизонтальные отступы, по умолчанию `true`) и `verticalPadding` для страницы: `<Container verticalPadding>{content}</Container>`.

```tsx
<Container verticalPadding size="lg">
  <Flex direction="column" gap="md">
    <Title level={1}>Заказы</Title>
    <Grid columns={3} gap="md">
      {/* карточки */}
    </Grid>
  </Flex>
</Container>
```

---

## Типичные композиции

### Тулбар страницы

```tsx
<Flex direction="column" gap="lg">
  <Flex justify="between" align="center">
    <Text as="h1">Команда</Text>
    <Button variant="primary">Пригласить</Button>
  </Flex>
  <Flex gap="sm" align="center" role="group" aria-label="Фильтры">
    <Flex.Item grow>
      <SearchField label="Поиск" width="full" />
    </Flex.Item>
    <Flex gap="sm" align="center" width="auto">
      <Chip selected>Все</Chip>
      <Chip>Активные</Chip>
    </Flex>
  </Flex>
</Flex>
```

### Форма с секциями

```tsx
<Flex direction="column" gap="lg">
  <Flex direction="column" gap="sm">
    <Title level={2}>Профиль</Title>
    <TextField label="Имя" width="full" />
  </Flex>
  <Separator />
  <Flex justify="between" align="center">
    <Button variant="secondary">Отмена</Button>
    <Button variant="primary">Сохранить</Button>
  </Flex>
</Flex>
```

---

## Частые ошибки

| Ошибка | Как правильно |
|--------|----------------|
| `div` + `display: flex` + px `gap` | **Flex** с токенным `gap` |
| `Flex` с `width="auto"` для формы | `direction="column"` и `width="full"` (по умолчанию) |
| Вкладывать `Flex.Item` в каждого ребёнка | Только где нужны `grow` / `shrink` |
| `gap` в px для ритма секций | Токен `xs`…`xl` или число для точечного случая |
| Путать `Layout` и `TextField` | `Layout` — панель UI; `TextField` — оболочка поля ввода |
