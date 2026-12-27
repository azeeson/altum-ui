import type {ComponentPropsWithoutRef, Ref} from 'react';

export type TextSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'kpi';
/** @deprecated `bold` оставлен алиасом `semibold` (вес 600). */
export type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold';

/** Закрытый набор тегов для `Text`: строчный/абзацный текст, не заголовки. */
export type TextAs =
	| 'span'
	| 'p'
	| 'div'
	| 'label'
	| 'strong'
	| 'em'
	| 'small'
	| 'code'
	| 'kbd'
	| 'mark'
	| 'time'
	| 'pre'
	| 'blockquote'
	| 'h1'
	| 'h2'
	| 'h3'
	| 'h4'
	| 'h5'
	| 'h6';


/**
 * Свойства `Text`.
 * Патчит нативные HTML-атрибуты (`id`, `title`, `role`, …); `color` — токен библиотеки.
 */
export interface TextProps extends Omit<ComponentPropsWithoutRef<'span'>, 'color'> {
	size?: TextSize;
	weight?: TextWeight;
	/** Преобразовать текст в uppercase с трекингом eyebrow. */
	caps?: boolean;
	/** Табличные цифры: одинаковая ширина знаков для числовых колонок. */
	tabular?: boolean;
	/** Значение `<time>` для `as="time"`. */
	dateTime?: string;
	as?: TextAs;
	color?: 'primary' | 'secondary' | 'tertiary' | 'muted' | 'info' | 'success' | 'warning' | 'error' | 'disabled';
	/** Внутренний маркер кегля `Title`; не использовать вручную. */
	'data-title-size'?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
	/** DOM-узел текста. */
	rootRef?: Ref<HTMLElement>;
}
