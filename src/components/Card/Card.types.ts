import type {
	ComponentPropsWithoutRef,
	ReactNode,
	Ref,
} from 'react';
import {type BoxAs, type BoxRadius, type BoxVariant} from '../Box/Box';

/**
 * Вариант оформления карточки (subset `BoxVariant`).
 */
export type CardVariant = Extract<BoxVariant, 'outlined' | 'elevated'>;

/** Режим загрузки карточки: спиннер поверх контента или skeleton вместо `Card.Body`. */
export type CardLoadingMode = 'spinner' | 'skeleton';

/**
 * Пропсы секции `Card` (`Header`, `Body`, `Footer`, `Media`).
 * Корень секции — прямой ребёнок `.card`.
 */
export type CardSectionProps = ComponentPropsWithoutRef<'div'> & {
	/** Корень секции. */
	rootRef?: Ref<HTMLDivElement>;
};

/**
 * Свойства `Card`.
 */
export interface CardProps extends ComponentPropsWithoutRef<'div'> {
	children?: ReactNode;
	/** @deprecated Интерактивность включается `onClick` / `href`; флаг оставлен для совместимости. */
	hoverable?: boolean;
	/** @default 'outlined' */
	variant?: CardVariant;
	/** @default 'md' */
	radius?: BoxRadius;
	/**
	 * Загрузка: `spinner` — спиннер поверх контента, `skeleton` — `Card.Body`
	 * заменяется на `<Skeleton />` или `fallback`. `true` = `spinner`.
	 */
	loading?: boolean | CardLoadingMode;
	/** Пользовательский skeleton-контент для `loading="skeleton"`. */
	fallback?: ReactNode;
	/** Дополнительный слой поверх содержимого карточки. */
	overlay?: ReactNode;
	/** Корень-ссылка: при `href` без `as` рендерится `<a>`. */
	href?: string;
	target?: string;
	rel?: string;
	download?: string;
	/**
	 * HTML-тег поверхности.
	 * @default `href` → `'a'`; `onClick` без `role` → `'button'`; иначе `'div'`
	 */
	as?: BoxAs;
	/** Корень поверхности. */
	rootRef?: Ref<HTMLElement>;
}
