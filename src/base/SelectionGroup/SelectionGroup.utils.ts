import type {KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent} from 'react';
import {handleRovingFocus} from '../../core/utils/roving';

export type SelectionType = 'radio' | 'checkbox';

/** Корень группы: общий предок пунктов и панелей. */
export const SELECTION_ROOT_ATTR = 'data-selection-root';

/** Значение пункта. По нему клик и стрелки находят кнопку. */
export const SELECTION_VALUE_ATTR = 'data-selection-value';

/** Индекс пункта в `options`; по нему события восстанавливают типизированное значение. */
export const SELECTION_TOKEN_ATTR = 'data-selection-token';

/** Список, который ловит клик. Вложенный список не отдаёт событие внешнему. */
export const SELECTION_LIST_ATTR = 'data-selection-list';

/** Пункт выбран. Стили и синхронизация читают атрибут, не React-state. */
export const SELECTION_SELECTED_ATTR = 'data-selected';

/**
 * tabindex пункта: у checkbox каждый доступный пункт в порядке Tab,
 * у radio — только выбранный.
 */
export function selectionItemTabIndex(
	type: SelectionType,
	selected: boolean,
	disabled: boolean,
	readOnly: boolean,
): number {
	if (type === 'checkbox') return disabled || readOnly ? -1 : 0;
	return selected && !disabled && !readOnly ? 0 : -1;
}

/**
 * Пункт выбран: у `radio` значение совпадает, у `checkbox` входит в массив.
 */
export function isSelectionSelected(
	type: SelectionType,
	value: string | number | readonly (string | number)[],
	itemValue: string | number,
): boolean {
	if (type === 'checkbox') {
		return Array.isArray(value) && value.includes(itemValue);
	}
	return value === itemValue;
}

/**
 * Следующее значение группы.
 * `radio` заменяет выбор. `checkbox` добавляет пункт или снимает его.
 */
export function nextSelectionValue(
	type: SelectionType,
	current: string | number | readonly (string | number)[],
	itemValue: string | number,
): string | number | (string | number)[] {
	if (type !== 'checkbox') return itemValue;
	const list = Array.isArray(current) ? [...current] : [];
	if (list.includes(itemValue)) {
		return list.filter((entry) => entry !== itemValue);
	}
	return [...list, itemValue];
}

export function resolveSelectionNext<T extends string | number | readonly (string | number)[]>(
	event: ReactMouseEvent<HTMLElement> | ReactKeyboardEvent<HTMLElement>,
	{
		type,
		value,
		interactive,
		resolveValue,
	}: {
		type: SelectionType;
		value: T;
		interactive: boolean;
		resolveValue?: (itemValue: string, itemToken: string | null) => string | number | undefined;
	},
): T | undefined {
	let next: T | undefined;
	const trigger = (itemValue: string, itemToken: string | null) => {
		if (!interactive) return;
		const resolved = resolveValue ? resolveValue(itemValue, itemToken) : itemValue;
		if (resolved === undefined) return;
		next = nextSelectionValue(type, value, resolved) as T;
	};
	if ('key' in event) {
		handleSelectionKeyDown(event, trigger);
	} else {
		handleSelectionClick(event, trigger);
	}
	return next;
}

/**
 * Клик по пункту. Вложенная группа не отдаёт событие внешней:
 * ближайший `[data-selection-list]` должен быть текущим контейнером.
 */
export function handleSelectionClick(
	event: ReactMouseEvent<HTMLElement>,
	trigger: (itemValue: string, itemToken: string | null) => void,
): void {
	if (event.defaultPrevented) return;
	const item = (event.target as HTMLElement).closest<HTMLElement>(`[${SELECTION_VALUE_ATTR}]`);
	if (
		item == null
		|| item.hasAttribute('disabled')
		|| item.getAttribute('aria-disabled') === 'true'
	) return;
	if (item.closest(`[${SELECTION_LIST_ATTR}]`) !== event.currentTarget) return;
	const itemValue = item.getAttribute(SELECTION_VALUE_ATTR);
	if (!itemValue) return;
	trigger(itemValue, item.getAttribute(SELECTION_TOKEN_ATTR));
}

/**
 * Стрелки по пунктам. Ось и `activateOnFocus` читаются с корня.
 * Фокус переносит браузер, выбор — `trigger`.
 * Стрелка вне пункта (поле внутри панели) группу не двигает.
 */
export function handleSelectionKeyDown(
	event: ReactKeyboardEvent<HTMLElement>,
	trigger: (itemValue: string, itemToken: string | null) => void,
): void {
	if (event.defaultPrevented) return;
	const root = event.currentTarget.closest<HTMLElement>(`[${SELECTION_ROOT_ATTR}]`);
	if (root == null || root.hasAttribute('data-disabled') || root.hasAttribute('data-readonly')) return;

	const orientation = root.getAttribute('data-orientation') === 'vertical'
		? 'vertical' as const
		: 'horizontal' as const;
	const activate = root.getAttribute('data-activate-on-focus') !== 'false';
	const list = event.currentTarget;
	handleRovingFocus(
		event,
		list,
		`[${SELECTION_VALUE_ATTR}]`,
		(_nextIndex, next) => {
			if (!activate) return;
			const itemValue = next.getAttribute(SELECTION_VALUE_ATTR);
			if (itemValue) trigger(itemValue, next.getAttribute(SELECTION_TOKEN_ATTR));
		},
		{
			orientation,
			itemFilter: (item) => item.closest(`[${SELECTION_LIST_ATTR}]`) === list,
		},
	);
}
