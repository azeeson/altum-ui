import type {
	ComponentPropsWithoutRef,
	ReactNode,
	Ref,
} from 'react';
import type {ActionListEntry, ActionListGroup, ActionListItem} from '../ActionList/ActionList.types';
import type {
	DropdownAlign,
	DropdownPopup,
	DropdownTriggerSlotProps,
	DropdownWidthMode,
} from '../Dropdown/Dropdown';
import type {RenderChildrenFn} from '../../core/utils/renderChildren';

/** Режим открытия: клик по `trigger` или ПКМ / Shift+F10 по `children`. */
export type MenuTrigger = RenderChildrenFn<DropdownTriggerSlotProps> | 'context';

/**
 * Свойства `Menu`.
 * Клик — render-prop `trigger={(props, ref) => <ButtonIcon {...props} rootRef={ref} …/>}`;
 * контекст — `trigger="context"` и область в `children`.
 */
export interface MenuProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	/**
	 * Render-prop триггера клика или `"context"` (ПКМ / клавиша ContextMenu / Shift+F10).
	 * @example
	 * trigger={(props, ref) => <ButtonIcon {...props} rootRef={ref} icon={<IconMenu />} aria-label="Меню" />}
	 */
	trigger: MenuTrigger;
	/** Область контекстного меню. Нужна при `trigger="context"`. */
	children?: ReactNode;
	/**
	 * Пункты и разделители. `{ type: 'separator' }` — линия, как в `Listbox`.
	 * С `groups` линия остаётся в группе по `groupId`; без `groupId` — в хвосте без заголовка.
	 */
	items: ActionListEntry[];
	groups?: ActionListGroup[];
	/** Нативное открытие и закрытие. Не держит видимость. */
	onOpenChange?: (open: boolean) => void;
	/** Программный показ. Тот же объект, что зовёт `show` у контекстного меню. */
	popupRef?: Ref<DropdownPopup | null>;
	align?: DropdownAlign;
	widthMode?: DropdownWidthMode;
	mobileTitle?: ReactNode;
	emptyText?: string;
	onAction?: (item: ActionListItem) => void;
	/** Узел панели (клик) или область контекстного меню. */
	rootRef?: Ref<HTMLDivElement>;
}
