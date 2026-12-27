import type {
	ComponentPropsWithoutRef,
	ReactNode,
	Ref,
} from 'react';
import type {ControlSize, FieldLabelPosition, FieldWidth, GridColSpan} from '../../types';

export type {ControlSize, FieldWidth};

/**
 * Публичный контракт chrome поля (`label`, `size`, `width`, …)
 * для TextField / Select / и других продуктов на {@link TextField}.
 */
export interface FieldBaseProps {
	/**
	 * Статическая подпись внутри chrome. Native/labelable control связан через `htmlFor` / `id`.
	 * Для `div` с `role` добавляется `aria-labelledby`, если не заданы явные `aria-labelledby` / `aria-label`;
	 * явный `aria-labelledby` по правилам ARIA сильнее `aria-label`.
	 * Без `label` — подпись через `aria-label` / `aria-labelledby` или внешний `FieldLabel`.
	 */
	label?: string;
	/** Где показывать `label`. Наследуется от `ThemeProvider`; без него — встроенный floating label. */
	labelPosition?: FieldLabelPosition;
	/** Визуальный chrome поля: стандартный или тихий для тулбаров. @default 'default' */
	variant?: 'default' | 'subtle';
	size?: ControlSize;
	/** Сколько колонок CSS Grid занимает поле. */
	colSpan?: GridColSpan;
	/**
	 * Ширина оболочки: `md` — до 320px, `full` — на всю ширину родителя.
	 * @default `'full'` у `TextField`, `DateField`, `Select`, `MultiSelect` и их наследников
	 * (`NumberField`, `MaskedField`); `DateRangeField` по умолчанию `'md'`.
	 */
	width?: FieldWidth;
	/** `true` — только состояние; строка или узел — сообщение под полем. */
	error?: boolean | ReactNode;
	/**
	 * Под полем: строка — подсказка (`FormMessage`); узел — слот
	 * (индикатор сложности и т.п.). Строка скрывается, если задан `error`.
	 */
	description?: ReactNode;
	disabled?: boolean;
	readOnly?: boolean;
	/** Дополнительный контур активного поля редактора. Не заменяет focus/error. @default false */
	highlighted?: boolean;
	prefix?: ReactNode;
	postfix?: ReactNode;
	onClear?: () => void;
	clearLabel?: string;
}

/**
 * Affix-кнопка поля. `icon` — содержимое.
 */
export interface FieldBaseButtonProps extends ComponentPropsWithoutRef<'button'> {
	icon?: ReactNode;
	/** Узел кнопки. */
	rootRef?: Ref<HTMLButtonElement>;
}

export interface FieldBaseIconProps extends ComponentPropsWithoutRef<'span'> {
	children: ReactNode;
	/** Узел иконки. */
	rootRef?: Ref<HTMLSpanElement>;
}

/** Корень control внутри `TextField`. */
export type TextFieldAs = 'input' | 'textarea' | 'button' | 'div';

/**
 * DOM-узел control `TextField`.
 * @template T - тег `as`.
 */
export type TextFieldRef<T extends TextFieldAs> = T extends 'textarea'
	? HTMLTextAreaElement
	: T extends 'button'
		? HTMLButtonElement
		: T extends 'div'
			? HTMLDivElement
			: HTMLInputElement;

type TextFieldOwnProps = FieldBaseProps & {
	/** Значение control без native event. Для `input` и `textarea`. */
	onChangeValue?: (value: string) => void;
	/** className оболочки (у control — обычный `className`). */
	wrapperClassName?: string;
	/** Корень-`div` (обёртка, измерение). Узел control — `inputRef`. */
	rootRef?: Ref<HTMLElement>;
	/** Узел рамки поля (`[data-field-chrome]`, например якорь для выпадающей панели). */
	chromeRef?: Ref<HTMLDivElement>;
	/** HTML-атрибуты оболочки. */
	wrapperProps?: Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'prefix'>;
	/**
	 * Визуальный focus-chrome, пока привязанный popup открыт
	 * (календарь, список). Кольцо на chrome, даже если фокус уже в панели.
	 */
	active?: boolean;
	/**
	 * Не скрывать placeholder при фокусе пустого поля.
	 * Нужен поиску в оверлее (`Select`, `ActionList`, `CommandPalette`).
	 */
	keepPlaceholder?: boolean;
	/** Слой поверх control (маска MaskedField). */
	controlOverlay?: ReactNode;
	/** Для `as="button" | "div"`: есть выбранное значение (clear / `data-has-value`). */
	hasValue?: boolean;
};

/**
 * Свойства `TextField`.
 * `as="textarea"` даёт атрибуты textarea; `as="button" | "div"` — хост (дети в слоте control).
 * @template T - тег control.
 */
export type TextFieldProps<T extends TextFieldAs = 'input'> =
	TextFieldOwnProps
	& Omit<ComponentPropsWithoutRef<T>, keyof TextFieldOwnProps | 'as' | 'prefix' | 'size' | 'width'>
	& {
		/** Control. @default `'input'` */
		as?: T;
		/** Узел control (`input`, `textarea`, `button` или `div`). */
		inputRef?: Ref<TextFieldRef<T>>;
	};
