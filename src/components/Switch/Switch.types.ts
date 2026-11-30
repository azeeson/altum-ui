import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {ControlSize, LabelSide} from '../../types';

/**
 * Свойства `Switch`.
 */
export interface SwitchProps extends Omit<ComponentPropsWithoutRef<'input'>, 'size'> {
	label?: React.ReactNode;
	/**
	 * Значение без native event — как `Checkbox.onCheckedChange`.
	 */
	onCheckedChange?: (checked: boolean) => void;
	className?: string;
	readOnly?: boolean;
	/** @default 'md' */
	size?: ControlSize;
	/** @default 'end' */
	labelSide?: LabelSide;
	/** Нативный input переключателя. */
	inputRef?: Ref<HTMLInputElement>;
}
