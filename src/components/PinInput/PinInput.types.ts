import type {
	ChangeEventHandler,
	ComponentPropsWithoutRef,
	ReactNode,
	Ref,
} from 'react';
import {type ControlSize} from '../../types';
import {type FieldWidth} from '../TextField/TextField.types';

/**
 * Свойства `PinInput` (OTP / код подтверждения).
 */
export interface PinInputProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'onChange' | 'defaultValue'> {
	/** Число ячеек. @default 6 */
	length?: number;
	/** @default 'md' */
	size?: ControlSize;
	value?: string;
	defaultValue?: string;
	/** Нативное событие `change` с ячейки. */
	onChange?: ChangeEventHandler<HTMLInputElement>;
	/** Код без native event. */
	onChangeValue?: (value: string) => void;
	onComplete?: (value: string) => void;
	/** Только цифры. @default true */
	numeric?: boolean;
	disabled?: boolean;
	/**
	 * Скрыть символы точкой. Тип ячейки остаётся `text`, чтобы не глушить подстановку кода.
	 * @default false
	 */
	masked?: boolean;
	/** Автофокус первой ячейки. @default false */
	autoFocus?: boolean;
	error?: boolean | React.ReactNode;
	/** Снаружи ячеек, через `FieldLabel`. */
	label?: string;
	/** Снаружи ячеек, через `FormMessage` (строка) или слот (узел). */
	description?: ReactNode;
	/** Имя одного скрытого native input с полным очищенным значением для формы. */
	name?: string;
	width?: FieldWidth;
	/** Корень поля. */
	rootRef?: Ref<HTMLDivElement>;
}
