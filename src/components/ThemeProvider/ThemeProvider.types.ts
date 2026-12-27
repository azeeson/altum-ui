import type React from 'react';
import type {ComponentPropsWithoutRef, Ref} from 'react';
import type {FieldLabelPosition} from '../../types';

/** Активная цветовая схема приложения: светлая или тёмная. */
export type Theme = 'light' | 'dark';

/** Куда применять классы темы и `data-theme`. */
export type ThemeApplyTarget = 'wrapper' | 'document';

/** Плотность контролов (data-density). */
export type ThemeDensity = 'default' | 'compact' | 'spacious';

/** Форма контролов (data-shape). */
export type ThemeShape = 'default' | 'pill';

export interface ThemeProviderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	/**
	 * Неконтролируемая начальная тема (снимок на момент монтирования).
	 * Игнорируется, если задана `theme`. Чтобы отреагировать на хранилище после монтирования, передайте контролируемую `theme`
	 * или перемонтируйте с `key={storedTheme}`.
	 * @default 'light'
	 */
	initialTheme?: Theme;
	/**
	 * Контролируемая тема. Если задана, провайдер зеркалит это значение и вызывает `onThemeChange` из `setTheme`.
	 */
	theme?: Theme;
	/** Срабатывает при смене темы через `setTheme` / `toggleTheme` (контролируемый или нет). */
	onThemeChange?: (theme: Theme) => void;
	/**
	 * Куда применять классы темы и `data-theme`.
	 * - `'wrapper'` (по умолчанию) — только на обёртку провайдера;
	 * - `'document'` — только на `document.documentElement` и `document.body` (порталы на `body`). Обёртка классы темы не получает, чтобы токены с `body` доходили до детей.
	 * @default 'wrapper'
	 */
	applyTo?: ThemeApplyTarget;
	children: React.ReactNode;
	/** Размещение подписей полей по умолчанию. @default 'floating' */
	labelPosition?: FieldLabelPosition;
	/** Плотность контролов (data-density). @default 'default' */
	density?: ThemeDensity;
	/** Форма контролов (data-shape). @default 'default' */
	shape?: ThemeShape;
	/** DOM-узел обёртки. */
	rootRef?: Ref<HTMLDivElement>;
}
