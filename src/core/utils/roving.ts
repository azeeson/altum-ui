import type {KeyboardEvent} from 'react';
import {focusElement, getNextIndex, type ArrowOrientation} from './a11y';

export type RovingFocusOptions = {
	orientation?: ArrowOrientation;
	itemFilter?: (item: HTMLElement) => boolean;
};

export function handleRovingFocus(
	event: KeyboardEvent<HTMLElement> | globalThis.KeyboardEvent,
	container: HTMLElement,
	selector: string,
	onMove?: (index: number, item: HTMLElement) => void,
	{orientation = 'both', itemFilter}: RovingFocusOptions = {},
): boolean {
	const items = Array.from(container.querySelectorAll<HTMLElement>(selector)).filter((item) => (
		!item.hasAttribute('disabled')
		&& !item.hasAttribute('hidden')
		&& item.getAttribute('aria-disabled') !== 'true'
		&& (!itemFilter || itemFilter(item))
	));
	const current = items.indexOf(document.activeElement as HTMLElement);
	const next = getNextIndex(current, items.length, event.key, orientation);
	if (next === null || current < 0) return false;
	event.preventDefault();
	const item = items[next];
	focusElement(item);
	item?.scrollIntoView({
		block: 'nearest',
		inline: 'nearest'
	});
	if (item) onMove?.(next, item);
	return true;
}
