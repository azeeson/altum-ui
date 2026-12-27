import type {ChangeEventHandler, Ref} from 'react';
import type {MaskedFieldProps} from '../MaskedField/MaskedField';

/**
 * Свойства `DateField`.
 * Chrome и HTML-атрибуты инпута — как у `MaskedField` (`id`, `data-*`, `aria-*`).
 */
export interface DateFieldProps
	extends Omit<MaskedFieldProps, 'mask' | 'value' | 'onChange' | 'onChangeValue' | 'active'> {
	value: Date | undefined;
	/** Нативное событие `change`. */
	onChange?: ChangeEventHandler<HTMLInputElement>;
	/** Выбранная дата без native event. */
	onChangeValue: (date: Date | undefined) => void;
	/** DOM-узел поля ввода. */
	inputRef?: Ref<HTMLInputElement>;
}
