# Темизация altum

altum использует **CSS custom properties** для дизайн-токенов. Компоненты читают семантические `--altum-*`; их состояния вычисляются через `color-mix()`, `rgb(from …)` и общие локальные переменные `--_bg`, `--_fg`, `--_bd`, `--_tone`.

Визуальное направление — спокойная desktop-like эстетика с primary steel, читаемой иерархией, контрастом WCAG AA и `prefers-reduced-motion` для необязательной анимации.

## Быстрый старт

Оберните приложение в `ThemeProvider` (установка — [README](../README.md)). Стили инжектятся из JS — отдельный `styles.css` не нужен. По умолчанию `applyTo="wrapper"`. Для порталов (`Modal`, `Sheet`, выпадающие панели, `Notification`) используйте **`applyTo="document"`**, чтобы класс и `data-theme` попали на `html` / `body`. Синхронизация идёт в `useLayoutEffect`.

```tsx
const [theme, setTheme] = useState<Theme>(() => readStoredTheme() ?? 'light');

return (
  <ThemeProvider theme={theme} onThemeChange={setTheme} applyTo="document">
    <App />
  </ThemeProvider>
);
```

Неконтролируемый `initialTheme` — снимок на момент монтирования. Чтобы избежать FOUC до гидратации React, заранее задайте `document.documentElement.dataset.theme` и класс темы из сохранённого значения.

```tsx
const {theme, toggleTheme} = useTheme();
```

## Переопределение токенов

Переопределяйте семантику на `:root`, обёртке или вложенной области после монтирования `ThemeProvider`. Публичные компонентные токены `--altum-[component]-*` предназначены для геометрии и осознанной настройки chrome; приватные `--_bg`/`--_fg`/`--_bd`/`--_tone` являются внутренним вычислительным контрактом.

```css
.my-app {
  --altum-color-brand: light-dark(#475569, #4f6380);
  --altum-color-bg: light-dark(#f9fafc, #0c0e11);
  --altum-color-surface: light-dark(#ffffff, #14161a);
  --altum-color-text: light-dark(#101823, #eef0f4);
  --altum-color-input-border: light-dark(rgb(15 23 42 / 0.18), rgb(238 242 246 / 0.14));
  --altum-control-height-md: 36px;
}
```

При необходимости можно сослаться на токены приложения. Для обеих тем задавайте оба значения через `light-dark()` либо собственные правила с соответствующим `color-scheme`.

```css
.my-app {
  --altum-color-brand: light-dark(var(--brand-primary-light), var(--brand-primary-dark));
}
```

## Источник и генерация

Единственный источник истины — `src/tokens/tokens.ts`: чистые объекты `scale`, `semantic`, `light`, `dark`. Из них генератор создаёт `src/styles/tokens.css` (`@layer altum.tokens`, `[data-theme]`, dark-overrides и `color-scheme`) и `src/tokens/tokenNames.ts` (строгий union `AltumTokenName`). Ручная правка сгенерированных файлов запрещена:

```sh
npm run build:tokens        # tokens.ts → tokens.css + tokenNames.ts
npm run build:tokens:check  # diff-проверка; входит в npm test
```

`tests/unit/theme-tokens.spec.ts` проверяет совпадение `tokens.css` с `tokens.ts`, ссылки `var()` и структуру темы. После изменения палитры обновите `color-map.data.js` командой `npm run build:color-map`; сама карта состояний сверяется с `color-map.json` / `color-map.html`.

## Цветовое ядро: 57 токенов

Основной блок `[data-theme]` объявляет `color-scheme: light dark`. Светлое и тёмное значения цветовых пар генерируются в `light-dark(light, dark)` из `light`/`dark`; явные `[data-theme='light']` и `[data-theme='dark']` меняют только `color-scheme`; второй матрицы цветовой темы нет. Нецветовые dark-значения (тени и tint-проценты) вынесены в `dark` и генерируются в dark-блоки.

Поверхности, текст, brand и статусы заданы точными HEX в `light-dark()`; `--altum-h: 257` остаётся справочным оттенком Slate для OKLCH-вычислений в компонентах. Рамки — полупрозрачные `rgb()` по цвету чернил, поэтому одинаково читаются на любой поверхности. Первичный brand в светлой теме неизменен: `#475569`.

| Группа | Токены и значения |
| --- | --- |
| Поверхности | `bg`: `#f9fafc` / `#0c0e11`; `surface`: `#ffffff` / `#14161a`; `surface-elevated`: `#ffffff` / `#1b1e22`; `surface-field-elevated`: `#ffffff` / `#202328`; `surface-subtle`: `#f0f3f6` / `#1f2226`; `surface-hover`: `#e9ecf1` / `#25292d`; `surface-active`: `#dfe4ea` / `#191b1f`; `glass-bg`: `rgb(255 255 255 / .78)` / `rgb(27 30 34 / .72)` |
| Текст | `text`: `#101823` / `#eef0f4`; `text-secondary`: `#3e4650` / `#b6bbc2`; `muted`: `#616872` / `#878d94`; `input-placeholder`: `#6f757d` / `#7c8188` |
| Границы | `border-hairline`: `rgb(15 23 42 / .055)` / `rgb(238 242 246 / .045)`; `border`: `.09` / `.075`; `border-strong`: `.15` / `.12`; `input-border`: `.18` / `.14`; `input-border-hover`: `.30` / `.24`; `focus-border`: `#556377` / `#637691`; `scrollbar` / `scrollbar-hover`: `.14` / `.28` |
| Brand / ссылка | `brand`: `#475569` / `#4f6380`; `brand-hover`: `#35455b` / `#5e7495`; `brand-active`: `#28374e` / `#40526c`; `brand-selected`: `#1e2d43` / `#364760`; `brand-text`: `#ffffff` / `#f8fafc`; `brand-fg`: `#3c4758` / `#9ab1d3`; `link: var(--altum-color-brand-fg)` |
| Статусы | `success`: `#08724e` / `#65c89b`; `info`: `#185fb0` / `#83b4f3`; `warning`: `#945406` / `#e6be68`; `error`: `#a62e3e` / `#ed8a8e`; `danger`: `#a62e3e` / `#9c3b44`; `danger-hover`: `#92182e` / `#b34b53`; `danger-active`: `#800021` / `#852d36`; у каждого статуса есть `-fg` |
| Сегменты | `segment-track`: `rgb(15 23 42 / .055)` / `rgb(0 0 0 / .28)`; `segment-active`: `#ffffff` / `#23262a`; `--altum-ring-segment-active`: тонкий inset `6%` в светлой теме и прозрачный (визуально `none`) в тёмной |
| Disabled / Readonly | `disabled-bg`: `#f0f3f6` / `#101215`; `disabled-fg`: `#9499a0` / `#55585e`; disabled-контролы рисуют `border: 0`, `disabled-border` объявлен deprecated; `--altum-color-status-warning-ctrl` удалён, всего **57** семантических color-токенов; `readonly-*` сохранены |
| Tooltip / scrim | `tooltip-bg`: `light-dark(#101823,#1b1e22)`; `tooltip-fg`: `#f8fafc`; `--altum-overlay-scrim`: `light-dark(rgb(15 23 42 / .36), rgb(4 6 10 / .58))` |
| Focus | `focus-ring-color`: `var(--altum-color-focus-border)` — спокойное кольцо без ослепления; `focus-gap-color`: `var(--altum-color-bg)` — зазор двойного кольца (композиционный алиас, в **57** color-токенов не входит) |
| Charts | `chart-1..6`: `#4f6d97/#769acd`, `#1f7e59/#4aae82`, `#975c00/#d9a84e`, `#0074a7/#4ea2d4`, `#aa4752/#df7e85`, `#6d5fa3/#998dd1`; `chart-neutral`: `#64748b/#94a3b8` — пустые серии и fallback |

В таблице общий префикс `--altum-color-` опущен, кроме `--altum-overlay-scrim` и `--altum-focus-ring-color`. Например, `brand` означает `--altum-color-brand`. Алиас `--altum-scrim` удалён: используйте `--altum-overlay-scrim`.

`chartSeriesColor()` берёт `chart-1..6` для обычных серий и `--altum-color-chart-neutral` для пустых (`BarChart`/`LineChart` без данных, `DonutChart` с нулевым сегментом); все шесть цветов палитры подключены в `src/base/ChartBase/colors.ts`.

Библиотека остаётся без runtime-зависимостей и не поставляет веб-шрифты: подключите self-hosted `Inter Variable` с кириллицей и начертаниями `400;500;600`, а для кода — `JetBrains Mono`. `Plus Jakarta Sans` не используйте для кириллицы: у него нет кириллических глифов.

Базовые состояния brand и danger вынесены в токены (`-hover`, `-active`, `-selected`), а не в component state matrix. Прозрачности tint-состояний заданы нецветовыми токенами `--altum-tint-{soft,rest,hover,active,status,affix-hover,affix-active}` с `darkValue`: компоненты смешивают цвет с `var(--altum-tint-*)`. Warning использует `--altum-tint-status` (8% / 9%), чтобы не получать коричневый на тёмной поверхности. `--altum-tint-selected` и `--altum-tint-warning` сохранены как deprecated-алиасы. Primary остаётся steel `#475569` / `#4f6380` согласно `REQUIREMENTS.md` §3.

## Нецветовые dark-override

Отдельные значения в `dark` имеют `--altum-shadow-dropdown` (другая длина и размытие) и tint-прозрачности (проценты нельзя задавать через `light-dark()`). Генератор выпускает dark-значения одновременно для `[data-theme='dark']` и `prefers-color-scheme: dark`:

| Токен | Light | Dark |
| --- | --- | --- |
| `--altum-shadow-dropdown` | `0 4px 12px rgba(15, 23, 42, .08), 0 1px 2px rgba(15, 23, 42, .04)` | `0 12px 32px rgba(0, 0, 0, .45)` |
| `--altum-tint-{soft,rest,hover,active,status,affix-hover,affix-active}` | `9 / 11 / 17 / 22 / 8 / 8 / 13%` | `11 / 15 / 22 / 28 / 9 / 11 / 16%` |

CSS-слои объявлены в точке входа в порядке `altum.reset → altum.tokens → altum.base → altum.recipes → altum.components → altum.overrides`; `tokens.css` живёт в `altum.tokens`, общие рецепты — в `altum.recipes`, компонентные стили — в `altum.components`, а focus-ring — в `altum.overrides`, поэтому внешний `className` и слои не борются специфичностью. `--altum-focus-ring-width` равен `2px` в обеих темах. `ThemeProvider` выставляет `data-focus-modality="pointer" | "keyboard"` на `document.documentElement` и на свой корень; переключение делает один глобальный слушатель `pointerdown`/`keydown` (~15 строк, без per-component хуков). Корневые `Button`, `ButtonGroup`, `SegmentedControl`, `PopupSwitch`, `Chip` и `Link` используют общее внешнее двойное кольцо `focusRing.outerDouble`; внутренние controls, toggle-box, affix-кнопки и `focusRing.outline` (`:focus-visible ~ &`) — то же двойное кольцо (зазор 1px, внешнее кольцо 3px, спокойный `focus-border`). Пункты списков/таблиц получают внутреннее кольцо `focusRing.inset` с `outline-offset: -2px`, чтобы не обрезаться `overflow: hidden`; pointer-фокус полей остаётся спокойным кольцом без двойного кольца.

| Режим | Поля формы | Кнопки, чипы, тогглы | Встроенный фильтр `CommandPalette` / `ActionList` |
| --- | --- | --- | --- |
| `pointer` | `focus-border` + кольцо `0 0 0 1px focus-border` | без focus ring | без внешней рамки и кольца |
| `keyboard` (`:focus-visible`) | двойное кольцо `1px` gap (`--altum-focus-gap-color`) + `3px` `--altum-focus-ring-color` | то же двойное кольцо | только `border-bottom-color: var(--altum-color-focus-border)` |
| `forced-colors` | системный `outline: Highlight` + `border-color: ButtonText` | системный `outline: Highlight` | нижняя линия + системный `Highlight` |

Один DOM-узел получает кольцо только из одного источника; эмулируемый focus в stories повторяет реальный `:focus-visible`.

## Геометрия и motion

| Группа | Основные токены / контракт |
| --- | --- |
| Радиусы | `--altum-radius-control` / `surface` / `large`: 8 / 12 / 16px; `radius-button` / `radius-chip`: 8 / 6px; примитивы `--altum-g-radius-{xs,sm,md,lg,xl}`: 4 / 5 / 8 / 12 / 16px |
| Контролы | `--altum-control-height-sm/md/lg`: 32 / 36 / 42px; размеры, padding, gaps и icon size имеют суффиксы `sm/md/lg`; иконки контролов 13 / 14 / 16px, gap 5 / 6 / 8px, toggle-box 16 / 18 / 20px, Switch `32×18 / 40×22 / 48×26px` |
| Иконки | `--altum-icon-xs/sm/md/lg`: 12 / 14 / 16 / 20px; вместо вычитания `control-inset` из размера иконки |
| Bleed | `--altum-bleed-sm/md/lg`: 8 / 12 / 16px |
| Поля | `--altum-field-label-top-*`: 3 / 5 / 6px, `--altum-field-pad-top-*`: 14 / 17 / 19px, `--altum-field-pad-bottom-*`: 3 / 4 / 5px, `--altum-field-float-height-{sm,md,lg}`: 36 / 42 / 48px для floating label (`min-height` — алиасы); `--altum-field-affix-inset`: 4px (`sm`/`md`) / 5px (`lg`), `--altum-field-icon-inset-*`: 10 / 12 / 14px, `--altum-field-affix-gap-*`, `--altum-field-surface-bg` и `--altum-field-surface-elevated` → `--altum-color-surface-field-elevated` (`#202328` в dark для полей внутри overlay); `--altum-field-width-default`: 320px |
| Chips | Отдельный Chip: 22 / 26 / 30px (`--altum-chip-height-*`); встроенные MultiSelect chips: 17 / 19 / 22px, remove target 15 / 17 / 18px |
| Типографика | `--altum-font-sans` (`Inter Variable`, `Inter`, системный fallback) и `--altum-font-mono` (`JetBrains Mono`, fallback); шкала `2xs` / `xs` / `sm` / `base` / `md` / `lg` / `xl` / `2xl` / `3xl` / `4xl`: 11 / 12 / 13 / 14 / 14 / 15 / 16 / 18 / 26 / 32px; weights 400 / 500 / 600 (700 запрещён в UI) |
| Overlays | `--altum-dialog-max-width-sm/md/lg`: 440 / 520 / 720px; `--altum-overlay-offset-popover`: 6px |
| Тени | `--altum-shadow-surface`: `0 1px 2px light-dark(rgb(15 23 42 / .04), transparent)`; `shadow-dropdown`: светлая глубина `0 4px 12px` + `0 1px 2px`, тёмный blur `0 12px 32px`; `shadow-lg` — глубокая тень. Верхний `inset 0 1px 0` удалён из всех теней |
| Z-index | Строгая шкала `--altum-z-base/sticky/header/overlay/popover/toast/skip`: 0 / 20 / 30 / 100 / 120 / 140 / 200; `--altum-g-z-*` — внутренние слои компонентов; native `<dialog>` управляет modal top layer |
| Motion | `--altum-motion-overlay`: 0.2s, `--altum-motion-overlay-ease`: `cubic-bezier(0.22, 1, 0.36, 1)`; микро-отклик `--altum-transition-smooth`: 0.14s ease; reduced-motion отключает необязательные transitions |

`ThemeProvider` принимает `density` (`compact` / `spacious`) и `shape` (`pill`), которые выставляют `data-density` / `data-shape` на обёртке или `html` / `body`. `Table` дополнительно поддерживает собственный `density="compact"` для геометрии строк. Полный набор нецветовых значений находится в `src/tokens/tokens.ts`.

Токены `--altum-shadow-brand` и `--altum-color-status-warning-ctrl` удалены: для текста warning используйте `--altum-color-status-warning-fg`. Шкала отступов ограничена шагами `0_5` / `1` / `1_5` / `2` / `2_5` / `3` / `4` / `5` / `6` / `7` / `8` / `9` / `10` (2–40px); неиспользуемые `--altum-control-height-xs`, `--altum-g-space-12/16`, `--altum-g-font-size-md` и `--altum-sortable-shadow-dragging` удалены. `--altum-color-chart-neutral` возвращён как fallback пустых серий графов.

## Floating label и мобильные контракты

`TextField` и все его наследники сохраняют встроенный floating label. Компактная шкала полей: высота 36 / 42 / 48px (`sm/md/lg`), padding-top 14 / 17 / 19px, padding-bottom 3 / 4 / 5px, поднятый лейбл 10.5 / 11 / 11.5px. `floating md` (42px) ставится в пару с `Button size="lg"` (42px), а `labelPosition="top"` (36px) — с `Button size="md"` (36px). Top/inline-подписи вынесены из chrome в корневую сетку без `!important`. Prefix/postfix, значение, placeholder, chips и helper не должны пересекаться; текстовые аффиксы получают `12px` от рамки, а `4px` — только соседняя `affixButton`. На узком экране поля и соседние controls ограничиваются доступной шириной, а встроенные MultiSelect chips используют отдельную компактную шкалу.

Адаптация реализуется через CSS `@media` / `@container`. `Dropdown`, `Modal`, `Sidebar` и `Sheet` используют мобильную панель/прокрутку без зависимости критических действий от hover. Корневые интерактивные элементы сохраняют видимый keyboard focus и touch-доступные зоны; соответствующие behavior/visual tests проверяют mobile, focus, forced-colors и dark states.
