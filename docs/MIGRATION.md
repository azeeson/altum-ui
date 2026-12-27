# Миграция

Пакет в `0.x`: ломающие изменения выходят в минорной версии и описываются здесь. Патчи — только исправления.

## 0.0.21 (переход с 0.0.20)

`0.0.21` — ломающий минорный релиз. Текущая версия — `0.0.20`.

Порядок перехода:

1. Обновите `altum` до `0.0.21` и обновите lock-файл.
2. Замените `variant` у кнопочных и статусных компонентов на `tone` × `appearance`; уберите удалённые компоненты и compound-импорты.
3. Переведите события на `onChangeValue`, триггеры поповеров — на render-prop, `Link` — на `as`.
4. Обновите свои CSS-переопределения: токены и `@layer`, если вы их используете.
5. Запустите `npm run typecheck` и поищите в проекте удалённые имена из этой таблицы.

### `tone × appearance` вместо `variant`

`variant` удалён из `Button`, `ButtonIcon`, `ButtonGroup`, `Alert`, `Badge`, `Chip`, `Item`, `PopupSwitch`. Вместо него — независимые `tone` (`neutral`, `brand`, `success`, `info`, `warning`, `danger`) и `appearance` (`solid`, `soft`, `outline`, `ghost`).

Для `Button`, `ButtonIcon` и `ButtonGroup`:

| Было | Стало (`tone` / `appearance`) |
| --- | --- |
| `variant="primary"` | `brand` / `solid` (дефолт `Button` и `ButtonIcon`) |
| `variant="tinted"` | `brand` / `soft` |
| `variant="secondary"` | `neutral` / `outline` (дефолт `ButtonGroup`) |
| `variant="ghost"` | `neutral` / `ghost` |
| `variant="danger"` | `danger` / `solid` |
| `variant="danger_tinted"` | `danger` / `soft` |
| `Button`/`ButtonIcon`: `variant="link"` | `<Link as="button">` |

Остальные компоненты:

| Было | Стало |
| --- | --- |
| `<Alert variant="info" \| "success" \| "warning">` | `<Alert tone="info" \| "success" \| "warning">` |
| `<Alert variant="error">` | `<Alert tone="danger">` |
| `<Chip variant="tinted">` | `<Chip tone="brand" appearance="soft">`; `error` → `danger` |
| `<Chip variant="secondary">` | `<Chip tone="neutral" appearance="soft">`; `primary`/`tinted` → `brand` + `soft`, остальные — соответствующий `tone` + `soft` |
| `<Chip mode="toggle">` | `<Chip selected={...}>`; `mode` теперь только `chip` \| `tag` |
| `<Badge variant="error">` | `<Badge tone="danger">`; `primary` → `brand`, `secondary` → `neutral`, остальные — соответствующий `tone` + `soft` по умолчанию |
| `<Item variant="outlined">` | `<Item tone="neutral" appearance="outline">`; `tinted` → `brand` + `soft`, `ghost`/`plain` → `neutral` + `ghost`, `secondary`/`muted`/`glass`/`overlay`/`elevated`/`floating` → `neutral` + `soft` |
| `<PopupSwitch variant="ghost">` | `<PopupSwitch tone="neutral" appearance="ghost">`; `secondary` → `neutral` + `outline`, `tinted` → `brand` + `soft`, дефолт — `neutral` + `outline` |
| `ConfirmDialog.secondaryAction={{variant: ...}}` | `tone` + `appearance`; `ConfirmDialog` получил `tone="danger" \| "brand"` |

Удалены типы `ButtonVariant`, `ButtonGroupVariant`, `AlertVariant`, `BadgeVariant`, `ChipVariant`, `ItemVariant`, `PopupSwitchVariant`. Используйте `*Tone` / `*Appearance` или общие `AltumTone` / `AltumAppearance`.

- `Button`/`ButtonIcon`: литерал `iconOnly` требует `aria-label` на уровне типов; `ButtonIcon` — всегда.
- `ButtonGroup`: проп `readOnly` удалён. Для выбора значения используйте `SegmentedControl` или `RadioGroup`.
- `ChipGroup`: проп `mode` удалён; `Chip` оставляет `mode="chip" | "tag"` только для формы.
- `Item`: `onClick` срабатывает только при `interactive`; без него строка статична. `Item` больше не рендерит `Box` и не использует `::after`.

### Удалённые компоненты и замены

| Было | Стало |
| --- | --- |
| `Stack` | `Flex direction="column"` |
| `Inline` | `Flex align="center" width="auto"` |
| `Split` | `Flex justify="between" align="center"` |
| `ControlRow` | `Flex gap="sm" align="center" role="group"` |
| `LayoutItem` / `ControlRow.Item` | `Flex.Item` (`grow`, `shrink`) |
| `Gap` | `gap` у `Flex` или CSS `gap: var(--altum-g-space-*)` |
| `Page` | `Container verticalPadding` |
| `ScrollArea` | `div` с `overflow: auto`, `maxHeight` и тонким скроллбаром |
| `SuggestField` | `AutocompleteField allowCustom={false}` |
| `CalendarBoard` и его типы/хуки | Прямого аналога нет: `Calendar`/`DayStripCalendar` для выбора дат, недельный и дневной планировщик — своя композиция на `Grid`/`Flex` |
| `Type` | Словарь пресетов `TYPE` |
| `HeaderRoot`, `HeaderTitle`, `HeaderSubtitle`, `HeaderTabs` | `Header.Title`, `Header.Subtitle`, `Header.Tabs` |
| `LayoutRoot`, `LayoutHeader`, `LayoutContent`, `LayoutFooter` | `Layout.Header`, `Layout.Content`, `Layout.Footer` |
| `Overflow.Item` | `Overflow items={[{label, onSelect}]}` |

`Flex` по умолчанию `direction="row"`, `gap="md"`, `align="stretch"`, `justify="start"`, `width="full"`, `wrap` включён. Для кластера чипов нужен `width="auto"`; для `Split` — `justify="between"`.

```tsx
<Flex direction="column" gap="lg">
  <Flex justify="between" align="center">
    <Title {...TYPE.section}>Команда</Title>
    <Button>Пригласить</Button>
  </Flex>
  <Flex gap="sm" align="center" role="group" aria-label="Фильтры">
    <Flex.Item grow><SearchField label="Поиск" width="full" /></Flex.Item>
    <Button tone="neutral" appearance="outline">Сброс</Button>
  </Flex>
</Flex>
```

`Type` заменён словарём: заголовочные роли `page`, `modal`, `section`, `card` передаются в `Title`, остальные — в `Text`.

```tsx
- <Type type="page">Настройки</Type>
+ <Title {...TYPE.page}>Настройки</Title>
- <Type type="lead">Профиль и доступ.</Type>
+ <Text {...TYPE.lead}>Профиль и доступ.</Text>
```

### Card, Tabs, Accordion и остальные пропсы

`Card` больше не принимает `header`, `media`, `actions`: контент этих слотов переносится в `Card.Header`, `Card.Media`, `Card.Footer`; тело — в `Card.Body`. `loading` принимает `"spinner"` (или прежний `true`) и `"skeleton"`; добавлены `fallback` и `overlay`. `hoverable` оставлен deprecated, `radius` по умолчанию стал `md`.

```tsx
- <Card header={<Header />} actions={<Footer />} loading>
+ <Card loading="spinner">
+   <Card.Header><Header /></Card.Header>
+   <Card.Body>{content}</Card.Body>
+   <Card.Footer><Footer /></Card.Footer>
+ </Card>
```

- **`Tabs`:** `Tabs.Panel` больше не принимает `tabsRef`. Панели вкладывайте в `<Tabs items={...}>` либо кладите рядом внутри `<Tabs.Root>` (состояние — через `value`/`defaultValue`/`onChangeValue`); на списке внутри `Root` не дублируйте `value`/`onChangeValue`.
- **`Accordion`:** `headingLevel` теперь число `1…6` (было `"h2"…"h6"`).
- **`Box`:** `borderStyle` и тип `BoxBorderStyle` удалены.
- **`Listbox`:** `filterMode` и `onFilterChange` удалены; фильтрация задаётся `filterQuery` + `filterFn`, счётчик совпадений считайте по своим отфильтрованным опциям.
- **Виртуализация:** у `Listbox` и `Table` проп `virtualized` заменён на `useVirtualizer`, у `SortableList` — `virtualThreshold` на `useVirtualizer` (хук из `altum/hooks`). У `VirtualList` удалены `scrollMetrics`, `scrollMetricsStore`, `onRangeChangeOptions` и типы `VirtualScrollMetrics`, `VirtualScrollMetricsStore`, `VirtualListOnRangeChangeOptions`.
- **`SegmentedControl`:** варианты `pill`/`plain`/`ghost` удалены; `pill` заменяйте на `secondary`, прямой замены для `plain`/`ghost` нет. `width` по умолчанию `auto` (для прежнего растяжения — `width="full"`).
- **`Spinner`:** варианты `pulse` и `typing` удалены; для точек используйте `variant="dots"`.
- **`TextareaField`:** `autoResize` по умолчанию теперь `false`; чтобы сохранить прежний рост, передайте `autoResize`.
- **`ConfirmDialog`:** `secondaryAction.variant` удалён (используйте `tone`/`appearance`), `size` по умолчанию стал `sm`.
- **`Sidebar`:** `onChange` переименован в `onChangeValue`; для нескольких `Sidebar` и внешнего `MobileTrigger` состояние (`value`, `collapsed`, `mobileOpen`, ...) задавайте на `Sidebar.Provider` — вложенный `Sidebar` его больше не перекрывает.

### События и управляемое состояние

Семантический `onChange(value)` переименован в `onChangeValue(value)`; `onChange` теперь нативное событие.

| Компоненты | Новый контракт |
| --- | --- |
| `Select`, `MultiSelect`, `Tabs`, `SegmentedControl`, `PopupSwitch`, `Calendar`, `DayStripCalendar`, `ColorSwatchGroup`, `WheelTimePicker`, `Sidebar` | только `onChangeValue(value)` |
| `DateField`, `DateRangeField`, `TimeField`, `NumberField`, `MaskedField`, `AutocompleteField`, `PinInput`, `Rating`, `Slider`, `UploadZone` | `onChange(event)` — нативное событие; `onChangeValue(value)` — значение |
| `Checkbox`, `Switch`, `Radio` | `onCheckedChange` заменён на `onChangeValue(checked)`; `onChange` — нативное событие |
| `CheckboxGroup`, `RadioGroup` | прежний `onChange(values)` — теперь `onChangeValue(values)`; `onChange` — нативное событие |

```tsx
- <Checkbox checked={on} onCheckedChange={setOn} />
+ <Checkbox checked={on} onChangeValue={setOn} />

- <Select value={city} options={cities} onChange={setCity} />
+ <Select value={city} options={cities} onChangeValue={setCity} />

- <NumberField value={amount} onChange={setAmount} />
+ <NumberField value={amount} onChangeValue={setAmount} />
```

- **`Select`:** `SelectProps<Mode>` выводит тип `value`/`defaultValue`/`onChangeValue` из `selectionMode`: `single` → `string`, `multiple` и `path` → `string[]`; уберите ручные касты и для generic-обёрток указывайте режим явно (`SelectProps<'multiple'>`). Ширина по умолчанию — `full` (`width="md"` возвращает прежний потолок).
- **`DateField` и `MultiSelect`:** `width` по умолчанию тоже стал `full`.
- **`Popover`:** `onToggle` заменён на `onOpenChange(open)`; закрытие `Modal`/`Sheet` по-прежнему приходит одним `onOpenChange(false)`.
- **`Steps.currentStep` → `Steps.value`**, **`Timeline.currentId` → `Timeline.value`**, **`Pagination.currentPage` → `Pagination.page`**, **`Tooltip.defaultOpen`** удалён (для принудительного показа используйте `open`).
- **`FormSection.Group.Action`:** `statusTone` → `tone`; тип `FormSectionActionStatusTone` удалён, используйте публичный `Tone`.
- **`required()` / `fieldRules({required})`:** строка из пробелов теперь считается пустой; для старой проверки `required(message, {trim: false})`, у `fieldRules` сделайте собственную проверку.
- **`Dropdown`/`Select`:** отдельной div-обёртки нет. У `Dropdown` `className`, `panelClassName` и `rootRef` относятся к панели, `style`/`data-*` не пробрасываются (используйте `boxProps`). У `Select` `className` и `colSpan` относятся к полю, `popupClassName` — к панели; `rootRef` указывает на панель, корень поля — `inputProps.rootRef`.
- **`Slider`:** ползунки — нативные `<input type="range">`; `onChangeValue` вызывается на каждом изменении (drag, клик, клавиатура), а не только на отпускании; `readOnly` — `aria-readonly` + блокировка клавиш, без нативного `readonly`.
- **`Overlay`:** scroll-lock теперь только CSS `:root:has(dialog:modal)` + `scrollbar-gutter: stable`; не меняйте `html.style.overflow`/`body.style.paddingRight` вручную.
- **`Modal`/`Sheet`:** держите слой смонтированным и закрывайте через `open={false}`; `{open && <Modal>}` не поддерживается для exit-transition. Содержимое modal перемонтируется при каждом открытии, локальное состояние внутри сбрасывается.
- **`Tooltip`:** стрелка удалена; триггер — render-prop, `defaultOpen` удалён.
- **`ActionList`:** `onAction` теперь вызывается до `item.onSelect`.

### Триггеры, `Link` и `Overflow`

`Popover`, `Dropdown`, `Menu`, `Popconfirm`, `Tooltip` принимают триггер только как render-prop `(props, ref) => …`. `mergeSlotProps` удалён из `altum/utils`; `EnrichedThroughChild` и `WithEnrichedChildren` удалены.

```tsx
- <Popover trigger={<Button>Открыть</Button>}>…</Popover>
+ <Popover trigger={(props, ref) => <Button {...props} rootRef={ref}>Открыть</Button>}>…</Popover>

- <Menu trigger={<ButtonIcon aria-label="Меню" icon={<IconMenu />} />} items={items} />
+ <Menu
+   trigger={(props, ref) => <ButtonIcon {...props} rootRef={ref} aria-label="Меню" icon={<IconMenu />} />}
+   items={items}
+ />

- <Tooltip content="Сохранить"><Button>Сохранить</Button></Tooltip>
+ <Tooltip content="Сохранить">
+   {(props, ref) => <Button {...props} rootRef={ref}>Сохранить</Button>}
+ </Tooltip>
```

`Menu` с `trigger="context"` по-прежнему не требует render-prop: область контекстного меню задаётся `children`.

`Link` больше не клонирует единственного ребёнка. Корень задаётся полиморфным `as`, его пропсы (`to`, `href`, `onClick`, ...) пробрасываются как есть; `Button as="a"` не меняется.

```tsx
- <Link><RouterLink to="/docs">Документация</RouterLink></Link>
+ <Link as={RouterLink} to="/docs">Документация</Link>
```

`Overflow.Item` удалён: действия задаются `items`, а при `longPress` + `items` `children` — контент строки, открывающей меню.

```tsx
- <Overflow>
-   <Overflow.Item label="Изменить" onSelect={edit} />
- </Overflow>
+ <Overflow items={[{label: 'Изменить', onSelect: edit}]} />
```

### Типы, входы и утилиты

- **`altum/locales`:** чистый вход без client-хуков. `useLocale` / `useT` импортируйте из `altum`; словари, `translate`, `deepMergeMessages` остаются в `altum/locales`.
- **`altum/hooks`:** удалены `useIsSidebarLarge`, `useIsSidebarMedium`, `SIDEBAR_LARGE_MEDIA_QUERY`, `SIDEBAR_MEDIUM_MEDIA_QUERY`; используйте `useMediaQuery`. Добавлены `useVirtualizer` и `useFormSummary` с типами.
- **`altum/utils`:** удалены `mergeSlotProps`, `SurfaceVariant`, `EnrichedThroughChild`, `WithEnrichedChildren`.
- **`Text.as`:** закрытый union `TextAs`; произвольный `ElementType` больше не принимается. Полиморфными остаются `Link.as` и `Flex.as`.
- **`FileStatus`:** единый статус `idle | uploading | done | error`; `AttachmentStatus` и `FileListItemStatus` оставлены deprecated-алиасами.
- **`Header`/`Layout`:** значения слотов (`HeaderRoot`, `LayoutRoot` и т.п.) удалены из главного барреля, типы пропсов остаются.
- **`useTheme` / `ThemeProvider`:** добавлены `labelPosition`, `density` и `shape`; `ThemeProvider` выставляет `data-focus-modality`, `data-label-position`, `data-density`, `data-shape`.

### CSS, токены и браузеры

CSS библиотеки теперь лежит в слоях в порядке `altum.reset → altum.tokens → altum.base → altum.recipes → altum.components → altum.overrides`. Свои правила без `@layer` имеют приоритет над библиотечными; если используете слои, размещайте свои после `altum.overrides`. Токены — единственный источник `src/tokens/tokens.ts`; `src/styles/tokens.css` и `src/tokens/tokenNames.ts` генерируются командами `npm run build:tokens` / `npm run build:tokens:check`, вручную их не правьте.

Удалены старые color-состояния и алиасы (`--altum-g-color-*`, `--altum-color-button-*`, `--altum-color-chip-*`, `--altum-color-control-*`, `--altum-color-field-*`, `--altum-color-link-*` старого набора, `--altum-color-panel-*`, `--altum-color-segmented-*`, `--altum-color-selection-*`, `--altum-color-type-*`, `--altum-color-status-*-strong` и др.). Переопределяйте семантические `--altum-color-*` или публичные `--altum-[component]-*`; `--_bg`/`--_fg`/`--_bd`/`--_tone` — внутренний контракт.

| Было | Стало |
| --- | --- |
| `--altum-scrim` | `--altum-overlay-scrim` |
| `--altum-color-input-border-focus` | `--altum-color-focus-border` |
| `--altum-color-input-text`, `--altum-color-field-text`, `--altum-color-type` | `--altum-color-text` |
| `--altum-color-input-bg`, `--altum-color-field-bg` | `--altum-color-surface`; внутри overlay — `--altum-color-surface-field-elevated` |
| `--altum-color-field-border` | `--altum-color-input-border` |
| `--altum-color-panel-bg`, `--altum-color-dropdown-bg` | `--altum-color-surface`, `--altum-color-surface-elevated` |
| `--altum-color-panel-border` | `--altum-color-border` |
| `--altum-color-option-hover`, `--altum-color-panel-bg-hover` | `--altum-color-surface-hover` |
| `--altum-color-link-color`, `--altum-color-link-danger` | `--altum-color-link`, `--altum-color-status-error-fg` |
| `--altum-color-status-*-strong` | `--altum-color-status-*-fg` |
| `--altum-g-color-*` (палитра) | семантические `--altum-color-*` или свои примитивы |

Без замены, в частности, удалены `--altum-control-height-xs`, `--altum-g-space-12/16`, `--altum-g-font-size-3xs` (используйте `2xs`), `--altum-g-font-size-md`, `--altum-shadow-brand`, `--altum-color-status-warning-ctrl` (используйте `--altum-color-status-warning-fg`), `--altum-dialog-max-height`, `--altum-pagination-active-bar`, `--altum-notification-stack-front`, `--altum-sortable-shadow-dragging`. Полный перечень и актуальные значения — в [THEMING.md](./THEMING.md).

Новая геометрия по умолчанию: контролы `sm/md/lg` — `32/36/42px` (было `36/40/48`), `Spinner` default/sm/lg — `16/14/20px` (было `24/16/40`), `Badge` `sm/md` — `18/20px` (было `16/18`) и добавлен `lg`; `Badge.max` по умолчанию `99` вместо `9`.

Минимальные браузеры: **Chrome/Edge 125+, Safari 26+, Firefox 148+**. Пакет использует `light-dark()`, `color-mix()`, CSS Anchor Positioning, Popover API и `@starting-style` без полифилов.

### Осталось deprecated

`FormMessage.variant`, `Progress.variant`, `Notification.variant`, `StatBadge.variant`, `Link.status`, `ConfirmDialog.status`, `Popconfirm.status`, `Card.hoverable`, `FormSection.flush`, `FileList.Item.itemRef`, `AttachmentStatus`, `FileListItemStatus` пока принимаются как deprecated-алиасы; на них миграция не обязательна.
