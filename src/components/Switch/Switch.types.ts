import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {ControlSize, GridColSpan, LabelSide} from '../../types';

/**
 * Свойства `Switch`.
 */
export interface SwitchProps extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'onChange'> {
	label?: React.ReactNode;
	/** Нативное событие `change`. */
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
	/** Значение без native event: `onChangeValue(checked)`. */
	onChangeValue?: (checked: boolean) => void;
	className?: string;
	readOnly?: boolean;
	/** Непустая строка выводится в `FormMessage` и связывается через `aria-describedby`. */
	error?: boolean | React.ReactNode;
	/** @default 'md' */
	size?: ControlSize;
	/** Сколько колонок CSS Grid занимает контрол. */
	colSpan?: GridColSpan;
	/** @default 'end' */
	labelSide?: LabelSide;
	/** Видимый корневой `<label>`; не заменяет `inputRef`. */
	rootRef?: Ref<HTMLLabelElement>;
	/** Нативный input переключателя. */
	inputRef?: Ref<HTMLInputElement>;
}
