# Компоненты altum

Краткий справочник публичного API. Установка и точки входа — [README](../README.md). Токены — [THEMING.md](./THEMING.md). Раскладка — [LAYOUT.md](./LAYOUT.md). Иконки — [ICONS.md](./ICONS.md).

**Связи.** `Link` полиморфен через `as`: для роутера `<Link as={RouterLink} to="/x">`; отдельного Slot нет. Триггеры **`Popover`**, **`Dropdown`**, **`Menu`**, **`Popconfirm`** и **`Tooltip`** — только render-prop `(props, ref) => …`; `cloneElement` и `asChild` не используются. **`Flex`** / **`Flex.Item`** — публичные flex-примитивы; оболочка страницы — **`Container verticalPadding`**.

Оверлеи: кнопки — в `Modal.Footer` / `Sheet.Footer`, sibling к `Body`, не внутри скролла. Статус и кнопки в одном ряду — `<Flex gap="sm" align="center" role="group">` внутри футера. `Body` и `Footer` (или все секции вместе с шапкой) можно обернуть в `<form>` — submit из футера, отступы и sticky сохраняются.

## Контракты API

- **`onChange` / `onChangeValue`.** `onChange(event)` — нативный обработчик `change`: он есть у полей ввода и контролов с нативным input, включая `TextField` и наследников, `Checkbox`/`Switch`/`Radio`, `CheckboxGroup`/`RadioGroup`, `PinInput`, `Rating`, `Slider` и `UploadZone`. `onChangeValue(value)` — семантическое значение без события: у полей это строка/дата/число, у `Checkbox`/`Switch`/`Radio` — `checked`, у `Select`/`MultiSelect`/`Tabs`/`SegmentedControl`/`PopupSwitch`/`Calendar`/`DayStripCalendar`/`ColorSwatchGroup`/`WheelTimePicker` — выбранное значение или массив. У составных контролов без нативного `change` остаётся только `onChangeValue`. `onNativeChange` удалён.
- **Форма значения.** Один выбор — `T`, множественный — `T[]`. `Listbox` — низкоуровневый список: `value` всегда массив, выбор приходит через `onSelect`. `Select` типизирует `value`/`defaultValue`/`onChangeValue` через `SelectProps<Mode>`: `selectionMode="single"` (по умолчанию) — `string`, `multiple` и `path` — `string[]`; `path` — полный путь `value` от корня к листу.
- **`size`.** Контролы — `ControlSize` (`sm`/`md`/`lg`); типографика — `xs`…`xl`. `AttachmentSize` (`xs`/`sm`/`md`) и `BadgeSize` (`sm`/`md`/`lg`) — локальные шкалы компонентов, не `ControlSize`.
- **`error`** — `boolean | ReactNode`: `true` включает только состояние, строка или узел рендерится в `FormMessage` и связывается через `aria-describedby`.
- **`as`** — закрытый union у большинства корней (`Text` → `TextAs`, `Button` → `ButtonAs`, `Box` → `BoxAs`). Полиморфные `Link` и `Flex` принимают `ElementType`; `Title` и `Header` не принимают `as`.
- **`className` / `rootRef`** указывают на корень; внутренние узлы — `*ClassName`/`panelClassName`/`popupClassName`.

- **`bleed`** — `'none' | 'sm' | 'md' | 'lg'` у `Button`, `Item`, `Listbox`, `ActionList`, `Sidebar.Item`, `Accordion`: hover-плашка выступает за ось контента. **`labelPosition`** — `'floating' | 'top' | 'inline'` у полей, `FieldGroup` и `ThemeProvider`: значение наследуется от провайдера, без него — `floating` по `REQUIREMENTS.md` §4. **`FieldLabel.required`** добавляет маркер `*`.
- **`loading` / `empty`** — у `VirtualList`, `Listbox`, `Select`, `ActionList`, `CommandPalette` (`Calendar.Provider.loading` — Skeleton). **`Table`** использует те же `loading`/`empty`.
- **`UploadZone.inputLabel`** задаёт доступное имя скрытого file input, **`RelativeTime`** показывает точную дату в `Tooltip`, **`Layout`** выставляет `data-scrolled-top`/`data-scrolled-bottom`.

## Когда что брать

Одна фраза на жест. У **Button** основа — `tone × appearance`: `brand` + `solid` для главного действия, `brand` + `soft` для акцента, `neutral` + `outline` для нейтрального, `danger` + `soft` для опасного.

| Жест | Берите | Не берите |
| --- | --- | --- |
| Главное действие | **Button** `tone="brand" appearance="solid"` | `appearance="soft"` или `"outline"` вместо единственного CTA |
| Действие акцента, но не единственное | **Button** `tone="brand" appearance="soft"` | второй solid `brand` |
| Нейтральное действие | **Button** `tone="neutral" appearance="outline"` | `appearance="soft"`, если связи с акцентом нет |
| Тихое действие | **Button** `tone="neutral" appearance="ghost"` | **Button** с `variant="link"` (удалён); текстовая ссылка-действие — `Link as="button"` |
| Переход по URL | **Link** (в том числе `Link as="button"`) или `Button as="a"` | Текстовая ссылка-действие — `Link as="button"`; `Button variant="link"` удалён |
| Необратимое подтверждение | **Button** `tone="danger" appearance="solid"` в **ConfirmDialog** | `tone="danger"` в каждой строке |
| Опасное действие на странице | **Button** `tone="danger" appearance="soft"` | второй solid `danger` рядом с главным действием |
| Одно значение из списка | **Select** | **AutocompleteField**, если нужно печатать своё |
| Своя строка или пункт списка | **AutocompleteField** `allowCustom={false}` / **Listbox** | ещё один **Select** |
| Несколько значений | **MultiSelect** | несколько **Select** |
| Свободная вёрстка опций | **Listbox** (`customRenderOption`); в **Select** — JSX в `options[].label` с `textValue` | отдельный комбобокс, если хватает публичного API |
| Меню у кнопки | **Dropdown** | **Menu**, если это не команды |
| Команды по клику или ПКМ | **Menu** | **Dropdown** для выбора значения |
| Длинный список команд с поиском | **ActionList** | **Menu** без фильтра |
| Long-press | **Overflow** / **ActionSheetTrigger** | **Menu** на тач без долгого нажатия |
| Cmd+K | **CommandPalette** | **Dropdown** на весь экран |
| Текущее значение в тулбаре | **PopupSwitch** | **Select**, если нужно поле с подписью |
| Список внутри Select или Menu | **Listbox** | публичный выбор значения — это **Select** |
| Переключение вида на странице | **SegmentedControl** (`tinted` — акцент выбранного) | **Tabs** (только разделы/экраны) |
| Разделы одной страницы | **Tabs** `line` | нижняя навигация приложения |
| Управляемое раскрытие по `open` | **Collapse** | **Accordion** — он рисует заголовок и сам владеет состоянием |
| Нижняя навигация | кнопки с иконкой и подписью, не **Tabs** | **Tabs** |
| Контентная метка, фильтр или удаляемое значение | **Chip** (`selected` для выбранного фильтра) | **Badge** как кликабельный фильтр |
| Счётчик, точка или короткий статус-текст | **Badge** (`standalone` / `overlay`) | **Chip** для неинтерактивного статусного pill |
| Число и подпись без своей плашки | **StatBadge** | отдельный хром, если хватает **Text** |
| Одна метрика на карточке | **Card** + **StatBadge** + **Text** | самодельная карточка метрики |
| Заметка в ленте | **Marker** | **Chip** или **Badge** |

---

## Действия

| Компонент | Описание |
|-----------|----------|
| **Button** | Кнопка: ортогональные `tone` (`neutral` / `brand` / `success` / `info` / `warning` / `danger`) и `appearance` (`solid` / `soft` / `outline` / `ghost`), дефолт `brand` + `solid`; `prefix` / `postfix`, `loading`, `fullWidth`. `iconOnly` задаёт компактную icon-only геометрию и требует `aria-label`; `shape` — `default` / `square` / `circle`. `variant` и `variant="link"` удалены; текстовая ссылка — `Link as="button"`. Закрытие overlay — `CloseControl` / `overlayClose.close`. |
| **ButtonIcon** | Кнопка только с иконкой: `icon` или `children` → `prefix`, `iconOnly`; `aria-label` обязателен. Тонкий прокси над **`Button`**, удобен для chrome-иконок. |
| **ButtonGroup** | Коробка для независимых **`Button`**: `orientation` `horizontal` / `vertical`, `itemFit` `equal` \| `content`, `width` `auto` \| `full`, `size`; цвет и поверхность плашки — `tone` / `appearance` (дефолт `neutral` + `outline`). Action `brand` + `solid` имеет solid-заливку уже в покое. Группа снимает chrome кнопки; hover/active подсвечивает рамку конкретной кнопки, не всей группы. Transient `:active` показывает нажатие действия; `active` на **Button** (`aria-pressed`) — управляемое toggle-состояние, а не выбор значения из группы. Persistent selection задают **SegmentedControl** или **RadioGroup**. Публичные токены минимальной ширины кнопок и фона общей плашки — в [THEMING](./THEMING.md). |
| **SegmentedControl** | Persistent selection на нативных кнопках с клавиатурной навигацией: одно значение по умолчанию или несколько с `multiple` (роли `checkbox` у сегментов и `group` у трека; `value` / `defaultValue` / `onChangeValue` — `T[]`). `options` + controlled `value` / `onChangeValue` или uncontrolled `defaultValue` / `onChangeValue`; `width` `auto` (по умолчанию) \| `full`; `orientation` `horizontal` / `vertical`; `itemFit` `equal` \| `content`; варианты `secondary` (по умолчанию, без тени) / `primary` / `tinted`. Опция принимает `icon`; сочетание `iconOnly` + `icon` задаёт квадратный сегмент при `width="auto"` и автоматически использует `label` как доступное имя без видимого текста. |
| **Overflow** | Лишние пункты за ⋯. Действия задаются `items={[{label, onSelect, icon?, disabled?}]}`; произвольные `children` без `items` измеряются по ширине. `longPress` открывает меню долгим нажатием, а `children` становится контентом строки (хост — **`ActionSheetTrigger`**). |
| **ActionList** | Список действий: `items` / `groups` (`groupId`), `filterable`, `onAction`. При активации `onAction` вызывается до `item.onSelect`, поэтому CommandPalette может закрыться до дочернего диалога. Подпись пункта — **`ActionItem`**. |
| **ActionItem** | Подпись пункта: иконка, текст, описание, шорткат. Её рисует **`ActionList`**. |
| **ActionSheetTrigger** | Long-press host. С `items` — внутренний **`Menu`** + `Button[data-overflow-trigger]`; без `items` — дети с `[data-overflow-trigger]` (`Overflow`). `showOverflowTrigger` показывает ⋯ на touch. Хост — `rootRef`. |

---

## Формы

| Компонент | Описание |
|-----------|----------|
| **TextField** | Примитив поля: chrome + `as` (`input` / `textarea` / `button` / `div`). `label` — floating-лейбл внутри chrome на всех `size`: native/labelable control связан через `htmlFor` / `id`, а `div` с `role` — через `aria-labelledby`, если нет явного `aria-labelledby` / `aria-label`. Явный `aria-labelledby` сильнее `aria-label`; без `label` используйте эти ARIA-пропсы или внешний **FieldLabel**, не `placeholder`. `description` — подсказка или слот под chrome. `keepPlaceholder` — не скрывать placeholder при фокусе пустого поля. `highlighted` — дополнительный контур активного поля редактора; `onFocus` / `onBlur` — события control. |
| **PasswordField** | Пароль на базе TextField: показать/скрыть, опциональный `showStrength`; индикатор сложности работает и с `value`, и с нативным `defaultValue`. |
| **SearchField** | Обёртка над `TextField` с иконкой поиска (`onClear` от TextField). Без `label` — тулбарный вид. |
| **TextareaField** | Многострочное поле на **TextField** `as="textarea"`; `resize: vertical`, `min-height: 84px`, авто-рост включается `autoResize` (по умолчанию выключен). |
| **NumberField** | Числовой ввод на базе `TextField` с кнопками +/-, которые используют нативные `stepDown()` / `stepUp()` и сохраняют uncontrolled `defaultValue`. Общий gap аффиксов для `sm` / `md` / `lg` — 6 / 8 / 8px. |
| **MaskedField** | Поле с маской ввода (телефон, дата и т.п.) на базе `TextField`; `9` — цифра, `A` — буква/цифра, остальные символы — литералы; опционально `maskAsPlaceholder` и `mono` (моноширинный включается автоматически для масок с `A`). Не переопределяйте `padding` / `font-size` на inner `input`. |
| **PinInput** | PIN / OTP: группа ячеек на общем **FieldChrome**, без отдельного `TextField` на ячейку. `label` — **FieldLabel**; `description` / `error` — **FormMessage**; скрытый native input отдаёт значение форме. |
| **Rating** | Оценка звёздами. |
| **FormMessage** | Подсказка / ошибка / успех под полем; `tone` `hint` / `error` / `success` (`variant` — deprecated-алиас). |
| **Select** | Поле выбора: `options`, `value` / `onChangeValue`, `label`, `filterable`; `open` / `defaultOpen` / `onOpenChange` — управляемая и нативная видимость списка. `SelectProps<Mode>` типизирует `value`/`defaultValue`/`onChangeValue` по `selectionMode`: `single` → `string`, `multiple`/`path` → `string[]`; `Mode` выводится из `selectionMode`. Один `TextField`; перекрытие поля — `inputProps`, класс панели — `popupClassName`; `className` и `colSpan` относятся к полю. По умолчанию `width="full"` занимает доступную ширину; явный `width="md"` задаёт потолок `--altum-field-width-default`, но позволяет полю сужаться до доступной ширины flex/grid-контейнера. Для длинного списка передайте `useVirtualizer` из `altum/hooks`; без него рендерятся все пункты. |
| **MultiSelect** | Выбор нескольких значений с floating label и чипами внутри `TextField`; `chipLayout="single"` ограничивает строку счётчиком `+N`, `wrap` переносит чипы и растит поле. Встроенные чипы имеют отдельную от одиночного `Chip` шкалу 17 / 19 / 22px для `sm / md / lg`. По умолчанию `width="full"`; для потолка `--altum-field-width-default` передайте `width="md"`. |
| **PopupSwitch** | Компактный выбор одного значения поверх кнопки: `options`, controlled `value` / `onChangeValue` или uncontrolled `defaultValue` (без него выбирается первая опция), `tone` / `appearance` (дефолт `neutral` + `outline`), `size`, `width`. Панель — **`Overlay variant="floating"`**, но сохраняет macOS-наложение выбранного пункта на триггер, а не стандартный Dropdown/mobileSheet. `options[].label` принимает `ReactNode`; `options[].disabled` исключает пункт из выбора и клавиатурной навигации. Пустой `label` выбранной опции включает icon-only триггер с шевроном; при `width="options"` дополнительно требуется пустой `label` у всех опций. Доступное имя задаётся через `label` или `aria-label`, остальные стандартные атрибуты и обработчики кнопки передаются на триггер. Общие отступы — в [THEMING](./THEMING.md). |
| **Listbox** | Низкоуровневый список: `options` / `groups`, `filterQuery` + `filterFn`, `navigation` (`roving` / `highlight`). Выбранный пункт в одиночном выборе показывается только фоном, без рамки и галки; `showCheck` относится к `multiple`. `autoHighlight` по умолчанию `true` подсвечивает selected, иначе первый доступный пункт в highlight-режиме; `false` отключает это. `highlightOnHover` связывает pointer highlight с `aria-activedescendant`, а `preventOptionMouseDown` сохраняет фокус внешнего combobox. Опциональный `useVirtualizer` из `altum/hooks` виртуализирует плоский список, но не группы. |
| **AutocompleteField** | Значение из списка или свободный ввод (`allowCustom`, по умолчанию `true`); печатный `TextField` внутри **`Select`**, chrome от **`FieldBaseProps`**. Для выбора только из списка — `allowCustom={false}`. |
| **Checkbox** | `size`, `error`, `labelSide`, `indeterminate`, `mode` (`default` \| `task`), `align`, `labelVisibility`, `onChange` — нативное событие, `onChangeValue(checked)` — значение. |
| **Switch** | `size`, `error`, `labelSide`; `onChange` — нативное событие, `onChangeValue(checked)` — значение. |
| **CheckboxGroup** | Группа чекбоксов с управляемым `value: string[]`, `size` и групповым `error`. |
| **Radio** / **RadioGroup** | Радиокнопка и группа; `size`, `error`, `labelSide`, `onChange` — нативное событие, `onChangeValue(checked)` / `onChangeValue(value)` — значение. |
| **Slider** | Ползунок: `value: number` или диапазон `value: [from, to]` (два thumb). Ползунки — нативные `<input type="range">`; `onChangeValue` срабатывает на каждом изменении (drag, клик по треку, клавиатура), `onChange` — нативное событие range, `aria-valuenow` отражает значение. `readOnly` — `aria-readonly` + блокировка range-клавиш, без нативного `readonly`. |
| **DateField** | Выбор даты: MaskedField + календарь; иконка календаря — `FieldBaseButton` в postfix; chrome от **`FieldBaseProps`**, поповер `align="start"`. По умолчанию `width="full"`; для потолка `--altum-field-width-default` передайте `width="md"`. |
| **DateRangeField** | Диапазон дат (`value`/`onChangeValue` как `{ start?, end? }`, `onChange` — нативное событие); chrome от **`FieldBaseProps`**; `layout` `single` / `split`. Single использует общий `MaskedPickerField`, как **DateField**; split сохраняет два masked-поля. В поповере — пресеты `Сегодня` / `7 дней` / `Месяц` / `Год` в `SegmentedControl` (локализуются) и календарь `align="start"`. |
| **TimeField** | Поле времени с маской `HH:MM` и барабанами **`WheelTimePicker`**; иконка часов — `FieldBaseButton` в postfix, поповер `align="start"`. `loop` зацикливает прокрутку, `compact` показывает три строки вместо пяти, `minuteStep` задаёт шаг минут. Ручной ввод остаётся в основном поле; `25:99` после blur сохраняется с ошибкой диапазона. |
| **WheelTimePicker** | Два барабана часов и минут (`TimeValue`); `loop`, `compact`, `minuteStep`; выбор кликом или прокруткой применяется сразу. Ручной ввод, ошибки диапазона и шага минут — в **TimeField**. |
| **Calendar** | Составной: `Provider` / `Root` / `Header` / `Title` / `Nav` / `Body`. `selectionMode` `single` \| `range` на Provider. `value` — `Date` или `DateRangeValue`. Месяц и год в заголовке — `ButtonIcon tone="neutral" appearance="ghost"`. |
| **DayStripCalendar** | Горизонтальная полоса дней: `daysCount`, prev/next выбирают соседний день, `value` / `onChangeValue`, `renderDay`. |
| **ColorSwatchGroup** | Выбор цвета из набора точек: стрелки, roving focus и `aria-checked`; `as="div"` (по умолчанию) или `as="fieldset"` задаёт нативный корень, `rootRef` ссылается на него, а `fieldset` сохраняет каскад `disabled`. Без начального `value` или при значении вне `colors` первый enabled swatch доступен по Tab без ложного выбора. `size` `sm` / `md` / `lg` задаёт диаметр 24 / 28 / 28 px (по дизайн-гайду 24–28 px); hit-зона каждой кнопки — 44×44 px, соседние зоны не пересекаются. `showCheckmark` по умолчанию `true`: контраст галочки считается CSS `oklch(from <цвет> …)` от фактического цвета образца, поэтому работают `var()`, named/hsl/`color-mix()` и alpha; canvas/MutationObserver не используются. `showCheckmark={false}` оставляет только кольцо. |
| **UploadZone** | Зона перетаскивания файлов для загрузки. `accept` передаётся нативному скрытому `input[type=file]` и обновляется при смене пропа. Это подсказка для диалога выбора, а не проверка файлов и не фильтр drag-and-drop: проверяйте файлы в приложении после `onChangeValue` (или native `onChange` для выбора через input). |
| **FieldGroup** | Общая рамка и заливка ряда: поля и `Button` / `ButtonGroup` / `PopupSwitch` — прямые дети, стыки разделяет hairline, скругление снимается со стороны касания; `-1px`-нахлёст не используется. `width="full"` растягивает поля. `labelPosition` наследуется от `ThemeProvider`. Focused или `highlighted` сегмент остаётся над швом. |
| **Fieldset** | Группа полей: `legend` / `description` / `hint` / `footer` / `gap`; содержимое — `children`. Варианты `default` / `card` / `plain`. |
| **FormSection** | Секция настроек: `<section aria-labelledby>`, uppercase-заголовок, `description`, `footer`. Слоты `Group` / `Group.Row` / `Group.Action`. На корне `variant` (`plain` / `card`), `divided`, `flush` (только `plain`); `card` отделён рамкой, в том числе на поверхности Modal/Sheet. У `Group.Row` — `layout` (`inline` по умолчанию / `stacked` с подписью над широким контролом), `controlWidth`, переносимые `label` в stacked и `hint`. У `Group.Action` — `status` / `tone` (публичный тип `Tone`). |

У **Checkbox**, **Switch** и **Radio** `rootRef` ссылается на видимый корневой `<label>`; `inputRef` независимо ссылается на нативный `<input>`.

У **Checkbox**, **Switch**, **Radio**, **CheckboxGroup** и **RadioGroup** проп `error` принимает `boolean | ReactNode`. Строка или узел создают `FormMessage` под контролом или стеком группы и добавляет его id к существующему `aria-describedby`; `aria-invalid` ставится на native input либо на `fieldset` группы. Групповая ошибка подсвечивает опции без отдельного сообщения у каждой. Пустая строка и `false` отключают ошибку; disabled/read-only сохраняют собственное оформление.

`colSpan` (`1 | 2 | 'full'`) у TextField и производных полей, Select-семейства, Checkbox / Switch / Radio / RadioGroup и Alert управляет местом в CSS Grid: `2` означает `span 2`, на экранах до 768px — всю строку; `full` занимает всю строку всегда. Проп ставится на корень компонента и не требует обёртки `.wide`.

Ручной ввод времени — только через **TimeField**: он ставит masked-поле над барабанами и применяет четыре цифры по Enter/blur, сохраняет неполный blur как прежнее значение, а ввод вне `00:00–23:59` или вне шага `minuteStep` оставляет с `aria-invalid` и связанной ошибкой. `WheelTimePicker` отвечает только за барабаны.

`highlighted` входит в `FieldBaseProps` и наследуется полями на TextField, включая Select, MultiSelect, AutocompleteField и DateRangeField. Это независимая редакторская подсветка корня: внутренний контур не заменяет focus/error и не меняет геометрию; disabled/read-only сохраняют свой вид. У Select и MultiSelect верхнеуровневые `onFocus` / `onBlur` дополняют `inputProps`, а не дублируют его события. Для миграции с редакторской DOM-обёртки передайте `highlighted={active}`, `onFocus` и `onBlur` прямо полю и удалите обёртку.

---

## Оверлеи

| Компонент | Описание |
|-----------|----------|
| **Overlay** | Низкоуровневый Top Layer без chrome: `variant="modal" \| "sheet" \| "floating"`. Для modal/sheet — `initialFocusRef`, нативные focus containment, Escape и restore focus. Floating принимает стандартные атрибуты и события своего `<div>`-корня. Scroll-lock — CSS `:root:has(dialog:modal)` + `scrollbar-gutter: stable`, без JS-мутаций `html`/`body`. |
| **Modal** | Составной диалог: шапка — **`Header`** внутри **`Layout.Header`**, тело и футер — **`Layout`**. `Header.Subtitle` по умолчанию 13px muted. Крестик 32×32 с радиусом 8px поверх контента. `Header` / `Header.Title` / `Header.Subtitle` / `Header.Tabs` / `Body` / `Footer`. Ряд действий — **`Flex`** внутри `Footer`. `open` / `onOpenChange`, `initialFocusRef`, `scrollRef` на внутренний scrollport `Layout`, `showClose`, `size` `sm` / `md` / `lg` на корне. |
| **Popconfirm** | Подтверждение действия в `Popover` у триггера: `title`, `description`, `confirmLabel` / `cancelLabel`, `tone="danger"`, `onConfirm` / `onCancel`, `loading`; `open` / `defaultOpen` / `onOpenChange`. Не модалка: фокус не запирается, Escape и клик снаружи закрывают. |
| **ConfirmDialog** | Готовый диалог на **`Modal`**: отмена + подтверждение, `confirmLabel`, `secondaryAction`, `tone="danger"`, `onOpenChange`. Начальный фокус — отмена; `loading` блокирует действия и dismiss. |
| **Sheet** | Панель: поверхность **`Box`**, шапка / тело / футер — **`Layout`**. `Header` / `Header.Title` / `Header.Subtitle` / `Body` / `Footer`. У `Header` вариант `chrome` центрирует заголовок в трёх колонках, `plain` выравнивает содержимое по левому краю; крестик — `showClose`. `open` / `onOpenChange`, `mode` / `direction` / `showHandle`, `initialFocusRef`, `scrollRef` на внутренний scrollport `Layout`. Слой — нативный `<dialog>`. |
| **ImageLightbox** | Полноэкранный просмотр; `open` / `onOpenChange`. |
| **Dropdown** | Список или меню у кнопки; `open` / `defaultOpen` / `onOpenChange` — управляемая и нативная видимость панели, на базе **`Popover`** (`popover="auto"`). Отдельной div-обёртки нет: `className`, `panelClassName` и `rootRef` относятся к панели, `boxProps` — к её поверхности; `style`/`data-*` на корень не передаются. Якорь — render-prop `trigger`. Выбор пункта по умолчанию закрывает панель: `closeOnSelect={false}` отключает это для всего списка, а `data-keep-open` на `option` / `menuitem` сохраняет панель только для помеченного пункта; `stopPropagation` не нужен. Клик снаружи и Escape обрабатывает браузер. Стрелки — у списка внутри. `align`, `widthMode`, `triggerMode` `toggle` \| `combobox`. На узком экране та же панель — нижняя шторка на CSS. Анимация открытия идёт от фактической стороны, в том числе когда панель переворачивается из‑за нехватки места. Форма и календарь — **`Popover`**. |
| **Menu** | Меню действий: клик по `trigger` (**`Dropdown`** + **`ActionList`**) или `trigger="context"` (ПКМ / Shift+F10 у курсора). Пункты — **`ActionListItem`** (`id`) и `{ type: 'separator' }`, как в **`Listbox`**. Программный показ — `popupRef`. |
| **Tooltip** | Текстовая подсказка. Ховер и клавиатурный фокус — CSS (`:hover`, `:focus-visible`), позиция — CSS Anchor. Триггер — render-prop `(props, ref) => …`; пузырь — `popover="manual"` в top layer, `overflow` предка не режет. Стрелки нет. Вложенный Tooltip: виден только пузырь активного якоря (предок молчит). При открытом **Popover** / **Dropdown** триггера подсказка скрыта. Клик мышью не оставляет подсказку. `side`, `openDelay` / `closeDelay`; native popover закрывается по `transitionend`/`transitioncancel`, без JS-таймера. `rootRef` указывает на стабильный host: при `disabled` или пустом `content` host, trigger и bubble не перемонтируются, `aria-describedby` снимается, а hover/focus не открывает подсказку. |
| **Popover** | Немодальная панель: текст, форма, фильтры, календарь. Открытие — `popovertarget`, закрытие по клику снаружи и Escape — `popover="auto"`. Для внешнего состояния — controlled `open` / `onOpenChange`; без `open` панель управляется нативно. Клик внутри не закрывает, фокус не запирается. Якорь — `trigger`. Позиция — CSS Anchor (`side` / `align`, `positionArea()`). Подсказки — **Tooltip**. |
| **CommandPalette** | Палитра Cmd+K: поверхность **`Box`**, подпись **`Text`**. `items` / `groups`, фильтр — **`ActionList`** с `filterable`. Ширина как у **`Modal`** `md`. |

У **`Modal`** и **`Sheet`** только `onOpenChange(open)`: при закрытии приходит `onOpenChange(false)`. `scrollRef` ссылается на реальный scrollport внутреннего `Layout`, поэтому подходит виртуальному списку без поиска DOM-предка.

Начальный фокус у **`Overlay`**, **`Modal`** и **`Sheet`**: `initialFocusRef` → `autofocus` (у modal также стандартный React `autoFocus`) → контейнер панели с `tabIndex={-1}`. Контейнер не попадает в последовательный Tab-order; цикл Tab и возврат фокуса инвокеру после закрытия выполняет нативный `<dialog>`. Если ref-цель отсутствует, ещё не смонтирована или не фокусируется (например, `disabled` во время loading), используется `autoFocus` либо контейнер; поздняя асинхронная отрисовка не перехватывает фокус через ref. У modal содержимое перемонтируется после `showModal` при каждом открытии, поэтому обычный `<input autoFocus />` работает без потребительских обёрток; локальное состояние содержимого при этом сбрасывается. **`ConfirmDialog`** по умолчанию фокусирует безопасную отмену, а при переходе в `loading` переводит фокус с disabled кнопки на фактическую панель Overlay.

Для exit transition **`Overlay`**, **`Modal`**, **`Sheet`** и **`ConfirmDialog`** остаются смонтированными на весь lifecycle: закрытие выполняется через `open={false}`, без удаления компонента. У modal закрытие не меняет ключ содержимого: оно остаётся в DOM на время exit transition. Условный `{open && <Modal>}` не поддерживается для анимированного закрытия: React сразу удаляет native Top Layer, поэтому вместо такого рендера управляйте только пропом `open`.

---

## Навигация

| Компонент | Описание |
|-----------|----------|
| **Pagination** | Постраничная навигация; `page` — текущая страница. Без `children` — `Controls`; опционально `totalItems` / `pageSize` / `onPageSizeChange`. Составной: `Summary`, `Controls`, `PageSize`. |
| **Sidebar** | Составной: `Provider`, `Root`, `Header`, `Title`, `Content`, `Group`, `GroupLabel`, `Item`, `Footer`, `MobileTrigger`. Пункты меню — отдельные скруглённые плашки с Optical Bleed (`bleed` по умолчанию `md`), а не сплошная строка на всю колонку. `Provider` владеет `value` / `onChangeValue`, collapsed и mobile state; без него `Sidebar` создаёт собственный Provider. `mobileBreakpoint` по умолчанию `768` px; внешний `MobileTrigger` ставится в любой точке Provider. Выбор `Item` закрывает мобильный Sheet и вызывает один `onChangeValue`. Шапка, меню и футер — `Layout`; кнопка сворачивания — у верхнего края справа, в collapsed центрируется по горизонтали в колонке 64px. |
| **Steps** | Мастер: горизонтальный/вертикальный, статус шага; `value` — текущий индекс. `onStepClick` слушает список. Узел — `rootRef`. Ориентация, размер, соединители и статус — `data-*`. |
| **Tabs** | Список — **`SegmentedControl`** (`itemRole="tab"`): `items` на корне (`value`, `label`, `badge`, `badgeDot`, `disabled`). `Tabs.Panel` вкладывается в `Tabs` либо стоит рядом со списком внутри `Tabs.Root`; общие `value` / `defaultValue` / `onChangeValue` связывают триггер и панель через ID. Первая доступная вкладка становится fallback, disabled пропускается. `line` — черта у выбранной; `pill` сохранён как совместимый алиас `line` (гайд запрещает коробку-трек). Выбранная вкладка при hover получает тот же мягкий tint-фон, что и невыбранная. |

---

## Отображение данных

| Компонент | Описание |
|-----------|----------|
| **Table** | Один компонент: `columns` / `data` / `rowKey`, плюс `toolbar`, `loading`, `empty` (`title` / `description` / `action`) и `footer` (пагинация). Сортировка (клиент/сервер), выбор строк, раскрытие, липкие колонки, `density`, `variant` (`bordered` / `flush` — без внешней рамки внутри `Card`), resize и `rowActions` (`ActionListItem[]`). Опциональный `useVirtualizer` из `altum/hooks` включает окно строк в общем `tbody`, `estimateRowSize` задаёт оценку до измерения. `columns[].align` (`start` / `center` / `end`) выравнивает колонку; числовые колонки автоматически получают `end`. `loading` выставляет `aria-busy` на корне; один постоянный скрытый polite status содержит локализованный текст загрузки, а после перехода `loading: true → false` — одно сообщение с числом восстановленных строк. При первом монтировании без loading recovery не объявляется. При реальном горизонтальном overflow scrollport получает keyboard focus, имя региона и локализованное описание; на touch/coarse видна подсказка и тени фактических краёв прокрутки. Колесо над таблицей без собственного переполнения по вертикали прокручивает страницу или внешний контейнер. |
| **Timeline** | Вертикальный/горизонтальный, сворачиваемые подробности (`<details>`), `value` — id текущего шага. |
| **Card** | Составная поверхность: `Card.Header` / `Body` / `Footer` / `Media`. `variant` `outlined` (по умолчанию) / `elevated`, радиус `md`; `loading="spinner"` — настоящий `Spinner` поверх приглушённого контента, `loading="skeleton"` — замена `Card.Body` на `Skeleton` или `fallback`; слот `overlay`; интерактивность — `onClick` / `href` (`button` / `a`). Без секций padding применяется к корню. |
| **Accordion** | `Accordion.Item` — нативные `<details>` / `<summary>` с `title` и содержимым в `children`; браузер владеет Enter/Space, open и disclosure-семантикой. `flush` (по умолчанию) / `bordered`; `multiple`, отключённый пункт. Начальное открытие — `defaultOpenIds`; при `multiple={false}` общий `name` оставляет одну секцию, для старых Firefox/Safari есть fallback. Миграция внутренних селекторов: `button` / `[data-accordion-item][data-open]` → `summary` / `details[open]`; `headingLevel` (по умолчанию `3`) сохраняет семантический заголовок секции внутри `summary` для навигации по заголовкам. |
| **Collapse** | Управляемое раскрытие содержимого по высоте: `open`, без встроенного триггера и собственного состояния. Закрытый контент остаётся в DOM, но исключается из Tab и дерева доступности через `inert`; анимация отключается при `prefers-reduced-motion`. Для секций с заголовком и нативным disclosure — **Accordion**. |
| **Badge** | Неинтерактивный pill для счётчика, точки или короткого статуса: `size` `sm` / `md` / `lg` (18 / 20 / 22px; `dot` 6 / 8 / 10px), `position` `overlay` / `standalone`, `tone` (`neutral` / `brand` / `success` / `info` / `warning` / `danger`) и `appearance` (`solid` / `soft` / `outline` / `ghost`, дефолт `soft`); `dot` — отдельный флаг 100% solid цвета тона с 2px cutout-кольцом. `variant` удалён. Числовой `label` ограничивается через `max`; `children` — якорь overlay. Overlay использует внешнее surface-кольцо и `--altum-badge-overhang`, без hover/active/disabled. |
| **Avatar** / **AvatarGroup** | Размеры `xs`…`xl`, `shape` (`circle` для людей / `rounded` 8px для проектов), кольцо статуса, запасная иконка; группа с наложением, `max`, `size`, `spacing` и cutout-кольцом. |
| **Chip** | Отдельная контентная или интерактивная метка: `tone` (`neutral` / `brand` / `success` / `info` / `warning` / `danger`) и `appearance` (`solid` / `soft` / `outline` / `ghost`, дефолт `soft`); `variant` удалён. `size` `sm` / `md` / `lg` (22 / 26 / 30px), `icon`, `onRemove` / `onClick`; `mode="tag"` задаёт скруглённый pill-силуэт. Галочка выбранного чипа показывается только при `showCheck` (по умолчанию `false`), иначе `icon` остаётся на месте и ширина не меняется. Кнопка удаления — отдельная зона на внутреннюю высоту чипа со своим hover, без круглой подложки и левой рамки. Внутри **MultiSelect** действует переопределённая шкала 17 / 19 / 22px. Управляемый `selected` задаёт постоянное выбранное состояние (`aria-pressed` / `data-selected`) и не подменяется transient `:active`; remove не активирует сам chip. `preventBlur` отменяет `mousedown`, чтобы вставка переменной не забирала фокус у активного поля. **`ChipGroup`**: `gap`, `onSelect`, единый доступный label группы чипов. Для простого статусного pill без интерактивности используйте **Badge**. |
| **StatBadge** | Число + подпись без своей плашки: `size` (`sm` / `md` / `lg`), `align` (`start` по умолчанию / `center` / `end`) и `tone` (`neutral` / `success` / `warning` / `danger`; `variant` — deprecated-алиас). Тон красит только число. Для карточки метрики используйте **Card** + **StatBadge** + **Text size="xs"**. Счётчик и статус-слово — **Badge**. |
| **EmptyState** | Пустое состояние: иконка (`--altum-color-empty-icon`), заголовок, описание, действие; `size` для вложенных панелей. |
| **DescriptionList** | Список «ключ — значение» (`stacked` / `inline`, колонки). |
| **RelativeTime** | Относительное время («2 ч назад»). |
| **SortableList** | Перетаскивание любой модели `{id}`: `renderItem`, `variant` (`default` / `plain` для Item / SwipeToAction), `handleOnly`, перестановка с клавиатуры. Опциональный `useVirtualizer` из `altum/hooks` включает окно длинного списка (`estimateSize`, `height`); на время drag окно снимается. |
| **VirtualList** | Виртуализированный список: `items`, `height`, `estimateSize`, `scrollToIndex`, `onRangeChange`. Без `height` и `scrollElement`, при `useWindowScroll={false}` использует scrollport ближайшего `Layout` через `LayoutScrollContext`. |

---

## Типографика

На экране, который собираете сами, берите словарь **TYPE**: пресет задаёт кегль, вес и тег через `<Title {...TYPE.page}>` или `<Text {...TYPE.lead}>`. `Text` и `Title` без пресета — если нужен свой размер. У **Header**, **Modal.Header**, **Accordion**, **Alert** и **EmptyState** заголовок уже свой, поверх него пресет не кладут.

Тег заголовка зашит в роль, снаружи его не передают. На странице один `page` (`h1`). Секции под ним — `section` (`h2`). В диалоге заголовок — `modal` (`h2`), внутри карточки — `card` (`h3`).

| Роль TYPE | Где | Тег | Кегль / вес |
| --- | --- | --- | --- |
| `page` | Заголовок экрана | `h1` | 26 / semibold |
| `lead` | Один абзац под заголовком экрана | `p` | 15 / normal, вторичный цвет |
| `section` | Блок на странице: «Оплата», группа настроек | `h2` | 16 / semibold |
| `modal` | Заголовок диалога, шторки, подтверждения | `h2` | 18 / semibold |
| `card` | Карточка, аккордеон, заголовок строки | `h3` | 15 / semibold |
| `subtitle` | Пояснение сразу под заголовком | `p` | 13 / normal, вторичный цвет |
| `body` | Основной текст | `p` | 14 / normal |
| `label` | Подпись группы или подпись снаружи поля | `span` | 13 / medium |
| `caption` | Дата, счётчик, хинт | `p` | 12 / normal, приглушённый |
| `control` | Подпись элемента управления | `span` | 13 / medium |
| `eyebrow` | Надзаголовок, метка группы | `span` | 11 / medium, uppercase, muted |
| `kpi` | Крупная числовая метрика | `span` | 28 / semibold, tabular-nums |

Eyebrow — единственная роль с 11px. Число с подписью — **StatBadge** или **Card** + **TYPE.kpi**.

| Компонент | Описание |
|-----------|----------|
| **TYPE** / **TypePresetName** | Словарь пресетов и тип его ключей, экспортируются из `altum`. `page`, `modal`, `section`, `card` передаются в **Title**, остальные роли — в **Text**; это не React-компонент. |
| **Title** | Заголовки уровней `h1`–`h4`; `level` задаёт семантику и размер по умолчанию (26 / 16 / 15 / 15px), независимый `size` (`xs` / `sm` / `md` / `lg` / `xl`: 15 / 16 / 18 / 26 / 32px) перекрывает только визуальный кегль. 0-CSS прокси над **Text**: своего CSS-файла и класса у `Title` нет, `size` уходит в `data-title-size`, заголовочная типографика живёт в `Text`. |
| **Text** | Текстовый примитив (`--altum-color-*`, `--altum-g-font-*`), в том числе заголовочная типографика для `as="h1"`–`h6` и `data-title-size`. `size` `2xs` / `xs` / `sm` / `md` / `lg` / `xl` / `kpi`, `caps` включает uppercase + eyebrow-трекинг, `tabular` включает `tabular-nums`. `as="time"` принимает `dateTime`. Дефолт `as="span"` (inline); для блочного copy — `as="p"` / `as="div"`, иначе соседние `Text` склеятся в одну строку. |
| **Link** | Ссылка: `variant` `primary`\|`secondary`\|`muted`, `tone` `danger` (или `primary`/`secondary`/`muted`), `size` `xs`–`xl` (или inherit), `--altum-color-link-*`. Полиморфный `as`: `<Link as={RouterLink} to="/x">` или `as="button"`; пропсы и `ref` выбранного корня пробрасываются как есть. Slot/cloneElement не используются. |
| **Kbd** / **KbdGroup** | Отображение клавиш и сочетаний клавиатуры. |

---

## Раскладка

| Компонент | Описание |
|-----------|----------|
| **Header** | Шапка страницы: `Title` (по умолчанию 26px semibold), `Subtitle` (14px muted) и вкладки `Tabs` в одной колонке; заголовки `Modal` / `Sheet` по умолчанию 18px. |
| **Layout** | Панель: скролл на корне; `Header` / `Footer` sticky. `padding` 12 / 20 / 28px. У sticky `variant` красит фон после сдвига скролла. |
| **Flex** / **Flex.Item** | Единый flex-примитив: `direction`, `gap`, `align`, `justify`, `wrap`, `width`, `as`; у `Flex.Item` — `grow` / `shrink`. Заменяет набор специализированных layout-обёрток (см. [LAYOUT](./LAYOUT.md)). |
| **Grid** / **GridItem** | CSS Grid; скалярные `columns` / `span`, `mode` autoFit/autoFill. |
| **Container** | Колонка с max-width (`sm`…`xl` / `full`), `padded` и `verticalPadding`; `verticalPadding` — оболочка страницы с вертикальными отступами. |
| **Box** | Поверхность (`outlined` / `elevated` / `floating` / `tinted` / `secondary` / `muted` / `glass` / `overlay` / `ghost` / `plain`). Красит только себя; потомки остаются на глобальных токенах. |
| **Separator** | Разделитель: `orientation` horizontal \| vertical, текст (`children`), отступы `start` / `end`. |
| **Item** | Строка: `media` / `mediaVariant`, `title`, `description`, `actions`; `wrap` переносит длинный текст вместо ellipsis; `divider` рисует явный разделитель снизу; поверхность — `tone` × `appearance` из `surfaceRecipe` (дефолт `neutral` + `ghost`), без `Box` и hover-псевдоэлементов. `interactive` включает hover, курсор и клик; без него строка статична. Preview вложения вынесен в отдельный `PreviewTile`. |
| **AspectRatio** | Обёртка с `aspect-ratio` (16:9 / 1:1). |
| **Media** | img/video-превью с `aspect-ratio`. |

---

## Медиа

| Компонент | Описание |
|-----------|----------|
| **ImageGallery** | Галерея: `images`, chrome `default` \| `none`, `showNav` / `showThumbnails` / `showCounter`. |
| **ImageCrop** | Обрезка изображения. Шапка и кнопки — разметка компонента, заголовок — **`Title`**. |
| **FileUploader** | Зона выбора и перетаскивания файлов: `accept` / `multiple` / `maxSize`, прогресс и ошибки через **`FileList`**; `onFiles` / `onChangeValue` отдают нативный `FileList`. |
| **FileList** | Список загрузок на **`Attachment`**: progress / retry / remove через `FileList.Item`; `previewUrl` — горизонтальная строка с миниатюрой 40×40 и отдельным прогрессом; у `Item` ref — `rootRef` (`itemRef` — deprecated-алиас). |
| **Attachment** | Карточка файла: строка на `Item` + статус загрузки (`idle` / `uploading` / `error` / `done`). Вариант `preview` — отдельный `PreviewTile`: квадратное изображение с подписью и действиями поверх фото. Действия в слоте — icon-only **`Button`**. |

---

## Графики

| Компонент | Описание |
|-----------|----------|
| **LineChart** | SVG-линейный график без внешних chart-библиотек; `showValues` и `showHoverValue` паритетны `BarChart`. |
| **BarChart** | Столбчатый SVG-график; `showHoverValue`. |
| **DonutChart** | Кольцевая диаграмма + легенда; `hoverExpand`. |

---

## Переписка / AI-лента

| Компонент | Описание |
|-----------|----------|
| **Bubble** | Пузырь сообщения: `variant` default/outgoing/incoming/system, `align`, `group`, `reactions`, `collapsible`. |
| **Marker** | Системная заметка / status / bordered row / labeled separator; `icon`, `shimmer`, `children`. |

---

## Mobile

| Компонент | Описание |
|-----------|----------|
| **SafeArea** | Отступы под notch / home-indicator (`env(safe-area-inset-*)`). |
| **PullToRefresh** | Жест «потянуть, чтобы обновить» для контейнера с прокруткой. |
| **SwipeToAction** | Сенсорная обёртка: свайп раскрывает действия (iOS). Узел — `rootRef`. Жест пишется в DOM, полный свайп — `data-full-swipe-active`. После threshold и при прямом клике callback действия вызывается сразу, без ожидания анимации закрытия. |

---

## Обратная связь

| Компонент | Описание |
|-----------|----------|
| **Spinner** | Индикатор загрузки: `spin` \| `dots`; размеры `sm` \| `md` \| `lg`. |
| **Skeleton** | Плейсхолдер; `variant` `block` / `text` / `avatar` / `card` / `table`. |
| **Progress** / **ProgressCircle** | `size`, `tone` (`auto` / `brand` / `success` / `warning` / `danger` / `info`; `auto` → `success` при 100%), `showValueText`, indeterminate, labels; у круга `diameter` перекрывает токен размера. |
| **Alert** | `title`, `description`, `icon` (`null` скрывает), `actions`, `onClose`; `children` — текст; `tone` (`neutral` / `brand` / `info` / `success` / `warning` / `danger`), `size`, `layout` block/inline, `colSpan` (`1 | 2 | 'full'`); рамки и статусной полосы нет — тон задаёт мягкая заливка, outline/ghost-кнопки согласованы с тоном. В тёмной теме `warning` блока среднего/крупного размера — нейтральная карточка `surface` с иконкой в tone; цветная заливка остаётся только у `size="sm"` / `layout="inline"`. |
| **Notification** | Карточка: `title`, `description`, `actions`, `tone` (`neutral` / `info` / `success` / `warning` / `danger`). Императивно: `NotificationProvider` + `notify()`. Декларативно: `Notification.Viewport`. |
| **Toast** / **ToastProvider** / **toast()** | Публичные алиасы **`Notification`**, **`NotificationProvider`** и **`notify()`**: та же реализация и типы (`ToastProps`, `ToastItem`, `ToastInput`). |
| **NotificationProvider** | Контекст императивных тостов: `notify()`, `dismiss()`, очередь и позиция. Требует смонтированного провайдера. |

---

## Инфраструктура

| Экспорт | Описание |
|---------|----------|
| **FieldBaseButton** / **FieldBaseIcon** | Публичные chrome-примитивы поля: кнопка (крестик, шеврон, степпер) и иконка с токенным размером. Нужны для собственных `prefix` / `postfix` у **`TextField`** и производных; готовые поля используют их внутри. |
| **ThemeProvider** | Светлая/тёмная тема, `applyTo`, `labelPosition`, `density` (`compact` / `spacious`) и `shape` (`pill`). Подробности — [THEMING.md](./THEMING.md). |
| **LocaleProvider** | Локаль и переводы встроенных строк (`locale="ru" \| "en"`, опциональный `messages`). |
| **useLocale** / **useT** | Хук `{ locale, messages, t }` / только `t`; публикуются из client-входа `altum` (чистый `altum/locales` хуков не экспортирует). |
| **ru** / **en** | Встроенные словари. |
| **useFormSummary** | Итог ошибок формы и фокус на первом невалидном поле: `errors`, `formRef`, `items`, `count`, `summaryId`, `focusFirstError`; вызывается из `handleSubmit(onValid, onInvalid)`. |
| **useTheme** | Хук `{ theme, setTheme, toggleTheme, labelPosition }` внутри `ThemeProvider`. |
| **useVirtualizer** | Импорт из `altum/hooks` вместе с типами `UseVirtualizerHook`, `UseVirtualizerOptions`, `VirtualizerInstance`, `VirtualizerRange`. Опции: `count`, `estimateSize`, `overscan`, `gap`, собственный `height` + `listElement`, внешний `scrollElement` или `useWindowScroll`; без них используется scrollport ближайшего Layout. Возвращает `range`, `totalSize`, `startOffset` / `endOffset`, `getItemRef`, `scrollToIndex` / `scrollToOffset` и `getScrollElement`; ResizeObserver уточняет высоты. Тот же хук инъектируется в Listbox, SortableList, Table и Select через проп `useVirtualizer`. |
| **required** / **fieldRules** | Правила из `altum/hooks`: по умолчанию строка из пробелов считается пустой, `0` и `false` — непустыми. У `required(message, {trim: false})` обрезка пробелов отключается; у `fieldRules({required})` trimming всегда включён. |
| **VisuallyHidden** | Контент только для скринридеров (скрыт визуально). |
| **LiveRegion** | Скрытая область: озвучивает `message`. `politeness` `polite` / `assertive`. Пустое сообщение ничего не рендерит. |
| **SkipLink** | «Перейти к содержимому» (виден при фокусе). |
