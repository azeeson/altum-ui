import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {ControlSize} from '../../types';

/**
 * Свойства `ColorSwatchGroup`.
 */
export interface ColorSwatchGroupProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'onChange' | 'defaultValue'> {
	/** Валидные CSS colors, включая `var()`; контраст галочки CSS вычисляет из цвета образца. */
	colors: string[];
	value?: string;
	onChangeValue: (color: string) => void;
	/** Визуальный размер образца; hit-зона кнопки всегда не меньше 44×44 px. @default 'md' */
	size?: ControlSize;
	/** Контрастная галочка на выбранном цвете дополняет внешнее кольцо. @default true */
	showCheckmark?: boolean;
	/** Доступное имя группы; стандартный `aria-label` имеет приоритет. */
	label?: string;
	/** Нативный корень группы; `fieldset` сохраняет каскад `disabled`. @default 'div' */
	as?: 'div' | 'fieldset';
	readOnly?: boolean;
	disabled?: boolean;
	/** DOM-узел группы (`div` или `fieldset`). */
	rootRef?: Ref<HTMLDivElement | HTMLFieldSetElement>;
}
