import type React from 'react';
import type {Ref} from 'react';
import type {AnchorAlign} from '../../types';
import type {BoxProps} from '../Box/Box.types';
import type {PopoverTriggerSlotProps} from '../Popover/Popover.types';
import type {RenderChildrenFn} from '../../core/utils/renderChildren';

/** Императивное открытие панели: `showPopover` / `hidePopover`. */
export type DropdownPopup = {
	show: () => void;
	hide: () => void;
};

export type DropdownPopupRole = 'menu' | 'listbox' | 'none' | 'dialog';

export type DropdownTriggerMode = 'toggle' | 'combobox';

/**
 * Выравнивание панели относительно триггера.
 * `start` / `center` / `end` — вдоль стороны; `auto` — старт с flip.
 */
export type DropdownAlign = AnchorAlign | 'auto';
/** Ширина панели относительно триггера. */
export type DropdownWidthMode = 'trigger' | 'content' | 'trigger-fit';
/** Кто скроллит панель: оболочка или контент. */
export type DropdownPanelScroll = 'overlay' | 'content';

export type DropdownTriggerAttrs = Pick<
	React.HTMLAttributes<HTMLElement>,
	'onKeyDown' | 'onClick'
> & {
	'aria-haspopup'?: 'true' | 'listbox' | 'menu' | 'dialog';
	/** Ставит браузер вместе с `popovertarget`. */
	'aria-expanded'?: boolean;
	'aria-controls'?: string;
	tabIndex?: number;
	className?: string;
	/** На `<button>` — чтобы не сабмитить форму. @default `'button'` */
	type?: 'button';
};

/** Slot-пропсы, которые `Dropdown` передаёт в render-prop `trigger`. */
export type DropdownTriggerSlotProps = DropdownTriggerAttrs & PopoverTriggerSlotProps;

/** Состояние панели для render-prop `children`. */
export type DropdownPanelState = {
	open: boolean;
};

/**
 * Свойства `Dropdown` — панель через `children`, якорь через `trigger`.
 */
export interface DropdownProps {
	/**
	 * Содержимое панели.
	 * Функция получает `{open}` — активность поповера без отдельного стейта у вызывающего кода.
	 */
	children?: React.ReactNode | ((state: DropdownPanelState) => React.ReactNode);
	/**
	 * Якорь: render-prop `(props, ref) => …`. `props` содержит `popovertarget`
	 * и нативные обработчики, `ref` получает `anchor-name`.
	 * @example
	 * <Dropdown
	 *   trigger={(props, ref) => <Button {...props} rootRef={ref}>Меню</Button>}
	 * >
	 *   Пункты
	 * </Dropdown>
	 */
	trigger: RenderChildrenFn<DropdownTriggerSlotProps>;
	/** Управляемая видимость. Без пропа панель управляется нативным Popover API. */
	open?: boolean;
	/** Показать панель после монтирования (неконтролируемый режим). */
	defaultOpen?: boolean;
	/** Закрывать панель после выбора пункта без `data-keep-open`. @default true */
	closeOnSelect?: boolean;
	/** Нативное `toggle`. Не источник видимости. */
	onOpenChange?: (open: boolean) => void;
	/** `show` / `hide` без React-стейта. */
	popupRef?: Ref<DropdownPopup | null>;
	/** Узел панели (тот же `Overlay`, что у `Popover`). */
	rootRef?: Ref<HTMLElement>;
	/**
	 * Роль панели. `'none'` — без `role` на панели (роль у внутреннего Listbox/ActionList);
	 * триггер получает `aria-haspopup="listbox"` (не `"menu"`).
	 */
	popupRole?: DropdownPopupRole;
	/** combobox: фокус остаётся на input-триггере, панель открывается не перехватывая его */
	triggerMode?: DropdownTriggerMode;
	boxProps?: BoxProps;
	/** @default 'auto' */
	align?: DropdownAlign;
	/** @default 'content' */
	widthMode?: DropdownWidthMode;
	/** Заголовок панели на узком экране. На десктопе шапка скрыта. */
	mobileTitle?: React.ReactNode;
	mobileLeftControls?: React.ReactNode;
	mobileRightControls?: React.ReactNode;
	/** Внутренний скролл контента (пикеры) — панель не обрезает дочерние scroll-области */
	panelScroll?: DropdownPanelScroll;
	/** Дополнительный className панели; применяется после `className`. */
	panelClassName?: string;
	/** className панели. */
	className?: string;
	/** Доступное имя панели (для `popupRole="dialog"`). */
	'aria-label'?: string;
	/** Доступное имя панели через связанный элемент (для `popupRole="dialog"`). */
	'aria-labelledby'?: string;
}
