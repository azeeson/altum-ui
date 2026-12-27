import type {
	AriaRole,
	CSSProperties,
	HTMLAttributes,
	MouseEvent,
	ReactNode,
	Ref,
} from 'react';
import type {RenderChildrenFn} from '../../core/utils/renderChildren';
import type {AnchorAlign, AnchorSide} from '../../types';

/**
 * Визуальный вариант контента.
 * - `panel` — диалог/карточка
 * - `plain` — без chrome (только позиционирование). Подсказка — `Tooltip`.
 */
export type PopoverContentVariant = 'panel' | 'plain';

/** Как клик по инвокеру действует на панель. Комбобокс — `show`. */
export type PopoverTargetAction = 'toggle' | 'show' | 'hide';

/** Slot-пропсы, которые `Popover` передаёт в render-prop `trigger`. */
export type PopoverTriggerSlotProps = {
	/** HTML `popovertarget`. Нижний регистр — иначе React 18 не ставит атрибут на DOM. */
	popovertarget?: string;
	popovertargetaction?: PopoverTargetAction;
	onClick?: (event: MouseEvent<HTMLElement>) => void;
	style?: CSSProperties;
};

/**
 * Свойства `Popover` — панель через `children`, якорь через `trigger`.
 * Хост панели — `Overlay variant="floating"`; открытие и light dismiss —
 * нативный `popover="auto"` и `popovertarget`.
 */
export interface PopoverProps {
	/** Содержимое панели. */
	children?: ReactNode;
	/**
	 * Якорь: render-prop `(props, ref) => …`. `props` содержит `popovertarget`
	 * и нативные обработчики, `ref` получает `anchor-name`.
	 * @example
	 * <Popover
	 *   trigger={(props, ref) => <Button {...props} rootRef={ref}>Открыть</Button>}
	 * >
	 *   Панель
	 * </Popover>
	 */
	trigger: RenderChildrenFn<PopoverTriggerSlotProps>;
	/** Дополнительные атрибуты триггера, объединяемые с нативными slot-пропсами Popover. */
	triggerProps?: HTMLAttributes<HTMLElement> & {type?: 'button'};
	/** id панели. Без пропа — стабильный id из `useId`. */
	id?: string;
	disabled?: boolean;
	/**
	 * Chrome панели: `panel` | `plain`.
	 * @default 'panel'
	 */
	variant?: PopoverContentVariant;
	/** className панели. */
	className?: string;
	/** ARIA role. @default `'dialog'` */
	role?: AriaRole;
	/** Доступное имя панели. */
	'aria-label'?: string;
	/** Доступное имя панели через связанный элемент. */
	'aria-labelledby'?: string;
	/** Предпочтительная сторона панели относительно триггера; при нехватке места — flip. @default 'bottom' */
	side?: AnchorSide;
	/** Выравнивание вдоль стороны. @default 'center' */
	align?: AnchorAlign;
	/**
	 * Ширина панели относительно якоря.
	 * `trigger` — как якорь, `content` — по контенту, `trigger-fit` — не уже якоря.
	 * Без пропа ширина по контенту.
	 */
	widthMode?: 'trigger' | 'content' | 'trigger-fit';
	/**
	 * `toggle` — клик открывает и закрывает. `show` — клик только открывает (комбобокс).
	 * @default 'toggle'
	 */
	popoverTargetAction?: PopoverTargetAction;
	/** Управляемая видимость панели. Без пропа панель управляется нативным Popover API. */
	open?: boolean;
	/** Показать панель после монтирования через `showPopover()` в неконтролируемом режиме. */
	defaultOpen?: boolean;
	/** Изменение видимости через `popovertarget`, light dismiss или управляющий проп `open`. */
	onOpenChange?: (open: boolean) => void;
	/** Узел панели (`showPopover` / `hidePopover`). */
	panelRef?: Ref<HTMLElement | null>;
	/** Корень панели: тот же узел, что у `Overlay` (для замеров и сторонних эффектов). */
	rootRef?: Ref<HTMLElement>;
}
