import type {
	ChangeEventHandler,
	ComponentPropsWithoutRef,
	CSSProperties,
	ReactNode,
	Ref,
} from 'react';
import type {ControlSize, GridColSpan, LabelSide} from '../../types';

/** Выравнивание бокса относительно многострочного лейбла. */
export type ToggleControlAlign = 'start' | 'center';

/**
 * Внутренняя база Checkbox / Radio / Switch: label + hidden input + box.
 * Chrome бокса навешивает продукт (`boxClassName` / `inputClassName`).
 */
export interface ToggleControlBaseProps extends Omit<
	ComponentPropsWithoutRef<'input'>,
	'size' | 'className' | 'style' | 'onChange'
> {
	className?: string;
	style?: CSSProperties;
	/** @default 'md' */
	size?: ControlSize;
	/** Сколько колонок CSS Grid занимает контрол. */
	colSpan?: GridColSpan;
	/** @default 'center' */
	align?: ToggleControlAlign;
	labelSide?: LabelSide;
	readOnly?: boolean;
	/** Непустая строка выводится в `FormMessage` и связывается с input через `aria-describedby`. */
	error?: boolean | ReactNode;
	/** Нативное событие `change`. */
	onChange?: ChangeEventHandler<HTMLInputElement>;
	/** Значение без native event: `onChangeValue(checked)`. */
	onChangeValue?: (checked: boolean) => void;
	label?: ReactNode;
	/** Скрыть текстовый лейбл визуально (место не занимает). */
	labelHidden?: boolean;
	boxContent?: ReactNode;
	boxClassName?: string;
	inputClassName?: string;
	labelClassName?: string;
	/** Видимый корневой `<label>`; не заменяет `inputRef`. */
	rootRef?: Ref<HTMLLabelElement>;
	/** Нативный `<input>`. */
	inputRef?: Ref<HTMLInputElement>;
	/** Атрибуты на `<label>` (data-*, tabIndex, aria-disabled для SelectionGroup). */
	labelProps?: Omit<
		ComponentPropsWithoutRef<'label'>,
		'htmlFor' | 'className' | 'style' | 'children'
	> & Record<`data-${string}`, string | number | boolean | undefined>;
}
