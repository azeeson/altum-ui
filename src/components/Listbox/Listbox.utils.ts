import type {ReactNode} from 'react';
import {
	defaultListboxFilterFn,
	groupListboxEntries,
	type ListboxFilterFn,
	type ListboxGroup,
	type ListboxOption,
	type ListboxSourceEntry,
} from '../../core/utils/listboxOptions';
import type {ListboxEntry, ListboxSeparator} from './Listbox.types';

/** Индекс пункта в плоском списке. Клавиатура и клик читают его с DOM. */
export const LISTBOX_INDEX_ATTR = 'data-index';

/** Подсветка клавиатуры и указателя. Внешний вид — в CSS, не классом из JS. */
export const LISTBOX_HIGHLIGHTED_ATTR = 'data-highlighted';

/**
 * Разделитель, а не пункт. У пункта нет поля `type`.
 */
export function isListboxSeparator<T extends ListboxOption>(
	entry: ListboxEntry<T>,
): entry is ListboxSeparator {
	return 'type' in entry && entry.type === 'separator';
}

/** Слот отрисовки: пункт с индексом подсветки или разделитель. */
export type ListboxSlot<T extends ListboxOption = ListboxOption> =
	| {
		type: 'option';
		option: T;
		index: number;
	}
	| {
		type: 'separator';
		key: string;
	};

export interface ListboxViewGroup<T extends ListboxOption = ListboxOption> {
	id: string;
	label: ReactNode | null;
	slots: ListboxSlot<T>[];
}

export interface ListboxView<T extends ListboxOption = ListboxOption> {
	options: T[];
	slots: ListboxSlot<T>[];
	/** Позиция пункта в `slots` — для прокрутки виртуального списка. */
	slotIndexByOption: number[];
	groups: ListboxViewGroup<T>[] | null;
}

/**
 * Слоты для рендера. Индексы подсветки есть только у пунктов.
 * Без групп порядок как в `entries`. С группами разделитель с `groupId` остаётся в группе,
 * без `groupId` — в хвосте. Пустые группы отбрасываются.
 *
 * @param entries - Пункты и разделители.
 * @param groups - Метаданные групп. Пустой список — плоский список.
 */
export function buildListboxView<T extends ListboxOption>(
	entries: readonly ListboxEntry<T>[],
	groups?: readonly ListboxGroup[],
): ListboxView<T> {
	const options: T[] = [];
	const slotIndexByOption: number[] = [];
	let cursor = 0;
	const stamp = (rows: readonly ListboxSourceEntry<ListboxEntry<T>>[]) => (
		rows.map(({entry, source}): ListboxSlot<T> => {
			const slotIndex = cursor;
			cursor += 1;
			if (isListboxSeparator(entry)) {
				return {
					type: 'separator',
					key: entry.id ?? `separator-${source}`,
				};
			}
			const index = options.length;
			options.push(entry);
			slotIndexByOption[index] = slotIndex;
			return {
				type: 'option',
				option: entry,
				index,
			};
		})
	);

	const grouped = groupListboxEntries(entries, groups);
	if (!groups?.length) {
		return {
			options,
			slots: stamp(grouped[0]?.entries ?? []),
			slotIndexByOption,
			groups: null,
		};
	}

	const viewGroups = grouped.flatMap((group) => {
		const slots = stamp(group.entries);
		return slots.length > 0 ? [
			{
				id: group.id,
				label: group.label,
				slots,
			}
		] : [];
	});
	return {
		options,
		slots: viewGroups.flatMap((group) => group.slots),
		slotIndexByOption,
		groups: viewGroups.length > 0 ? viewGroups : null,
	};
}

export function matchesListboxOption<T extends ListboxOption>(
	option: T,
	query: string,
	filterFn: ListboxFilterFn<T>,
): boolean {
	return !query.trim() || filterFn(option, query);
}

/** DOM-фильтр сохраняет узлы опций и меняет только `hidden`. */
export function applyListboxDomFilter<T extends ListboxOption>(
	root: HTMLElement,
	listboxId: string,
	options: readonly T[],
	query: string,
	filterFn: ListboxFilterFn<T> = defaultListboxFilterFn as ListboxFilterFn<T>,
): number {
	let matches = 0;
	options.forEach((option, index) => {
		const visible = matchesListboxOption(option, query, filterFn)
			&& option.buttonProps?.hidden !== true;
		if (visible) matches += 1;
		const row = document.getElementById(`${listboxId}-option-${index}`);
		row?.toggleAttribute('hidden', !visible);
	});
	root.querySelectorAll<HTMLElement>('[role="group"]').forEach((group) => {
		group.toggleAttribute('hidden', !group.querySelector('[role="option"]:not([hidden])'));
	});
	root.querySelectorAll<HTMLElement>('[data-separator]').forEach((separator) => {
		if (!query.trim()) {
			separator.removeAttribute('hidden');
			return;
		}
		const parent = separator.parentElement;
		if (!parent) return;
		const nodes = Array.from(parent.children);
		const index = nodes.indexOf(separator);
		const visible = (node: Element) => (
			node.getAttribute('role') === 'option' && !node.hasAttribute('hidden')
		);
		separator.toggleAttribute(
			'hidden',
			!(nodes.slice(0, index).some(visible) && nodes.slice(index + 1).some(visible)),
		);
	});
	return matches;
}

/** Снимает только imperative-фильтр, восстанавливая исходный `buttonProps.hidden`. */
export function clearListboxDomFilter<T extends ListboxOption>(
	root: HTMLElement,
	options: readonly T[],
): void {
	root.querySelectorAll<HTMLElement>('[role="option"]').forEach((row) => {
		const index = Number(row.getAttribute(LISTBOX_INDEX_ATTR));
		row.toggleAttribute('hidden', options[index]?.buttonProps?.hidden === true);
	});
	root.querySelectorAll<HTMLElement>('[role="group"], [data-separator]').forEach((node) => {
		node.removeAttribute('hidden');
	});
}
