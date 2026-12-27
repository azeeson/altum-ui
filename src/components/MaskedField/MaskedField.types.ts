import type {ChangeEventHandler, Ref} from 'react';
import {TextFieldProps} from '../TextField/TextField';

/**
 * Свойства `MaskedField`.
 */
export interface MaskedFieldProps extends Omit<TextFieldProps, 'value' | 'onChange' | 'onChangeValue'> {
	/** Шаблон маски: `9` — цифра, `A` — буква/цифра, остальные символы — литералы */
	mask: string;
	/** Моноширинный шрифт для кодов/IBAN/карт. Для масок с `A` включается автоматически. */
	mono?: boolean;
	/** Значение без литералов маски: цифры (и буквы для слотов `A`). */
	value: string;
	/** Нативное событие `change`. */
	onChange?: ChangeEventHandler<HTMLInputElement>;
	/** Значение без литералов маски: цифры (и буквы для слотов `A`). */
	onChangeValue: (value: string) => void;
	/** Узел `<input>`. */
	inputRef?: Ref<HTMLInputElement>;
	/**
	 * Показывать маску как placeholder (`9` → `_`).
	 * @default false
	 */
	maskAsPlaceholder?: boolean;
}
