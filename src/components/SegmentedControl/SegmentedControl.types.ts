import type {ComponentPropsWithoutRef, ReactNode, Ref} from 'react';
import type {ControlSize} from '../../types';

export interface SegmentOption<T extends string | number = string> {
	label: ReactNode;
	value: T;
	/** Иконка перед текстом; с `iconOnly` текст скрывается, а `label` становится доступным именем. */
	icon?: ReactNode;
	/** Пункт недоступен, даже если контрол включён. */
	disabled?: boolean;
	id?: string;
	/** `aria-controls` — панель, которой управляет сегмент. */
	controls?: string;
	/** Квадратный сегмент; с `icon` доступное имя автоматически берётся из `label`. @default false */
	iconOnly?: boolean;
}

/** Визуальный вариант трека и выбранного сегмента. */
export type SegmentedControlVariant = 'secondary' | 'primary' | 'tinted';

interface SegmentedControlBaseProps<T extends string | number = string> extends Omit<
	ComponentPropsWithoutRef<'div'>,
	'onChange' | 'children' | 'defaultValue'
> {
	options: SegmentOption<T>[];
	/** @default 'secondary' */
	variant?: SegmentedControlVariant;
	size?: ControlSize;
	/**
	 * Ширина сегментов при `width="full"`:
	 * - `equal` — равные доли трека;
	 * - `content` — от содержимого, оставшееся место распределяется поровну.
	 * @default 'equal'
	 */
	itemFit?: 'equal' | 'content';
	/** Ряд или колонка. @default 'horizontal' */
	orientation?: 'horizontal' | 'vertical';
	readOnly?: boolean;
	disabled?: boolean;
	/** `full` — на ширину контейнера; `auto` — по содержимому. @default 'auto' */
	width?: 'auto' | 'full';
	/** Роль пункта `tab`; без неё пункт имеет роль `radio`. */
	itemRole?: 'tab';
	/** Корень трека. */
	rootRef?: Ref<HTMLDivElement>;
}

/** Свойства `SegmentedControl` с одним значением. */
export interface SegmentedControlSingleProps<T extends string | number = string>
	extends SegmentedControlBaseProps<T> {
	multiple?: false;
	value?: T;
	/** Начальное значение неконтролируемого выбора. */
	defaultValue?: T;
	onChangeValue?: (value: T) => void;
}

/** Свойства `SegmentedControl` с несколькими значениями. */
export interface SegmentedControlMultipleProps<T extends string | number = string>
	extends SegmentedControlBaseProps<T> {
	multiple: true;
	value?: T[];
	/** Начальное значение неконтролируемого выбора. */
	defaultValue?: T[];
	onChangeValue?: (value: T[]) => void;
}

/**
 * Свойства `SegmentedControl`.
 * По умолчанию — выбор одного значения; с `multiple` — массив `T[]`.
 *
 * @template T - Тип значения опции.
 * @template Multiple - Множественный выбор.
 */
export type SegmentedControlProps<
	T extends string | number = string,
	Multiple extends boolean = false,
> = Multiple extends true ? SegmentedControlMultipleProps<T> : SegmentedControlSingleProps<T>;
