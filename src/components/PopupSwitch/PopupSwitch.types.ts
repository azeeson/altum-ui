import type {ButtonHTMLAttributes, ReactNode, Ref} from 'react';
import type {AltumAppearance, AltumTone, ControlSize} from '../../types';

/**
 * Пункт `PopupSwitch`.
 *
 * @template T - Тип значения: строка или число.
 */
export interface PopupSwitchOption<T extends string | number = string> {
	value: T;
	label: ReactNode;
	icon?: ReactNode;
	/** Пункт недоступен для выбора и клавиатурной навигации. */
	disabled?: boolean;
}

/** Семантический тон кнопки-триггера. */
export type PopupSwitchTone = AltumTone;

/** Поверхность кнопки-триггера. */
export type PopupSwitchAppearance = AltumAppearance;

/**
 * Ширина кнопки.
 * `auto` — по выбранной подписи, `options` — по самой длинной подписи в списке.
 */
export type PopupSwitchWidth = 'auto' | 'options';

/**
 * Горизонтальное выравнивание панели относительно кнопки.
 * `start` — левый край, `center` — центр, `end` — правый край.
 */
export type PopupSwitchAlign = 'start' | 'center' | 'end';

/**
 * Свойства `PopupSwitch`.
 * Контролируемый или неконтролируемый выбор одного значения: кнопка показывает текущий пункт,
 * список открывается под кнопкой силами CSS Anchor Positioning.
 *
 * @template T - Тип значения опций.
 */
export interface PopupSwitchProps<T extends string | number = string> extends Omit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	| 'children'
	| 'className'
	| 'defaultValue'
	| 'disabled'
	| 'id'
	| 'onChange'
	| 'popovertarget'
	| 'popovertargetaction'
	| 'type'
	| 'value'
	| 'aria-controls'
	| 'aria-expanded'
	| 'aria-haspopup'
> {
	value?: T;
	options: Array<PopupSwitchOption<T>>;
	onChangeValue?: (value: T) => void;
	/** Начальное значение неконтролируемого выбора; без него выбирается первая опция. */
	defaultValue?: T;
	disabled?: boolean;
	/** Кнопка-триггер. */
	rootRef?: Ref<HTMLButtonElement>;
	/** Класс кнопки-триггера. */
	className?: string;
	/** Текст кнопки, если `value` нет среди опций. */
	placeholder?: string;
	/** Доступное имя контрола для скринридера. */
	label?: string;
	/** @default 'md' */
	size?: ControlSize;
	/** @default 'neutral' */
	tone?: PopupSwitchTone;
	/** @default 'outline' */
	appearance?: PopupSwitchAppearance;
	/**
	 * `options` держит ширину по самой длинной подписи, чтобы кнопка не прыгала.
	 * @default 'auto'
	 */
	width?: PopupSwitchWidth;
	/**
	 * Горизонталь панели относительно кнопки.
	 * @default 'start'
	 */
	align?: PopupSwitchAlign;
}
