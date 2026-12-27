import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';

export type TitleSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Свойства `Title`.
 * Патчит нативные HTML-атрибуты заголовка (`id`, `title`, `aria-*`, …).
 */
export interface TitleProps extends Omit<ComponentPropsWithoutRef<'h2'>, 'color'> {
	level?: 1 | 2 | 3 | 4;
	/**
	 * Визуальный кегль независимо от семантического `level`.
	 * Без значения размер берётся из уровня заголовка.
	 */
	size?: TitleSize;
	/**
	 * Начертание. Уровни 1–3 по умолчанию `semibold`, уровень 4 — `medium`.
	 * `bold` — устаревший алиас `semibold`.
	 */
	weight?: 'normal' | 'medium' | 'semibold' | 'bold';
	/** DOM-узел заголовка. */
	rootRef?: Ref<HTMLHeadingElement>;
}
