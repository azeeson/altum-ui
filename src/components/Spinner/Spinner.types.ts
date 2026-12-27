import type React from 'react';
import type {ComponentPropsWithoutRef, Ref} from 'react';

/**
 * Вариант отрисовки спиннера.
 * - `spin` — круговой бордер;
 * - `dots` — три точки без фона (inline / кнопка).
 */
export type SpinnerVariant = 'spin' | 'dots';

/**
 * Токенный размер спиннера.
 */
export type SpinnerSize = 'sm' | 'md' | 'lg';

/**
 * Свойства `Spinner`.
 */
export interface SpinnerProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	/** DOM-узел индикатора. */
	rootRef?: Ref<HTMLDivElement>;
	/**
	 * `spin` — круг; `dots` — точки inline.
	 * @default 'spin'
	 */
	variant?: SpinnerVariant;
	/**
	 * Токен `sm` | `md` | `lg`, либо число px (только для `spin`).
	 * @default 'md' (для spin без числа — 16px)
	 */
	size?: number | SpinnerSize;
	/** Подпись рядом с индикатором `dots`. */
	label?: React.ReactNode;
}
