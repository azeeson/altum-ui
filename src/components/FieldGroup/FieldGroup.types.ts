import type {ComponentPropsWithoutRef, Ref} from 'react';
import type {FieldLabelPosition} from '../../types';

/**
 * Ширина ряда.
 * `auto` — по содержимому, поля не шире `--altum-field-width-default`.
 * `full` — на ширину родителя, поля делят место, кнопки остаются по контенту.
 */
export type FieldGroupWidth = 'auto' | 'full';

/**
 * Свойства `FieldGroup`.
 */
export interface FieldGroupProps extends ComponentPropsWithoutRef<'div'> {
	/**
	 * @default 'auto'
	 */
	width?: FieldGroupWidth;
	/** Размещение подписей полей внутри ряда. Наследуется от `ThemeProvider`; без него — `'floating'`. */
	labelPosition?: FieldLabelPosition;
	/** DOM-узел ряда. */
	rootRef?: Ref<HTMLDivElement>;
}
