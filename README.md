# altum (altum-ui)

Библиотека React + TypeScript-компонентов: CSS Modules, дизайн-токены через `ThemeProvider`, адаптация оверлеев под мобильный sheet, плавающие лейблы. Без Tailwind, Radix и headless UI.

**Peer-зависимости:** React 18 или 19. Только ESM.

```bash
npm install altum react react-dom
```

```tsx
import {Button, Modal, ThemeProvider, LocaleProvider} from 'altum';
import {useMediaQuery} from 'altum/hooks';
import {cn} from 'altum/utils';
import {IconSearch} from 'altum/icons';

export function App() {
	return (
		<ThemeProvider applyTo="document">
			<LocaleProvider locale="ru">
				<Button>Сохранить</Button>
			</LocaleProvider>
		</ThemeProvider>
	);
}
```

## Точки входа

| Импорт | Содержимое |
|--------|------------|
| `altum` | Компоненты, `ThemeProvider`, `LocaleProvider`, словари `ru` / `en` |
| `altum/hooks` | Универсальные хуки (`useMediaQuery`, `useOutsideClick`, …) |
| `altum/utils` | Хелперы (`cn`, `pick`, `omit`, `set`, таймзоны) |
| `altum/icons` | Каталог иконок (не реэкспортируется из главного барреля) |
| `altum/locales` | Чистые словари `ru` / `en`, `translate` и типы для строк приложения (без client-хуков) |

Стили подключаются вместе с JS-модулем. Оберните приложение в `ThemeProvider`. Для порталов (`Modal`, `Sheet`, выпадающие панели) используйте `applyTo="document"`. Императивным тостам нужен смонтированный `NotificationProvider`.

Видимость оверлея: `open` + `onOpenChange`. Держите компонент смонтированным (`open={false}` всё равно проигрывает выход; `{open && <Modal>}` — нет).

Раскладка и связи: `Flex` / `Flex.Item` вместо набора layout-обёрток; триггеры `Popover`, `Dropdown`, `Menu`, `Popconfirm` и `Tooltip` — render-prop `(props, ref) => …`; `Link` полиморфен через `as` (`<Link as={RouterLink} to="/x">`); действия `Overflow` задаются `items={[...]}`. Подробности — [LAYOUT.md](docs/LAYOUT.md), [COMPONENTS.md](docs/COMPONENTS.md), [MIGRATION.md](docs/MIGRATION.md).

## Локализация

`LocaleProvider` задаёт язык встроенных строк компонентов. Свои тексты переводите через `altum/locales`: словарь по кодам `ru` / `en` и `translate`. Текущая локаль — `useLocale()` из `altum`.

Строка поддерживает подстановку `{name}`. Если значение — объект `{one, few, many}`, форма выбирается по `params.count` (для английского используются `one` и `many`).

```tsx
import {LocaleProvider, useLocale} from 'altum';
import {translate, type LocaleCode, type MessageTree} from 'altum/locales';

const appMessages = {
	ru: {
		greeting: 'Привет, {name}',
		files: {
			one: '{count} файл',
			few: '{count} файла',
			many: '{count} файлов',
		},
	},
	en: {
		greeting: 'Hello, {name}',
		files: {
			one: '{count} file',
			few: '{count} files',
			many: '{count} files',
		},
	},
} satisfies Record<LocaleCode, MessageTree>;

function FilesLabel() {
	const {locale} = useLocale();
	return <span>{translate(appMessages[locale], 'files', {count: 2}, locale)}</span>;
}

export function App() {
	return (
		<LocaleProvider locale="ru">
			<FilesLabel />
		</LocaleProvider>
	);
}
```

Словари библиотеки — `ru`, `en` и `builtInMessages`. Точечная замена встроенных фраз — проп `messages` у `LocaleProvider`.

## Поддержка браузеров

Библиотека использует нативные платформенные API и не содержит полифилов:

| API | Chrome | Safari | Firefox |
|-----|--------|--------|---------|
| `<dialog>` / `showModal` | 37+ | 15.4+ | 98+ |
| Popover API | 114+ | 17+ | 125+ |
| CSS Anchor Positioning | 125+ | 26+ | 148+ |
| `:has()` | 105+ | 15.4+ | 121+ |
| `color-mix()` | 111+ | 16.2+ | 113+ |
| `@starting-style` | 117+ | 17.5+ | 129+ |
| `field-sizing` | 123+ | 26.2+ | 152+ |

**Минимум: Chrome/Edge 125+, Safari 26+, Firefox 148+.** Это же зафиксировано в `browserslist`.

Деградации вне минимума:

- без Popover API панель не открывается; это ниже зафиксированного минимума, JS-фоллбэка нет;
- без Anchor Positioning (например, Chrome 114–124) панель показывается по центру вьюпорта, мобильная шторка остаётся снизу;
- без `@starting-style` вход/выход оверлеев происходит без анимации;
- без `field-sizing` `TextareaField` с `autoresize` не растёт от контента (работает `rows`/`min-height`).

Визуальные эталоны сняты в Chromium/darwin; для Linux/Windows визуальный контур требует отдельных эталонов.

## SSR / RSC / CSP

- Компоненты рендерятся на сервере (`renderToString`), но CSS Modules инжектятся при импорте на клиенте. В SSR-разметке нет `<style>`: до гидратации возможен FOUC, поэтому стили стоит подгружать до первого рендера (preload) или ограничить SSR-разметку оболочкой.
- `useLayoutEffect` в части компонентов даёт предупреждения React на сервере; они не ломают разметку.
- `altum/locales` — чистый вход без `'use client'`: `ru`, `en`, `builtInMessages`, `translate` и `deepMergeMessages` можно импортировать в Server Component. Хуки `useLocale` / `useT` остаются в client-входе `altum` (`dist/locales/localeContext.js` помечен `'use client'`).
- CSS инжектится через constructed stylesheets (`adoptedStyleSheets`). Отдельный nonce-параметр пока не поддерживается; при строгом `style-src` используйте `unsafe-inline` для стилей библиотеки или дождитесь опции статического CSS.

## Версионирование

Пакет в `0.x`: минорные версии могут содержать несовместимые изменения. Ломающие правки сопровождаются таблицей миграции в [docs/MIGRATION.md](docs/MIGRATION.md). Патч-версии — только исправления.

## Документация

- [Компоненты](docs/COMPONENTS.md)
- [Темизация](docs/THEMING.md)
- [Раскладка](docs/LAYOUT.md)
- [Иконки](docs/ICONS.md)
- [Changelog](CHANGELOG.md)

```bash
npm start          # Storybook :6006 (toolbar → Тема)
npm run build      # dist + типы
npm test           # Playwright против статического Storybook
```
