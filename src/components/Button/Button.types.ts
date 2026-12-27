import type {
	AnchorHTMLAttributes,
	ButtonHTMLAttributes,
	ReactNode,
	Ref,
} from 'react';
import type {AltumAppearance, AltumTone, Bleed, ControlSize} from '../../types';

/** Семантический тон кнопки Altum v3.0. */
export type ButtonTone = AltumTone;

/** Поверхность кнопки Altum v3.0. */
export type ButtonAppearance = AltumAppearance;

/** Корень `Button`. */
export type ButtonAs = 'button' | 'a';

type ButtonChrome = {
	/** Семантический тон. @default 'brand' */
	tone?: ButtonTone;
	/** Поверхность. @default 'solid' */
	appearance?: ButtonAppearance;
	/** @default 'md' */
	size?: ControlSize;
	/**
	 * Toggle-состояние. Если задано — `aria-pressed`.
	 * Нажатый контрол получает tint-состояние поверх выбранной поверхности.
	 */
	active?: boolean;
	/**
	 * На `<button>` — HTML `disabled`. На `as="a"` — `aria-disabled`, `tabIndex={-1}`
	 * и `pointer-events: none` (у якоря нет `disabled`).
	 */
	disabled?: boolean;
	children?: ReactNode;
	prefix?: ReactNode;
	postfix?: ReactNode;
	/** Состояние загрузки: спиннер, клики блокируются, заливка как у enabled. */
	loading?: boolean;
	fullWidth?: boolean;
	/** Геометрия контрола: обычная, квадратная или круглая. @default 'default' */
	shape?: 'default' | 'square' | 'circle';
	/** Optical Bleed Hover для ghost-кнопок в плотных рядах. @default 'none' */
	bleed?: Bleed;
	className?: string;
	/** Корень. На `<a>` не ставится `type`. @default `'button'` */
	as?: ButtonAs;
	/** Только для `as="button"`. @default `'button'` */
	type?: 'button' | 'submit' | 'reset';
	/** `<button>` или `<a>`. */
	rootRef?: Ref<HTMLButtonElement | HTMLAnchorElement>;
	href?: string;
	target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
	rel?: string;
	download?: AnchorHTMLAttributes<HTMLAnchorElement>['download'];
};

/**
 * Свойства `Button`.
 * `as="a"` даёт якорь; `disabled` на якорь не ставится.
 * Литерал `iconOnly` требует `aria-label`; динамический `boolean` проверяется в рантайме.
 */
export type ButtonProps<IconOnly extends boolean = false> = ButtonChrome
	& {iconOnly?: IconOnly}
	& (IconOnly extends true ? {'aria-label': string} : {'aria-label'?: string})
	& Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonChrome | 'iconOnly' | 'aria-label'>;
