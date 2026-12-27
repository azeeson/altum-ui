import type {
	ChangeEventHandler,
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {ControlSize} from '../../types';

/**
 * Свойства `Rating`.
 */
export interface RatingProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'onChange' | 'defaultValue'> {
	value?: number;
	defaultValue?: number;
	/** Нативное событие `change` radio-input. */
	onChange?: ChangeEventHandler<HTMLInputElement>;
	/** Оценка без native event. */
	onChangeValue?: (value: number) => void;
	/** Максимум звёзд. @default 5 */
	max?: number;
	readOnly?: boolean;
	disabled?: boolean;
	size?: ControlSize;
	/** Разрешить сброс повторным кликом по тому же значению. @default true */
	allowClear?: boolean;
	/** Корень группы. */
	rootRef?: Ref<HTMLDivElement>;
}
