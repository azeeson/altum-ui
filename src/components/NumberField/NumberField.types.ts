import type {ChangeEventHandler, Ref} from 'react';
import {TextFieldProps} from '../TextField/TextField';

/**
 * Свойства `NumberField`.
 */
export interface NumberFieldProps extends Omit<TextFieldProps, 'type' | 'onChange' | 'onChangeValue'> {
	value?: number;
	min?: number;
	max?: number;
	step?: number;
	/** Нативное событие `change`. */
	onChange?: ChangeEventHandler<HTMLInputElement>;
	/** `undefined` — пустое поле (после очистки или ручного удаления). */
	onChangeValue?: (val: number | undefined) => void;
	/** Узел `<input>`. */
	inputRef?: Ref<HTMLInputElement>;
}
