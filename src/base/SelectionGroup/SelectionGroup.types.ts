import type {ComponentPropsWithoutRef, ReactNode, Ref} from 'react';

export type {SelectionType} from './SelectionGroup.utils';

export type SelectionGroupOrientation = 'horizontal' | 'vertical';

/** Нативный корень: `div` или семантический `fieldset`. */
export type SelectionGroupRootAs = 'div' | 'fieldset';

/**
 * Пункт списка. `value` — идентификатор, `label` — подпись кнопки.
 * `disabled` недоступен сам пункт; `disabled` группы выключает все.
 */
export type SelectionOption<T extends string | number = string> = {
	value: T;
	label: ReactNode;
	disabled?: boolean;
	id?: string;
	/** `aria-controls` — панель, которой управляет пункт. */
	controls?: string;
};

/**
 * Атрибуты пункта, которые вызываетющий код раскладывает на свой элемент.
 * Роль, aria, tabindex и `data-selection-value` нужны делегированию клика и стрелкам.
 * `data-selection-token` однозначно связывает пункт с исходной опцией.
 */
export type SelectionOptionRenderProps = {
	id?: string;
	role: 'radio' | 'checkbox' | 'tab';
	'aria-checked'?: boolean;
	'aria-selected'?: boolean;
	'aria-controls'?: string;
	tabIndex: number;
	'data-selection-value': string;
	'data-selection-token'?: string;
	'data-selected'?: '';
	disabled?: true;
	'aria-disabled'?: true;
};

/** Состояние пункта для `customRenderOption`. */
export type SelectionOptionRenderState = {
	selected: boolean;
	optionProps: SelectionOptionRenderProps;
};

/** Общие свойства `SelectionGroup`, без значения выбора. */
type SelectionGroupBaseProps<T extends string | number = string> = Omit<
	ComponentPropsWithoutRef<'div'>,
	'children' | 'onChange' | 'defaultValue'
> & {
	options: readonly SelectionOption<T>[];
	/** Ряд или колонка. @default 'horizontal' */
	orientation?: SelectionGroupOrientation;
	disabled?: boolean;
	/** Дополнительный узел перед пунктами. */
	children?: ReactNode;
	/** Нативный корень. `fieldset` сохраняет каскад `disabled`. @default 'div' */
	as?: SelectionGroupRootAs;
	/** Корень группы (`div` или `fieldset` при `as="fieldset"`). */
	rootRef?: Ref<HTMLDivElement | HTMLFieldSetElement>;
	/** Выбор нельзя менять. @default false */
	readOnly?: boolean;
	/**
	 * Менять value при навигации стрелками.
	 * @default true
	 */
	activateOnFocus?: boolean;
	/**
	 * Свой элемент пункта вместо нативной кнопки.
	 * На элемент нужно разложить `optionProps`: роль, aria, tabindex и `disabled`.
	 */
	customRenderOption?: (
		option: SelectionOption<T>,
		state: SelectionOptionRenderState,
	) => ReactNode;
	/**
	 * Роль пункта. Без неё — `radio` или `checkbox`.
	 * `tab` — список вкладок.
	 */
	itemRole?: 'tab';
};

/**
 * `SelectionGroup` с одним значением.
 */
export interface SelectionGroupRadioProps<T extends string | number = string> extends SelectionGroupBaseProps<T> {
	type?: 'radio';
	value?: T;
	defaultValue?: T;
	onChangeValue?: (value: T) => void;
}

/**
 * `SelectionGroup` с несколькими значениями.
 */
export interface SelectionGroupCheckboxProps extends SelectionGroupBaseProps {
	type: 'checkbox';
	value?: readonly string[];
	defaultValue?: readonly string[];
	onChangeValue?: (value: string[]) => void;
}

/**
 * Свойства `SelectionGroup`.
 * `radio` — одно значение, `checkbox` — несколько.
 * Пункты задаются `options`. `children` — дополнительный узел перед пунктами.
 */
export type SelectionGroupProps<T extends string | number = string> =
	SelectionGroupRadioProps<T> | SelectionGroupCheckboxProps;
