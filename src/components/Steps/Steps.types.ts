import type React from 'react';
import type {Ref} from 'react';
import type {ControlSize} from '../../types';

export type StepStatus = 'pending' | 'current' | 'complete' | 'error';

export interface StepItem {
	title: React.ReactNode;
	description?: React.ReactNode;
	/** Явный статус; иначе выводится из `value` */
	status?: StepStatus;
	disabled?: boolean;
	/** Кастомная иконка в круге (вместо номера / ✓) */
	icon?: React.ReactNode;
}

/**
 * Свойства `Steps`.
 */
export interface StepsProps extends Omit<React.ComponentPropsWithoutRef<'ol'>, 'children'> {
	/** Индекс текущего шага (0-based). */
	value?: number;
	items: StepItem[];
	/** @default 'horizontal' */
	orientation?: 'horizontal' | 'vertical';
	/** Клик по шагу (индекс) */
	onStepClick?: (index: number) => void;
	/** @default 'md' */
	size?: ControlSize;
	/** Показать соединители. @default true */
	showConnectors?: boolean;
	/** DOM-узел списка. */
	rootRef?: Ref<HTMLOListElement>;
}
