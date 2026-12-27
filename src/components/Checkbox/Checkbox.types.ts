import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {ControlSize, GridColSpan, LabelSide} from '../../types';

export type {LabelSide};

/**
 * Режим оформления: обычный квадратный или круглый для списков задач.
 */
export type CheckboxMode = 'default' | 'task';

/**
 * Свойства `Checkbox`.
 */
export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'onChange'> {
	/**
	 * Лейбл рядом с контролом.
	 * В `mode="task"` можно опустить (подпись снаружи) — задайте `aria-label`.
	 */
	label?: React.ReactNode;
	/**
	 * `hidden` — без видимого текста и без места под лейбл; обязателен `aria-label` или `aria-labelledby`.
	 * @default 'visible'
	 */
	labelVisibility?: 'visible' | 'hidden';
	readOnly?: boolean;
	/** Непустая строка выводится в `FormMessage` и связывается через `aria-describedby`. */
	error?: boolean | React.ReactNode;
	/** @default 'md' */
	size?: ControlSize;
	/** Сколько колонок CSS Grid занимает контрол. */
	colSpan?: GridColSpan;
	/** Сторона лейбла. @default 'end' */
	labelSide?: LabelSide;
	/** Неопределённое состояние (частичный выбор) */
	indeterminate?: boolean;
	/**
	 * `task` — круглый чекбокс для списков задач.
	 * @default 'default'
	 */
	mode?: CheckboxMode;
	/**
	 * Вертикальное выравнивание бокса относительно лейбла / соседей.
	 * Для `mode="task"` по умолчанию `start` (первая строка multi-line).
	 * @default mode=task → 'start', иначе 'center'
	 */
	align?: 'start' | 'center';
	/** Нативное событие `change`. */
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
	/** Значение без native event: `onChangeValue(checked)`. */
	onChangeValue?: (checked: boolean) => void;
	/** Видимый корневой `<label>`; не заменяет `inputRef`. */
	rootRef?: Ref<HTMLLabelElement>;
	/** Нативный `<input type="checkbox">`. */
	inputRef?: Ref<HTMLInputElement>;
}

/**
 * Свойства `CheckboxGroup`.
 */
export interface CheckboxGroupProps extends Omit<ComponentPropsWithoutRef<'fieldset'>, 'children' | 'onChange' | 'defaultValue'> {
	label?: React.ReactNode;
	options: {
		label: React.ReactNode;
		value: string;
		disabled?: boolean;
	}[];
	value?: string[];
	defaultValue?: string[];
	/** Нативное событие `change` с дочернего input. */
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
	/** Выбранные значения без native event. */
	onChangeValue?: (value: string[]) => void;
	orientation?: 'vertical' | 'horizontal';
	className?: string;
	readOnly?: boolean;
	/** Непустая строка выводится в `FormMessage` и связывается через `aria-describedby`. */
	error?: boolean | React.ReactNode;
	disabled?: boolean;
	size?: ControlSize;
	labelSide?: LabelSide;
	/** Fieldset группы. */
	rootRef?: Ref<HTMLFieldSetElement>;
}
