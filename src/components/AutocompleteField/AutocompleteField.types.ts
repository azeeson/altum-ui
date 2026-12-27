import type React from 'react';
import type {ChangeEventHandler, Ref} from 'react';
import type {FieldBaseProps} from '../TextField/TextField.types';
import type {SelectOption} from '../Select/Select';
import {type ListboxFilterFn} from '../../core/utils/listboxOptions';

/**
 * Публичный тип `AutocompleteFieldOption`.
 */
export type AutocompleteFieldOption = SelectOption;

/**
 * Свойства `AutocompleteField` — freestyle-прокси над `Select` с печатным триггером (`inputProps`).
 * `allowCustom={false}` — выбор только из options.
 */
export interface AutocompleteFieldProps extends FieldBaseProps {
	options: AutocompleteFieldOption[];
	value?: string;
	defaultValue?: string;
	placeholder?: string;
	className?: string;
	name?: string;
	required?: boolean;
	filterFn?: ListboxFilterFn<AutocompleteFieldOption>;
	noOptionsText?: string;
	/** Нативное событие `change` печатного поля. */
	onChange?: ChangeEventHandler<HTMLInputElement>;
	/** Значение без native event. */
	onChangeValue?: (value: string) => void;
	onFocus?: React.FocusEventHandler<HTMLInputElement>;
	onBlur?: React.FocusEventHandler<HTMLInputElement>;
	onClick?: React.MouseEventHandler<HTMLInputElement>;
	onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
	/**
	 * Разрешить значение вне options.
	 * `false` — выбор только из options, без свободного текста.
	 * @default true
	 */
	allowCustom?: boolean;
	/** DOM-узел поля ввода. */
	inputRef?: Ref<HTMLInputElement>;
	id?: string;
	'aria-label'?: string;
}
