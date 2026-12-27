import type {ComponentPropsWithoutRef, ReactNode, Ref} from 'react';
import type {AltumAppearance, AltumTone, ControlSize} from '../../types';

/**
 * Ось группы: `horizontal` — ряд, `vertical` — колонка.
 */
export type ButtonGroupOrientation = 'horizontal' | 'vertical';

/**
 * Ширина пунктов при растянутой группе:
 * - `equal` — равные доли трека
 * - `content` — от контента, остаток делится поровну; суммарно 100% трека
 */
export type ButtonGroupItemFit = 'equal' | 'content';

/** Семантический тон группы. */
export type ButtonGroupTone = AltumTone;

/** Поверхность группы. */
export type ButtonGroupAppearance = AltumAppearance;

/**
 * Свойства корня `ButtonGroup`.
 * Группа только склеивает независимые кнопки: выбор — у `SegmentedControl` или `RadioGroup`.
 */
export interface ButtonGroupRootProps extends Omit<
	ComponentPropsWithoutRef<'div'>,
	'children'
> {
	children: ReactNode;
	/** Семантический тон плашки. @default 'neutral' */
	tone?: ButtonGroupTone;
	/** Поверхность плашки. @default 'outline' */
	appearance?: ButtonGroupAppearance;
	/** @default 'md' */
	size?: ControlSize;
	disabled?: boolean;
	/**
	 * Roving tabindex внутри группы (по умолчанию true).
	 * `false` отключает стрелки и roving tabindex; нативный Tab-порядок детей сохраняется.
	 */
	focusable?: boolean;
	/**
	 * `auto` — intrinsic width; `full` — растянуть на колонку формы.
	 * @default 'auto'
	 */
	width?: 'auto' | 'full';
	/**
	 * Ширина пунктов. Имеет смысл при `width="full"`.
	 * @default 'equal'
	 */
	itemFit?: ButtonGroupItemFit;
	/**
	 * Ряд или колонка.
	 * @default 'horizontal'
	 */
	orientation?: ButtonGroupOrientation;
	'aria-label'?: string;
	/** Корень группы. */
	rootRef?: Ref<HTMLDivElement>;
}
