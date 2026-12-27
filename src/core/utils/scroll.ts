import {clamp} from './math';

export type ScrollAxis = 'x' | 'y';

export type ScrollEdges = {
	start: boolean;
	end: boolean;
	overflow: boolean;
};

export function readScrollEdges(
	node: HTMLElement,
	axis: ScrollAxis = 'x',
	offset = 1,
): ScrollEdges {
	const client = axis === 'x' ? node.clientWidth : node.clientHeight;
	const scroll = axis === 'x' ? node.scrollWidth : node.scrollHeight;
	const maxScroll = Math.max(0, scroll - client);
	const overflow = scroll > client + offset;
	const direction = axis === 'x'
		? (node.dir || node.ownerDocument.defaultView?.getComputedStyle(node).direction)
		: undefined;
	if (direction === 'rtl') {
		/* Стандартная RTL-модель: 0 у правого края, отрицательные значения влево. */
		const fromLeft = maxScroll - clamp(-node.scrollLeft, 0, maxScroll);
		return {
			start: fromLeft > offset,
			end: fromLeft < maxScroll - offset,
			overflow,
		};
	}
	const position = axis === 'x' ? node.scrollLeft : node.scrollTop;
	return {
		start: position > offset,
		end: position + client < scroll - offset,
		overflow,
	};
}

export function observeScroll(
	target: HTMLElement | Window,
	sync: (reason: 'scroll' | 'layout') => void,
	content?: HTMLElement | null,
	subtree = false,
): () => void {
	const onScroll = () => sync('scroll');
	const onLayout = () => sync('layout');
	target.addEventListener('scroll', onScroll, {passive: true});
	const box = target instanceof Window ? document.documentElement : target;
	const observedContent = content ?? (target instanceof Window ? document.body : target);
	const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(onLayout);
	resize?.observe(box);
	if (observedContent !== box) resize?.observe(observedContent);
	const watchChildren = () => {
		Array.from(observedContent.children).forEach((child) => {
			if (child instanceof HTMLElement) resize?.observe(child);
		});
	};
	watchChildren();
	const mutations = typeof MutationObserver === 'undefined' ? null : new MutationObserver((records) => {
		for (const record of records) {
			for (const child of record.addedNodes) {
				if (child instanceof HTMLElement) resize?.observe(child);
			}
			for (const child of record.removedNodes) {
				if (child instanceof HTMLElement) resize?.unobserve(child);
			}
		}
		sync('layout');
	});
	mutations?.observe(observedContent, {
		childList: true,
		subtree,
		attributes: subtree,
		characterData: subtree,
	});
	return () => {
		target.removeEventListener('scroll', onScroll);
		resize?.disconnect();
		mutations?.disconnect();
	};
}
