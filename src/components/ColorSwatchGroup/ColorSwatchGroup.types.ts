import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {ControlSize} from '../../types';

/**
 * Свойства `ColorSwatchGroup`.
 */
export interface ColorSwatchGroupProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'onChange' | 'defaultValue'> {
	colors: string[];
	value?: string;
	onChange: (color: string) => void;
	size?: ControlSize;
	/** Показывать контрастную галочку на выбранном цвете. */
	showCheckmark?: boolean;
	/** Доступное имя группы; стандартный `aria-label` имеет приоритет. */
	label?: string;
	readOnly?: boolean;
	disabled?: boolean;
	/** DOM-узел группы. */
	rootRef?: Ref<HTMLDivElement>;
}
