import type React from 'react';
import type {ComponentPropsWithoutRef, Ref} from 'react';
import type {SpacingValue} from '../../types';

/**
 * Ориентация (`SeparatorOrientation`).
 */
export type SeparatorOrientation = 'horizontal' | 'vertical';

/**
 * Свойства `Separator` (также бывший `Spacer`).
 */
export interface SeparatorProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	/** DOM-узел разделителя. */
	rootRef?: Ref<HTMLDivElement>;
	/** Направление. @default 'horizontal' */
	orientation?: SeparatorOrientation;
	/**
	 * Если `true` — только визуальный разделитель (`aria-hidden`).
	 * @default false
	 */
	decorative?: boolean;
	/** Текст на линии (как бывший Spacer) */
	children?: React.ReactNode;
	/** Отступ перед разделителем (block-start / inline-start). */
	start?: SpacingValue;
	/** Отступ после разделителя (block-end / inline-end). */
	end?: SpacingValue;
}
