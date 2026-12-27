import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';

import type {ControlSize, GridColSpan, LabelSide} from '../../types';
import type {ToggleControlBaseProps} from '../../base/ToggleControlBase';

/**
 * Свойства `Radio`.
 */
export interface RadioProps extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'onChange'> {
	label?: React.ReactNode;
	readOnly?: boolean;
	/** Непустая строка выводится в `FormMessage` и связывается через `aria-describedby`. */
	error?: boolean | React.ReactNode;
	/** @default 'md' */
	size?: ControlSize;
	/** Сколько колонок CSS Grid занимает контрол. */
	colSpan?: GridColSpan;
	/** Сторона лейбла. @default 'end' */
	labelSide?: LabelSide;
	/** Нативное событие `change`. */
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
	/** Значение без native event: `onChangeValue(checked)`. */
	onChangeValue?: (checked: boolean) => void;
	/** Видимый корневой `<label>`; не заменяет `inputRef`. */
	rootRef?: Ref<HTMLLabelElement>;
	/** Нативный `<input type="radio">`. */
	inputRef?: Ref<HTMLInputElement>;
	/** Атрибуты на `<label>` (SelectionGroup data-* / tabIndex). */
	labelProps?: ToggleControlBaseProps['labelProps'];
}

/**
 * Свойства `RadioGroup`.
 */
export interface RadioGroupProps extends Omit<ComponentPropsWithoutRef<'fieldset'>, 'children' | 'onChange' | 'defaultValue'> {
	name?: string;
	label?: React.ReactNode;
	options: {
		label: React.ReactNode;
		value: string;
		disabled?: boolean;
	}[];
	value?: string;
	defaultValue?: string;
	/** Нативное событие `change` с дочернего input. */
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
	/** Выбранное значение без native event. */
	onChangeValue?: (value: string) => void;
	orientation?: 'vertical' | 'horizontal';
	className?: string;
	/** Сколько колонок CSS Grid занимает группа. */
	colSpan?: GridColSpan;
	readOnly?: boolean;
	/** Непустая строка выводится в `FormMessage` и связывается через `aria-describedby`. */
	error?: boolean | React.ReactNode;
	disabled?: boolean;
	/** @default 'md' */
	size?: ControlSize;
	/** Сторона лейбла у каждого `Radio`. @default 'end' */
	labelSide?: LabelSide;
	/** Корень группы (`<fieldset>`). */
	rootRef?: Ref<HTMLFieldSetElement>;
}
