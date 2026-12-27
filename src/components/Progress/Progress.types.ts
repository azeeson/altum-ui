import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';

import type {ControlSize} from '../../types';

/** @deprecated Используйте `tone`. */
export type ProgressVariant = 'auto' | 'primary' | 'success' | 'warning' | 'error' | 'info';

/** Семантический тон прогресса. */
export type ProgressTone = 'auto' | 'brand' | 'success' | 'warning' | 'danger' | 'info';

/**
 * Свойства линейного `Progress`.
 */
export interface ProgressProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	/** Процент 0–100; игнорируется при `indeterminate` */
	percentage?: number;
	indeterminate?: boolean;
	label?: React.ReactNode;
	valueText?: React.ReactNode;
	/** Показать valueText. @default true */
	showValueText?: boolean;
	/** @default 'md' */
	size?: ControlSize;
	/** @deprecated Используйте `tone`. @default 'auto' */
	variant?: ProgressVariant;
	/** Семантический тон; `auto` становится `brand`, а на 100% — `success`. @default 'auto' */
	tone?: ProgressTone;
	/** Корень индикатора. */
	rootRef?: Ref<HTMLDivElement>;
}

/**
 * Свойства кругового `ProgressCircle`.
 */
export interface ProgressCircleProps extends ProgressProps {
	/** Диаметр SVG в px; перекрывает токен `size`. */
	diameter?: number;
}
