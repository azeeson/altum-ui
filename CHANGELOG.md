# Changelog

Все заметные изменения в **altum**.

Формат основан на [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/).

---

## [0.0.21] — 2026-12-27

Полная таблица миграции с `0.0.20` — [MIGRATION.md](docs/MIGRATION.md).

### Несовместимые изменения

- **`tone × appearance` вместо `variant`.** У `Button`, `ButtonIcon`, `ButtonGroup`, `PopupSwitch`, `Badge`, `Chip`, `Alert`, `Item` удалён `variant`; вместо него независимые `tone` (`neutral` / `brand` / `success` / `info` / `warning` / `danger`) и `appearance` (`solid` / `soft` / `outline` / `ghost`). `Button`/`ButtonIcon` по умолчанию `brand` + `solid`, `ButtonGroup`/`PopupSwitch` — `neutral` + `outline`, `Badge` — `danger` + `soft`, `Chip` — `neutral` + `soft`, `Item` — `neutral` + `ghost`. `Button variant="link"` заменён на `<Link as="button">`. Удалены типы `ButtonVariant`, `ButtonGroupVariant`, `AlertVariant`, `BadgeVariant`, `ChipVariant`, `ItemVariant`, `PopupSwitchVariant`; новые типы — `*Tone` / `*Appearance`, `AltumTone`, `AltumAppearance`.
- **События изменения.** `onChange(value)` переименован в `onChangeValue(value)`, а `onChange` теперь означает нативное событие: у `Checkbox`/`Switch`/`Radio`, групп, полей с нативным input, `PinInput`, `Rating`, `Slider` и `UploadZone`; у составных `Select`/`MultiSelect`/`Tabs`/`SegmentedControl`/`PopupSwitch`/`Calendar`/`DayStripCalendar`/`ColorSwatchGroup`/`WheelTimePicker`/`Sidebar` остаётся только `onChangeValue`. `Checkbox`/`Switch`/`Radio` заменили `onCheckedChange` на `onChangeValue(checked)`.
- **`Button` и `ButtonIcon`.** Литерал `iconOnly` требует `aria-label` на уровне типов; `ButtonIcon` — всегда.
- **`ButtonGroup`.** Проп `readOnly` удалён; для выбора значения используйте `SegmentedControl` или `RadioGroup`.
- **`Item`.** `onClick` срабатывает только при `interactive`; без него строка статична. `Item` больше не рендерит `Box` и не использует `::after`.
- **`Card`.** `loading` принимает `"spinner"` (прежний `true` сохранён) и `"skeleton"`; добавлены `fallback` и `overlay`. `hoverable` оставлен deprecated; интерактивность — `onClick` / `href`.
- **`Tabs`.** `Tabs.Panel` больше не принимает `tabsRef`; панели вкладывайте в `<Tabs items={...}>` или размещайте рядом внутри `<Tabs.Root>`.
- **`Accordion`.** `headingLevel` теперь число `1…6` вместо `"h2"…"h6"`.
- **`Popover`, `Dropdown`, `Menu`, `Popconfirm`, `Tooltip`.** Триггер теперь только render-prop `(props, ref) => …`; `Popover` заменил `onToggle` на `onOpenChange(open)`, `Tooltip.defaultOpen` удалён.
- **`Link`.** Единственный ребёнок больше не клонируется; корень задаётся полиморфным `as` и получает пропсы напрямую (`<Link as={RouterLink} to="...">`).
- **`Select`.** `SelectProps<Mode>` выводит `value`/`defaultValue`/`onChangeValue` из `selectionMode`: `single` → `string`, `multiple` и `path` → `string[]`; ручные касты уберите. `className` и `colSpan` относятся к полю, `popupClassName` — к панели; `rootRef` указывает на панель.
- **`Dropdown` и `Select`.** Отдельной div-обёртки вокруг поля или триггера нет: у `Dropdown` `className`, `panelClassName` и `rootRef` относятся к панели, `style`/`data-*` не пробрасываются; для поверхности панели используйте `boxProps`.
- **`DateField`, `MultiSelect`, `Select`.** Ширина по умолчанию — `full`; для прежнего ограничения передайте `width="md"`.
- **`SegmentedControl`.** `width` по умолчанию — `auto` (для растяжения — `width="full"`). Удалены варианты `pill`, `plain` и `ghost`; `pill` заменяйте на `secondary`, прямой замены для `plain`/`ghost` нет.
- **`TextareaField`.** `autoResize` по умолчанию теперь `false`; чтобы сохранить прежний рост, передайте `autoResize`.
- **`Sidebar`.** Состояние нескольких `Sidebar` и внешнего `MobileTrigger` задаётся на `Sidebar.Provider`; вложенный `Sidebar` больше не перекрывает состояние провайдера.
- **`Modal` и `Sheet`.** Содержимое modal перемонтируется при каждом открытии, локальное состояние внутри сбрасывается. Держите слой смонтированным и закрывайте через `open={false}`; условный `{open && <Modal>}` не поддерживается для exit-transition.
- **`Overlay`.** Scroll-lock теперь только CSS `:root:has(dialog:modal)` + `scrollbar-gutter: stable`; не управляйте `html.style.overflow` и `body.style.paddingRight` вручную.
- **`required()` и `fieldRules({required})`.** Строка из одних пробелов теперь считается пустой; для старой проверки `required(message, {trim: false})`.
- **`Text.as`.** Закрытый union `TextAs` вместо произвольного `ElementType`; полиморфными остаются `Link.as` и `Flex.as`.
- **`altum/locales`.** Вход стал чистым (без client-хуков): `useLocale` и `useT` импортируйте из `altum`, словари и `translate` — из `altum/locales`.
- **CSS-слои и токены.** Стили идут в слоях `altum.reset → altum.tokens → altum.base → altum.recipes → altum.components → altum.overrides`. Свои правила без `@layer` имеют приоритет; если используете слои, размещайте их после `altum.overrides`. Удалены старые компонентные цветовые алиасы состояний и палитра `--altum-g-color-*`; переопределяйте семантические `--altum-color-*` или публичные `--altum-[component]-*`. Полный список удалённых токенов — в [THEMING.md](docs/THEMING.md).
- **Браузеры.** Минимум — Chrome/Edge 125+, Safari 26+, Firefox 148+. Используются `light-dark()`, `color-mix()`, CSS Anchor Positioning, Popover API и `@starting-style` без полифилов.
- **`ActionList` и `SwipeToAction`.** `ActionList.onAction` теперь вызывается до `item.onSelect`; callback действия `SwipeToAction` вызывается сразу после threshold или прямого клика, без ожидания анимации закрытия.

### Добавлено

- **`Collapse`** — управляемое раскрытие по `open` без собственного состояния и встроенного триггера; закрытый контент остаётся в DOM, но получает `inert` и `aria-hidden`.
- **`Popconfirm`** — подтверждение действия в `Popover`: `title`, `description`, `confirmLabel`/`cancelLabel`, `tone`, `onConfirm`/`onCancel`, `loading`, `open`/`defaultOpen`/`onOpenChange`.
- **`Flex` / `Flex.Item`** — единый публичный flex-примитив; `Container` получил `verticalPadding`.
- **`TYPE` и `TypePresetName`** — словарь ролей для `<Title {...TYPE.page}>` и `<Text {...TYPE.lead}>`; `Title` получил независимый `size`, `Text` — `caps`, `tabular`, `dateTime` и размеры `2xs`/`kpi`.
- **`Toast` / `ToastProvider` / `toast()`** — публичные алиасы `Notification` / `NotificationProvider` / `notify()` и типы `Toast*`.
- **`ThemeProvider`** — `labelPosition`, `density` (`compact`/`spacious`) и `shape` (`pill`); у полей, `FieldGroup` и `TextField` появился `labelPosition`, у полей — `variant="subtle"`, у `FieldLabel` — `required`.
- **`Tabs.Root`** — общее состояние списка и панелей в разных ветках; **`Sidebar.Provider`** — общее состояние нескольких сайдбаров и внешнего `MobileTrigger` (`mobileBreakpoint`).
- **`Layout`** — `scrollRef` на scrollport, `data-scrolled-top`/`data-scrolled-bottom` и публичный `LayoutScrollContext`.
- **`Card`** — слоты `Header` / `Body` / `Footer` / `Media`, `loading="skeleton"`, `fallback`, `overlay`, `href` / `target` / `rel` / `download`.
- **`useVirtualizer`** и типы `UseVirtualizerHook`, `UseVirtualizerOptions`, `VirtualizerInstance`, `VirtualizerRange` в `altum/hooks`; проп `useVirtualizer` у `Listbox`, `SortableList`, `Table`, `Select`.
- **`useFormSummary`** — итог ошибок и фокус на первом невалидном поле; у `handleSubmit` — второй колбэк `onInvalid(errors, values)`.
- **Состояния списков.** `loading`, `loadingRows`, `empty` у `VirtualList`, `Listbox`, `Select`, `ActionList`, `CommandPalette`; `Calendar.Provider.loading` показывает `Skeleton`.
- **`Select`, `Dropdown`, `Popover`** — управляемая видимость `open`; у `Dropdown` — `closeOnSelect` и `data-keep-open`, у `Popover` — `rootRef`.
- **`Modal`, `Sheet`, `Overlay`** — `initialFocusRef`, `scrollRef` у `Modal`/`Sheet`; у `Sheet.Header` — слоты `Title`/`Subtitle`.
- **`Button`** — `iconOnly`, `shape` (`default`/`square`/`circle`) и `bleed`; **`Item`** — `divider` и `bleed`; **`Chip`** — `preventBlur`, `showCheck`; **`Alert`** — `description`, `colSpan`; **`Avatar`** — `shape`, у `AvatarGroup` — `max`/`size`/`spacing`.
- **`SegmentedControl`** — `multiple`, `defaultValue`, `icon`/`iconOnly` у опций; **`PopupSwitch`** — `defaultValue`, `disabled` у опций, `label: ReactNode`; **`MultiSelect`** — `chipLayout`.
- **`Listbox`** — `autoHighlight`, `highlightOnHover`, `preventOptionMouseDown`, `bleed`; **`Table`** — `variant` и `Column.align`; **`GridColSpan`** и `colSpan` у полей, `Alert` и переключателей.
- **Поля и данные.** `TextField.highlighted`; `MaskedField` — слот `A` и `mono`; `DateRangeField` — пресеты периода; `TimeField` — `loop`/`compact`/`minuteStep`; `UploadZone` — `accept`/`inputLabel`; `RelativeTime` — точная дата в `Tooltip`.
- **`ColorSwatchGroup`** — `as="fieldset"`, `showCheckmark`, размеры `sm`/`md`/`lg`, безопасная hit-зона 44×44 px и поддержка любых CSS colors (включая `var()` и `color-mix()`).
- **`FormSection.Group.Row`** — `layout="inline" | "stacked"`; **`required()`** — опция `{trim?: boolean}`.
- **Типы и тональные пропсы.** `FileStatus` для статусов файлов, `Tone` для статусных тонов; `FormMessage.tone`, `Link.tone`, `ConfirmDialog.tone`/`confirmTone`/`confirmAppearance`, `Progress.tone`, `Notification.tone`, `StatBadge.tone`.
- **Токены.** Добавлены `--altum-color-focus-border`, `--altum-color-brand-fg`, `--altum-color-status-*-fg`, `--altum-color-segment-*`, `--altum-color-chart-1..6` и `chart-neutral`, `--altum-font-sans`/`--altum-font-mono`, `--altum-z-*`, `--altum-icon-*`, `--altum-bleed-*`, `--altum-radius-*`, токены геометрии контролов и `--altum-focus-gap-color`.
- **Доступность.** `prefers-contrast: more`, `forced-colors`, расширенные hit-зоны на coarse-указателях и hover-состояния под `@media (hover: hover)`.

### Изменено

- **Фокус.** `ThemeProvider` выставляет `data-focus-modality="pointer" | "keyboard"`: указатель даёт спокойную рамку и кольцо на полях, клавиатура — внешнее двойное кольцо; встроенный фильтр `CommandPalette`/`ActionList` остаётся без внешней рамки.
- **Оверлеи.** `Modal`, `Sheet` и `Overlay` получили спокойный фокус и scrim с `blur(2px)`, `ConfirmDialog` по умолчанию — `440px`, `Sheet` — скругление и ручку по умолчанию, `Notification` — доступный крестик на touch.
- **Визуальная система.** Приведены к общей палитре поверхностей и tint-формулам `Box`, `Card`, `Item`, `Chip`, `Badge`, `Alert`, `Notification`, `Bubble`, `Listbox`, `Table`, `Button`, `ButtonGroup` и поля; primary steel сохранён. `Badge dot` стал solid с cutout-кольцом, `ButtonGroup` подсвечивает отдельную кнопку, `FieldGroup` — общую рамку ряда.
- **Типографика.** Шкала текста — `2xs` 11px … `4xl` 32px, вес 700 убран из UI-контролов; `TYPE.page` — 26px, `TYPE.modal` — 18px, `TYPE.section` — 16px, `TYPE.card` — 15px; `Header.Title` — 26px, `Header.Subtitle` — 14px muted.
- **Геометрия.** `sm/md/lg` контролов — 32/36/42px, `Spinner` default/sm/lg — 16/14/20px, `Badge` `sm/md` — 18/20px и добавлен `lg` (22px), `Switch` — 32×18 / 40×22 / 48×26px, toggle-box — 16/18/20px, иконки контролов — 13/14/16px. `Badge.max` по умолчанию — `99`, `Card` — радиус `md`, `ConfirmDialog` — размер `sm`.
- **Поля.** `TextField` и наследники получили более спокойный hover/focus, `readonly`/`disabled` без dashed-рамки, error без цветной заливки, оптически выровненные аффиксы; `FieldGroup` использует общую рамку без нахлёста. `error` у полей и переключателей принимает `boolean | ReactNode` и выводит `FormMessage`.
- **Поля и списки.** `Select`, `Listbox` и `ActionList` используют общий поиск/highlight по актуальным отфильтрованным опциям; выбранная строка `Listbox` в single-режиме показывается фоном без галки, `showCheck` относится к multiple. `MultiSelect` получил компактную шкалу встроенных чипов.
- **`Tabs`.** Список выбирает первую доступную вкладку и использует нейтральный счётчик, `pill` визуально совпадает с `line`.
- **`Table`.** Числовые колонки выравниваются по `end`, `Column.align` задаёт выравнивание явно; sticky-тени появляются только при горизонтальном скролле, overflow-scrollport получает клавиатурный доступ и touch-подсказку.
- **`Calendar`** — непрерывная range-лента, корректные средние дни и hover/selected; **`DateRangeField`** — корректные ошибки split-режима; **`TimeField`** показывает ошибку диапазона вместо молчаливого отката.
- **`Tooltip`** скрывается при открытом `Popover`/`Dropdown`, в тёмной теме использует тёмный пузырь, больше не рисует стрелку и не теряет host/trigger при `disabled` или пустом `content`.
- **`Slider`.** Ползунки — нативные `<input type="range">`; `onChangeValue` вызывается на каждом изменении (drag, клик, клавиатура), `onChange` — нативное событие, `readOnly` работает через `aria-readonly` и блокировку range-клавиш.
- **`Button`/`Chip`/`Listbox`/`Sidebar`.** `Button` при `iconOnly` + `loading` оставляет только спиннер; `Chip` корректно разделяет клик по телу и удалению; `Listbox` в single-режиме не рисует галку; `Sidebar.Item` закрывает мобильный `Sheet`.
- **Устаревшие алиасы сохранены:** `FormMessage.variant`, `Progress.variant`, `Notification.variant`, `StatBadge.variant`, `Link.status`, `ConfirmDialog.status`, `Popconfirm.status`, `Card.hoverable`, `FormSection.flush`, `FileList.Item.itemRef`, `AttachmentStatus`, `FileListItemStatus`.

### Удалено

- **Компоненты:** `CalendarBoard` (вместе с типами и хуками; для выбора дат — `Calendar`/`DayStripCalendar`), `Type` → `TYPE`, `SuggestField` → `AutocompleteField allowCustom={false}`, `Gap` → `gap`, `Stack`/`Inline`/`Split`/`ControlRow`/`LayoutItem` → `Flex`/`Flex.Item`, `Page` → `Container verticalPadding`, `ScrollArea` → `div` с `overflow: auto`.
- **Значения слотов:** `HeaderRoot`, `HeaderTitle`, `HeaderSubtitle`, `HeaderTabs`, `LayoutRoot`, `LayoutHeader`, `LayoutContent`, `LayoutFooter` из главного барреля; используйте compound-форму.
- **Пропсы:** `Card.header`/`media`/`actions` → `Card.Header`/`Media`/`Body`/`Footer`; `Tabs.Panel.tabsRef` → `Tabs.Root` или вложенные панели; `Chip.mode="toggle"` → `selected`, `ChipGroup.mode` удалён; `Box.borderStyle`; `ButtonGroup.readOnly` → `SegmentedControl`/`RadioGroup`; `ConfirmDialog.secondaryAction.variant` → `tone`/`appearance`; `Tooltip.defaultOpen` → `open`; `Overflow.Item` → `Overflow.items`; `Listbox.filterMode`/`onFilterChange` → `filterQuery`/`filterFn`; `virtualized` у `Listbox`/`Table` и `virtualThreshold` у `SortableList` → `useVirtualizer`; `VirtualList.scrollMetrics`/`scrollMetricsStore`/`onRangeChangeOptions`; `Spinner` `pulse`/`typing` → `dots`; `SegmentedControl` `pill`/`plain`/`ghost` → `secondary` (для `pill`); `Steps.currentStep` → `value`, `Timeline.currentId` → `value`, `Pagination.currentPage` → `page`, `FormSection.statusTone` → `tone`.
- **Типы:** `SurfaceVariant`, `BoxBorderStyle`, `FormSectionActionStatusTone`, `TypeProps`, `TypeName`, `VirtualScrollMetrics`, `VirtualScrollMetricsStore`, `VirtualListOnRangeChangeOptions`, старые `*Variant`-типы кнопочных и статусных компонентов.
- **Хуки:** `useIsSidebarLarge`, `useIsSidebarMedium`, `SIDEBAR_LARGE_MEDIA_QUERY`, `SIDEBAR_MEDIUM_MEDIA_QUERY`, `useCalendarBoardContext`, `useCalendarBoardTaskHover`.
- **Токены:** `--altum-scrim` → `--altum-overlay-scrim`, `--altum-g-color-*`, старые `--altum-color-button-*`, `--altum-color-chip-*`, `--altum-color-control-*`, `--altum-color-field-*`, `--altum-color-panel-*`, `--altum-color-segmented-*`, `--altum-color-selection-*`, `--altum-color-type-*`, `--altum-color-status-*-strong`; `--altum-scrim` и `--altum-color-input-border-focus` заменены на `--altum-overlay-scrim` и `--altum-color-focus-border`.

### Исправлено

- **`DonutChart`** больше не теряет нулевые сегменты и корректно замыкает кольцо из одного сегмента; **`LineChart`** снова показывает точки первой серии под курсором.
- **`Calendar`** снова рисует диапазон непрерывной лентой, а `Card` загрузка использует приглушение контента и спиннер без вуали.
- **`TextField`**, **`NumberField`** и **`PasswordField`** сохраняют uncontrolled `defaultValue`, корректно работают с autofill/очисткой и показывают поднятый лейбл; `NumberField` шагает через `stepDown()`.
- **`Select`**, **`DateField`**, **`TimeField`** и общие панели выровнены по тексту и шеврону; всплывающая панель не перекрывает ошибку поля.
- **`PopupSwitch`** не меняет ширину при `width="options"`, корректно возвращает `aria-expanded` и выравнивает выбранный пункт до первой отрисовки.
- **`WheelTimePicker`** не откатывает scroll и не публикует `onChangeValue` при программном центрировании; пользовательский скролл, клик и клавиатура обновляют значение.
- **`Table`** корректно прокручивает страницу колесом без собственного overflow, восстанавливает sticky header и доступен с клавиатуры при горизонтальном overflow.
- **`Tooltip`**, **`Popover`**, **`Dropdown`** и **`Overflow`** корректно работают с вложенными слоями, произвольными `mobileTitle` и ARIA-именами; `Overflow.Item` с inline `style` пересчитывает ширину.
- **`TextField`**, **`Select`**, **`MultiSelect`** и **`Checkbox`**/**`Switch`**/**`Radio`** получили корректные accessible name, `aria-describedby`, disabled/read-only/error и `name` для формы.
- **`useForm` и `useFormProvider`** не теряют последовательные `setValue`/`setValues`/`reset` в одном тике; `reset(next)` обновляет baseline атомарно.

## [0.0.20] — 2026-11-30

**Несовместимо.** **`Switch`**: `onChange` — native event, boolean — `onCheckedChange`. У панелей из `align` убраны `left` / `right`, footer `space-between` заменён на `between`, у **`FormSection.Row`** `align="top"` стал `start`. Сняты `ICON_PATHS` / `IconName`, алиасы gap/align и пропсы **`ButtonGroup`** `pill`, **`Tooltip`** `wrap`, **`Tabs.Panel`** `forceMount`, **`NotificationViewport`** `stackDepth`. Выравнивание лейаута — `FlexAlign` / `FlexJustify`.

**Сборка.** Общий CSS одним `adoptedStyleSheet`, пути иконок в самих иконках. Меньше дублей в **`Select`**, полях, **`CommandPalette`**, **`VirtualList`**, **`Sidebar`** и **`Tooltip`**.

**Компоненты.** Новые пропсы у форм, оверлеев, загрузки, **`Listbox`** и **`Slider`**. **`Box`** и **`VisuallyHidden`** принимают native attrs. **`Table`** держит виртуальные строки в одном `<tbody>`, **`Chip`** `onRemove` получает `value`.

**Исправлено.** ARIA, фокус и anchor-позиционирование; ошибки **`Table`**, **`SortableList`**, **`PasswordField`**, **`Badge`** и **`Rating`**.

## [0.0.19] — 2026-10-14

**Формы.** **`FormSection.Group.Row`** — `controlWidth` для равной ширины контролов; `hint` переносится без обрезки.

## [0.0.18] — 2026-10-14

**Формы.** **`FormSection`** — секция настроек со слотами `Group` / `Group.Row` / `Group.Action`: `variant`, `divided`, `flush`, статус у Action с точкой.

## [0.0.17] — 2026-10-13

**Медиа.** **`Attachment`** `preview` — плитка с фото и крестиком; **`FileList`** мешает их с обычными карточками по `previewUrl`. У **`Item`** — `bodyClassName`.

**Оверлеи.** **`Tooltip`** не ломает flex-ряд и во вложенном якоре показывает один пузырь. **`Popover`** пишет якорь в `rootRef`. **`Dropdown`** не закрывается от вложенного `PopupSwitch` / `Select`. **`PopupSwitch`** повторяет скругление триггера.

## [0.0.16] — 2026-10-08

**Поля.** Заблокированная кнопка в **`FieldGroup`** остаётся в общей рамке и заливке ряда. **`SegmentedControl`** берёт chrome поля: выбранный пункт светлее и стоит рядом с Select и NumberField.

## [0.0.15] — 2026-10-07

**Слои.** **`Tooltip`** заново цепляется к кнопке, когда открывается диалог. **`Overlay`** держит выпадающую панель внутри `<dialog>`, поэтому Select и Menu открываются поверх модалки и Sheet. В demo страница `layers.html`: Sheet с подсказками в `overflow: hidden` и форма в Modal.

## [0.0.14] — 2026-10-06

**Несовместимо.** **`DialogLayout`** снят с экспорта: поверхность диалога остаётся в **`Modal`** и **`ImageCrop`**. Крестик оверлея — внутренний **`CloseControl`**.

**Тема.** Primary остаётся steel (`#475569` / `#4e6480`). **`Button`** `tinted` — ~32% стали, **`Chip`** `tinted` тише (~18%). Статусы **`Alert`** и **`Badge`** — заливка 16%; слово `error` у бейджа мягкое, сплошными остаются цифра и точка. Кегль 12 / 13 / 14 / 16 / 18 / 20 / 22 / 28, высоты 32 / 36 / 40 / 48.

**Интерфейс.** Подпись **`TextField`** внутри поля на всех размерах, `sm` — 36px. Выбор в **`Sidebar`**, **`Pagination`** и **`SegmentedControl`** — плотная нейтральная плашка, не заливка CTA. **`Dropdown`** открывается от фактической стороны, в том числе после переворота. У **`ActionList`** нет внутреннего отступа. Кнопки и крестик **`Alert`** красятся в цвет статуса.

## [0.0.13] — 2026-10-05

**`Type`** — роли текста: `page`, `modal`, `section`, `card`, `lead`, `body`, `subtitle`, `label`, `caption`. Тег и кегль задаёт роль.

**Тема** — primary снова steel (`#475569` / `#4e6480`). `tinted` и `danger_tinted` на месте. Ховер и фокус рамок чуть светлее кнопки. Статусы держат WCAG AA, текст не ниже 12px, высоты контролов 32 / 36 / 40 / 48.

**`Alert`** — бледная заливка статуса, тонкая рамка и полоска слева; тост рамку не красит. **`Badge`** — один рецепт заливки, в тёмной теме текст на ней тёмный. **`StatBadge`** красит только число. У **`Card`** `elevated` отличается тенью.

**`TextField`** — на `sm` подпись над значением; в ошибке ховер и фокус оставляют статусную рамку. **`MultiSelect`** не растёт от чипа. У **`Button`** disabled текст темнее. **`ButtonGroup`** показывает `active` и зажатие. **`Steps`**, **`Sidebar`**, **`Pagination`** отличают текущий шаг, пункт и страницу без заливки CTA. **`ActionList`** `tone="danger"` — вес `danger_tinted`.

**`Tooltip`** — в тёмной теме slate, не белый; пузырь в top layer, стрелка смотрит на якорь после смены стороны. **`Overlay`** рендерится в портале. **`useStickyChrome`** пишет прогресс в CSS-переменные.

**Несовместимо.** У **`Card`** снят `ghost`. Поверхность без хрома — **`Box`**.

**Исправлено.** **`ActionSheetTrigger`** снова вызывает `onSelect`. **`WheelTimePicker`** выбирает время под полосой. **`PopupSwitch`** меняет подпись сразу. **`Select`** / **`VirtualList`** заполняют видимую область сразу. Disabled и read-only больше не гасятся через opacity.

## [0.0.12] — 2026-10-03

**`Header`** — шапка страницы: `Title`, `Subtitle` и вкладки. Внутри **`Layout.Header`** черта на всю ширину и по нижнему краю, до контента полный `gap`.

**`Layout`** — `padding` 12 / 20 / 28px. Низ шапки и верх подвала — половина `gap`. У sticky `variant` `primary` / `tinted` / `secondary` красит фон после сдвига скролла. Заливка промежутка через `::before` / `::after` снята.

**Добавлено.** **`useStickyChrome`** в `altum/hooks`: флаг и `data-scrolled`, край `start` / `end`, свой scrollport или окно. **`Modal.Header`** собирает шапку через **`Header`**.

**Несовместимо.** **`Tabs`**: `items` на корне, панели через `tabsRef`. Контекст и `Tabs.List` сняты.

**Исправлено.** **`Tabs`** `line` — прямая черта без скруглённой заливки; `pill` снова берёт трек **`SegmentedControl`**.

## [0.0.11] — 2026-10-03

**`Modal`** — `size` `sm` / `md` / `lg` (400 / 500 / 600px): ширина не больше окна и отступает на 16px от краёв. **`CommandPalette`** той же ширины, что **`Modal`** `md`.

**Добавлено.** **`Menu`** и **`ActionList`** принимают в `items` `{ type: 'separator' }`, как **`Listbox`**. Линия не выбирается.

**Исправлено.** **`Tabs`** больше не сжимает полосу вкладок по высоте. `popovertarget` и `popovertargetaction` в нижнем регистре — React 18 ставит атрибут на кнопку **`Select`** и других триггеров.

## [0.0.10] — 2026-10-03

**`Select`** рисует один `TextField`: поле задаётся `inputProps`, его же настраивают **`SuggestField`**, **`AutocompleteField`** и **`MultiSelect`**.

**Добавлено.** **`pick`** / **`omit`** в `altum/utils`. Хуки `altum/hooks`: **`useMediaQuery`**, **`useIsMobile`**, **`useIsSidebarLarge`**, **`useIsSidebarMedium`**, **`usePrefersReducedMotion`**, **`useOutsideClick`** (мобильный до 768px, сайдбар medium 1024–1279px, large от 1280px).

**Несовместимо.** У **`Select`** сняты `customTrigger`, `triggerMode`, `allowCustom`, колбэки комбобокса, `name`, `required`, `inputRef` и обработчики инпута. Печатное поле — `inputProps` или **`SuggestField`** / **`AutocompleteField`**.

**Исправлено.** Symbol-shrink CSS больше не портит стили: словарь из 30 токенов, minify-имя переменной и alias `injectCss` сохраняются.

## [0.0.9] — 2026-10-02

Платформенный релиз: оверлеи на Popover API / `<dialog>` / CSS Anchor, утилиты в `src/core/utils`, общие CSS-доноры в `src/styles/`, булевы `data-*` как presence и default-fallback для enum. Публичный `altum/utils` без смены имён экспортов.

**Добавлено.** **`AutocompleteField`**, **`MultiSelect`**, тонкий **`ButtonIcon`**-прокси, **`IconBase`** + `ICON_PATHS`, виртуализация **`Table`** / **`SortableList`**, плоские `items` у **`FileList`** / **`Accordion`**, композиция **`FileUploader`**, микро-утилиты `uRef` / `uEv` / `uEvMerge` / `ariaIds` / `getCtx` / `handleRovingFocus`, shared CSS (`unstyledControl`, `overlayTransition`, `scrollable`, `floating`, …). Единый кодекс — **`MANIFEST.md`**.

**Изменено.** **`Select`** / **`SuggestField`** / поля дат — открытие через `showPopover` на click / `:focus-visible`. **`TextField`** — presence `data-*`, static label, chrome affix. **`Overlay`** / **`Popover`** / **`Dropdown`** / **`Menu`** / **`CommandPalette`** / **`ActionSheetTrigger`** — native top layer. **`Notification`** — пауза таймеров на всём стеке при hover. **`Typography`** — донор для Text/Title/Link/Button. Жесты (**`Slider`**, **`SwipeToAction`**, **`PullToRefresh`**, **`SortableList`**) — Pointer Capture + `--local-*` вне React.

**Несовместимо.** Сняты публичные **`SelectionGroup`**, `createIcon`, `As`/`Type`/`FieldPopup`, AdaptiveValue у **`Grid`**, ряд legacy-хуков/утилит (`useOutsideClick`, `useEscapeKey`, FocusTrap-стек, `composeRefs`, …). **`Select.triggerMode`** — `'button' | 'input'`; freestyle — **`AutocompleteField`**. Рефы — `rootRef` / `inputRef` / `controlRef`, без `forwardRef`.

**Исправлено.** **`VirtualList`** (синхрон `translate3d`↔range, конец списка), **`SortableList`** DnD, **`Menu`** context, **`ActionSheetTrigger`**, **`PopupSwitch`**, **`Select`**/`AutocompleteField` Enter, **`Sidebar`** toggle/tooltip, **`Sheet`** handle, **`FileList`** double border, **`ImageLightbox`**, **`SegmentedControl`** `itemFit="content"`, **`ActionList`** filter focus, **`Bubble`** reactions, **`PasswordField`** meter, **`Button`** ghost/link.

## [0.0.8] — 2026-09-28

**`Gap`** — пустой зазор (`size`, `orientation`). У **`Item`** `wrap` переносит длинные `title` и `description`.

**Исправлено.** У **`Attachment`** hover ошибки не снимает заливку, `sm` / `xs` берут свой кегль, загрузка — `aria-busy`, ошибка — `aria-invalid`. У **`Alert`** один зазор до `actions`.

## [0.0.7] — 2026-09-28

**`FieldGroup`** стыкует поля и кнопки одной рамкой: оболочка **`Select`** по видимому полю, высота как у кнопки и **`PopupSwitch`**, тень варианта не ложится на соседа. **`PopupSwitch`**: `width="options"` по самой длинной подписи, шеврон **`IconChevronUpDown`**. У **`Button`** `variant="link"` `size` меняет кегль и иконку. Storybook **About**: страница бренда и каталог компонентов (`npm run catalog`).

**Несовместимо.** У **`Select`** снят `combobox` (вместе с `inputRef`, `wrapperProps`, `name`, `required` и обработчиками инпута). Свой триггер — `customTrigger`: **`SuggestField`** рисует там `TextField`, **`Select`** поле не рисует.

**Исправлено.** Клик по шеврону **`Select`** открывает и закрывает список. Отступ справа от шеврона **`PopupSwitch`** как у **`Select`**.

## [0.0.6] — 2026-09-27

**`DialogLayout`**, **`PopupSwitch`**, **`LiveRegion`**. **`isExistingLocalDate`** в `altum/utils`. Диалоги (**`Modal`**, **`Sheet`**, **`ImageCrop`**, **`CommandPalette`**) собраны из **`DialogLayout`**, **`Box`** и **`Layout`**. **`Select`** сам держит список, **`SuggestField`** — комбобокс на нём. **`Dropdown`** на **`Popover`**. У **`Layout`** отступы `padding` и `gap` (`sm` / `md` / `lg`): padding на секциях, промежуток у липких шапки и футера остаётся при прокрутке.

**Несовместимо.** Снят **`CustomSelect`**: выбор — **`Select`**, подсказки — **`SuggestField`**. У **`Overlay`** нет `popover` / `dropdown`. У **`Popover`** нет `wrap`, корня и стрелки; класс панели — `className`, ширина — `widthMode`. У **`Tooltip`** сторона — `side`, стрелки нет. У **`Chip`** роль — `mode`. **`Layout`** больше не отдаёт `Inline`, `Split`, `ControlRow` и `Item`. У **`Modal`** крестик и имя на корне (`showClose`, `aria-label`); заголовок — **`Title`**, кнопки — **`ControlRow`** в футере. У **`Sheet`** заголовок — **`Title`**, крестик — `showClose` на **`Sheet.Header`**. **`Sidebar.Collapse`** снят. Удалены **`DialogBase`** и неиспользуемые токены темы. `useLocale()` без провайдера возвращает ключ.

**Исправлено.** Стрелки **`ImageGallery`** листают кадр только при фокусе в галерее. Бегунок **`SegmentedControl`** при `itemFit="content"` не рвёт анимацию. Ховер кнопок внутри **`TextField`** читается на фоне поля. **`Overflow`** вызывает `onSelect` один раз. Автозакрытие **`Notification`** срабатывает и при `prefers-reduced-motion`.

## [0.0.5] — 2026-09-25

**`useForm`**: проверка через `validate` (`fieldRules`, `compose`, `required`, `pattern`, `checkedValue`), плюс `setValue`, `reset`, `handleSubmit`, `isDirty` и **`FormProvider`**. Публичные **`altum/locales`** со склонением и утилиты дат, поясов, длительности и plural.

**`TextField`** вбрал `FieldBase`: `description` вместо `helperText` / `footer`, без `labelPlacement`. **`Button`**: `prefix` / `postfix` и `danger` / `danger_tinted` вместо `status`; **`ButtonIcon`** на **`Button`**. Стили в `@layer altum` — один `className` перекрывает библиотеку. **`ThemeProvider`** при `applyTo="document"` не вешает тему на обёртку.

## [0.0.4] — 2026-09-12

`TimePicker` / `DatePicker` / `DateRangePicker` → **`TimeField`** / **`DateField`** / **`DateRangeField`** (ключи словаря `timePicker` → `timeField`, `dateRangePicker` → `dateRangeField`). Время — барабаны **`WheelTimePicker`**. **`Item`** на **`Flex`**, чище **`Attachment`**, `Flex.gap` — любой `SpacingValue`, floating-label выше, маркеры **`ImageCrop`** на углах кадра. Поля в Storybook — в **`FormField`**.

## [0.0.3] — 2026-09-11

Слоты свёрнуты в пропсы, общие базы полей / диалогов / графиков, предсказуемее оверлеи и hit-target полей.

### Добавлено
- **`clamp`** / **`formatBytes`** в `altum/utils`; баррель снова отдаёт **`ActionSheetTrigger`** / **`SelectionGroup`**.
- **`FieldBaseButton`** / **`FieldBaseIcon`**; **`Checkbox`** / **`Radio`**: `onCheckedChange`; **`Tooltip.side`**; **`Chip.mode`**; **`ChartLegend`** `layout="stack"`.

### Изменено
- Поля на **`FieldBase`** / **`TextControl`** / **`FieldPopup`**; тогглы на **`ToggleControlBase`**; оверлеи на **`DialogBase`**; графики на **`ChartCartesian`**.
- Календари — общий chrome; кнопки, чипы, раскладка — меньше DOM, общие `unstyledControl` и токены.
- Storybook: состояния и play по полям, чартам, календарям и оверлеям.

### Исправлено
- **`ActionList`** — Enter выбирает подсвеченный пункт в порядке групп, а не в сыром порядке `items`.
- **`VirtualList`** — видимые строки снова следуют за `renderItem` при рендере родителя (подсветка в виртуализированном **`Listbox`**).
- **DatePicker** / **TimePicker** / **DateRangePicker** — панель от края поля; **TextField** — кликабельная зона на всю высоту.
- **DonutChart** — без нативного tooltip; **Container** не вылезает за колонку; clear/affix в **FieldBase** по центру.

### Несовместимые изменения
- Слоты **Item** / **Table** / **Notification** / **Attachment** / **ImageGallery** / **Fieldset** / **FieldBase** / **Dropdown** / **Popover** заменены пропсами.
- **`Accordion.Item`**: `title` + `children` (нет Trigger/Content). **`Chip`**: `mode`. **`Tooltip`**: `side`. **`Dropdown`**: `align` `start`/`end`.
- Оверлеи: `open` / `onOpenChange` и `dismiss`; снят `asChild`. **`TimePickerField`** → **`TimePicker`**.
- С публичного экспорта сняты **Overlay**, **Backdrop**, **FocusTrap**, **CustomSelect**, **Listbox** и др.; affix — **`FieldBaseButton`** / **`FieldBaseIcon`**.

## [0.0.2] — 2026-08-26

Слотовые compound-API свёрнуты в пропсы, тёмная тема собрана заново, оверлеи и поля ведут себя предсказуемее.

### Несовместимые изменения
- Слоты **`Alert`**, **`Card`**, **`Marker`**, **`Skeleton`**, **`ActionList`**, **`CommandPalette`**, **`Select`**, **`Overflow`** заменены пропсами; **`Menu`** вместо **`DropdownMenu`** / **`ContextMenu`**.
- Пропсы позиционирования — на **`Dropdown.Content`** / **`Popover.Content`**; у **`Sheet`** нет `closeLabel` / `padding` на корне.
- **`FieldBase.width`** — только `md` | `full`; **`ButtonBase`** больше не публичный экспорт.

### Изменено
- **`ThemeProvider`** — тёмная navy-лестница поверхностей, steel primary, overlay-поля, без белой инверсии бренда.
- Селекты и поля по умолчанию `width="md"`; фильтры на **`TextField`**; **`CustomSelect`** — `widthMode="trigger-fit"`.
- Полировка chrome: **`Table`**, **`Pagination`**, **`Chip`**, **`Button`**, **`Sheet`**, **`ImageGallery`** / **`ImageLightbox`**.

### Исправлено
- **`Sheet`** без Backdrop снова у края viewport; **`asChild`** не затирает пропсы ребёнка.
- **`DatePicker`** / **`DateRangePicker`** — `type="text"`, пустой лейбл по центру, split-календарь закрывается со второго поля.
- Idle-hover **`ActionList`** / **`Listbox`**; стрелки и смена кадра в **`ImageGallery`**.

## [0.0.1] — 2026-08-18

React + TypeScript UI-библиотека: CSS Modules, дизайн-токены через **`ThemeProvider`**, адаптация оверлеев под мобильный sheet, без Tailwind / Radix / headless UI. Peer: React 18 или 19. Только ESM.

### Добавлено

- Точки входа: `altum` (компоненты, **`ThemeProvider`**, **`LocaleProvider`**, словари `ru` / `en`), `altum/hooks`, `altum/utils`, `altum/icons`.
- **`ThemeProvider`** — светлая/тёмная тема, CSS custom properties (`--altum-*`), `applyTo` `wrapper` \| `document`.
- **`LocaleProvider`** / **`useLocale`** / **`useT`** — встроенные строки интерфейса.
- Каталог компонентов: кнопки и действия, поля и выбор, оверлеи (`Overlay`, **Modal**, **Sheet**, **Dropdown**, **Tooltip**, **Popover**), навигация, таблицы и списки, раскладка (`Layout`, **Stack**, **Inline**, **Split**, **Grid**), медиа, графики, обратная связь, mobile-жесты.
- Публичные примитивы **`ButtonBase`** и **`FieldBase`**.
- Документация: [README](README.md), [компоненты](docs/COMPONENTS.md), [темизация](docs/THEMING.md), [раскладка](docs/LAYOUT.md), [иконки](docs/ICONS.md).
