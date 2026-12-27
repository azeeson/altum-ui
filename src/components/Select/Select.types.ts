import type {FocusEventHandler, ReactNode, Ref} from 'react';
import type {UseVirtualizerHook} from '../../hooks/useVirtualizer';
import type {
	DropdownAlign,
	DropdownPanelScroll,
	DropdownWidthMode,
} from '../Dropdown/Dropdown';
import type {ListboxNavigation} from '../Listbox/Listbox';
import type {FieldBaseProps, TextFieldAs, TextFieldProps} from '../TextField/TextField.types';
import type {ListboxFilterFn, ListboxGroup, ListboxOption} from '../../core/utils/listboxOptions';

export type SelectOption = ListboxOption;

export type SelectSelectionMode = 'single' | 'multiple' | 'path';

/**
 * Пропсы `TextField` внутри `Select`.
 * Накладываются последними и перекрывают поле.
 * `onClick` / `onKeyDown` / `onFocus` / `onBlur` склеиваются с открытием списка:
 * сначала эти обработчики, затем поведение `Select`, если событие не отменено.
 */
export type SelectInputProps = Partial<Omit<TextFieldProps<'input'>, 'as'>> & {
	as?: TextFieldAs;
	children?: ReactNode;
};

/**
 * Общие свойства `Select` для всех режимов выбора.
 * Печатный триггер и chips — `AutocompleteField`, `MultiSelect` через `inputProps`.
 */
interface SelectBaseProps extends FieldBaseProps {
	options: SelectOption[];
	/** Метаданные групп; опции связываются через `option.groupId`. */
	groups?: ListboxGroup[];
	/** Фокус control-триггера; склеивается с `inputProps.onFocus`. */
	onFocus?: FocusEventHandler<HTMLElement>;
	/** Уход фокуса с control-триггера; склеивается с `inputProps.onBlur`. */
	onBlur?: FocusEventHandler<HTMLElement>;
	/** Управляемая видимость списка. Без пропа — нативный Popover API. */
	open?: boolean;
	/** Показать список после монтирования (неконтролируемый режим). */
	defaultOpen?: boolean;
	/** Нативное открытие и закрытие панели. Не держит видимость. */
	onOpenChange?: (open: boolean) => void;
	/**
	 * Закрывать после выбора.
	 * @default true для single, false для multiple/path
	 */
	closeOnSelect?: boolean;
	filterFn?: ListboxFilterFn<SelectOption>;
	/** Контролируемый запрос фильтра. Пустая строка — весь список. */
	filterQuery?: string;
	defaultFilterQuery?: string;
	onFilterQueryChange?: (query: string) => void;
	placeholder?: string;
	loading?: boolean;
	/** Узел пустого состояния списка. */
	empty?: ReactNode;
	/** Разделитель подписей для `selectionMode="path"`. @default ' / ' */
	separator?: string;
	/** `aria-haspopup` на триггере. @default 'listbox' */
	popupRole?: 'listbox' | 'tree' | 'dialog' | 'menu';
	/**
	 * Поиск в панели (`SearchField`).
	 * При печатном триггере (`inputProps.as` = `input` / `textarea`) панель-поиск не рисуется:
	 * список фильтрует `filterQuery`.
	 */
	filterable?: boolean;
	filterPlaceholder?: string;
	align?: DropdownAlign;
	/**
	 * Ширина панели относительно триггера.
	 * @default `'trigger-fit'`; у печатного триггера — `'trigger'`
	 */
	widthMode?: DropdownWidthMode;
	mobileTitle?: ReactNode;
	mobileLeftControls?: ReactNode;
	mobileRightControls?: ReactNode;
	panelScroll?: DropdownPanelScroll;
	navigation?: ListboxNavigation;
	/**
	 * Виртуализация списка опций. Хук из `altum/hooks`.
	 * Без пропа `Listbox` рендерит все пункты.
	 */
	useVirtualizer?: UseVirtualizerHook;
	highlightedIndex?: number;
	onHighlightChange?: (index: number) => void;
	showCheck?: boolean;
	noOptionsText?: string;
	/**
	 * `preventDefault` на mousedown по панели списка (options, padding, separators),
	 * чтобы фокус оставался на триггере. Поля ввода внутри панели (фильтр) не блокируются.
	 * @default true
	 */
	preventOptionMouseDown?: boolean;
	/** Имя списка для скринридера. */
	listAriaLabel?: string;
	/**
	 * Перекрывает `TextField` триггера. Кладётся в конец пропсов поля.
	 */
	inputProps?: SelectInputProps;
	/** Класс панели dropdown. `className` остаётся на поле. */
	popupClassName?: string;
	/** Узел панели dropdown. */
	rootRef?: Ref<HTMLElement>;
	className?: string;
	id?: string;
	'aria-label'?: string;
	'aria-labelledby'?: string;
}

type SelectValue<Mode extends SelectSelectionMode> =
	Mode extends 'single' ? string : string[];

/**
 * Свойства `Select`. `Mode` выводится из `selectionMode`:
 * `single` — `string`, `multiple` — `string[]`, `path` — `string[]`
 * (полный путь `value` от корня к выбранному листу).
 *
 * @template Mode - Режим выбора. По умолчанию `'single'`.
 */
export type SelectProps<Mode extends SelectSelectionMode = 'single'> =
	SelectBaseProps & {
		selectionMode?: Mode;
		value?: SelectValue<Mode>;
		defaultValue?: SelectValue<Mode>;
		onChangeValue?: (value: SelectValue<Mode>) => void;
	};
