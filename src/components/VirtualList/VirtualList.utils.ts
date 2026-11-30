import type {UIEvent} from 'react';
import type {
	MountRange,
	ScrollTarget,
	VirtualListAlign,
	VirtualListProps,
	VirtualListRange,
	VirtualScrollMetrics,
} from './VirtualList.types';

export const DEFAULT_ESTIMATE = 48;
export const DEFAULT_OVERSCAN = 4;
export const EMPTY_RANGE: MountRange = {
	visibleStart: 0,
	visibleEnd: -1,
	start: 0,
	end: -1,
};

const END_EPSILON = 4;

export function cancelIdleTask(id: number | ReturnType<typeof setTimeout> | null): void {
	if (id == null) return;
	if (typeof cancelIdleCallback === 'function') cancelIdleCallback(id as number);
	else clearTimeout(id);
}

export function scheduleIdleTask(run: () => void): number | ReturnType<typeof setTimeout> {
	if (typeof requestIdleCallback === 'function') return requestIdleCallback(run);
	return setTimeout(run, 0);
}

export function resolveEstimate(
	estimateSize: number | ((index: number) => number) | undefined,
	index: number,
): number {
	if (typeof estimateSize === 'function') {
		return Math.max(1, estimateSize(index));
	}
	return Math.max(1, estimateSize ?? DEFAULT_ESTIMATE);
}

function findStartIndex(offsets: number[], scrollTop: number): number {
	let low = 0;
	let high = offsets.length - 1;
	let result = 0;

	while (low <= high) {
		const mid = (low + high) >>> 1;
		if (offsets[mid]! <= scrollTop) {
			result = mid;
			low = mid + 1;
		} else {
			high = mid - 1;
		}
	}

	return result;
}

export function unwrapScrollElement(
	scrollElement: HTMLElement | null | React.RefObject<HTMLElement | null> | undefined,
): HTMLElement | null {
	if (!scrollElement) return null;
	if (typeof scrollElement === 'object' && 'current' in scrollElement) {
		return scrollElement.current;
	}
	return scrollElement;
}

export function getScrollMetrics(target: ScrollTarget): VirtualScrollMetrics {
	if (target === window) {
		return {
			scrollTop: window.scrollY || document.documentElement.scrollTop,
			clientHeight: window.innerHeight,
		};
	}
	const element = target as HTMLElement;
	return {
		scrollTop: element.scrollTop,
		clientHeight: element.clientHeight,
	};
}

export function setScrollTop(target: ScrollTarget, value: number) {
	if (target === window) {
		window.scrollTo({top: value});
		return;
	}
	(target as HTMLElement).scrollTop = value;
}

/** Offset списка внутри scroll-content (scrollMargin). */
export function getListOffsetInScrollParent(
	list: HTMLElement,
	scrollParent: ScrollTarget,
): number {
	if (scrollParent === window) {
		return list.getBoundingClientRect().top
			+ (window.scrollY || document.documentElement.scrollTop);
	}

	const parent = scrollParent as HTMLElement;
	const parentRect = parent.getBoundingClientRect();
	const listRect = list.getBoundingClientRect();
	return listRect.top - parentRect.top + parent.scrollTop;
}

export function buildOffsets(
	count: number,
	getSize: (index: number) => number,
	gap: number,
): {
	list: number[];
	total: number;
} {
	const list = new Array<number>(count);
	let offset = 0;
	for (let index = 0; index < count; index += 1) {
		list[index] = offset;
		offset += Math.max(1, getSize(index)) + (index < count - 1 ? gap : 0);
	}
	return {
		list,
		total: count === 0 ? 0 : offset,
	};
}

/** Оценка или уже измеренная высота строки. */
export function resolveItemSize(
	measured: Array<number | undefined>,
	estimateSize: number | ((index: number) => number) | undefined,
	index: number,
): number {
	const size = measured[index];
	if (size != null && size > 0) return size;
	return resolveEstimate(estimateSize, index);
}

export function toReportedRange(
	mount: MountRange,
	count: number,
	mode: 'visible' | 'withOverscan',
): VirtualListRange {
	if (mode === 'withOverscan') {
		return {
			start: count === 0 ? 0 : mount.start,
			end: count === 0 ? -1 : mount.end,
			count,
		};
	}
	return {
		start: count === 0 ? 0 : mount.visibleStart,
		end: count === 0 ? -1 : mount.visibleEnd,
		count,
	};
}

/**
 * Куда поставить `scrollTop`, чтобы строка встала по `align`.
 * `null` — для `auto`, если строка уже целиком во вьюпорте.
 */
export function resolveAlignedScrollTop(options: {
	absoluteTop: number;
	itemSize: number;
	viewHeight: number;
	current: number;
	align: VirtualListAlign;
}): number | null {
	const {absoluteTop, itemSize, viewHeight, current, align} = options;
	const absoluteEnd = absoluteTop + itemSize;
	if (align === 'center') return absoluteTop - (viewHeight - itemSize) / 2;
	if (align === 'end') return absoluteEnd - viewHeight;
	if (align === 'start') return absoluteTop;
	if (absoluteTop < current) return absoluteTop;
	if (absoluteEnd > current + viewHeight) return absoluteEnd - viewHeight;
	return null;
}

export function computeMountRange(options: {
	count: number;
	offsets: number[];
	getSize: (index: number) => number;
	overscan: number;
	relativeScroll: number;
	viewportHeight: number;
}): MountRange {
	const {
		count,
		offsets,
		getSize,
		overscan,
		relativeScroll,
		viewportHeight,
	} = options;

	if (count === 0) {
		return {
			visibleStart: 0,
			visibleEnd: -1,
			start: 0,
			end: -1,
		};
	}

	const viewH = viewportHeight > 0 ? viewportHeight : 1;
	const visibleStart = findStartIndex(offsets, Math.max(0, relativeScroll));
	let visibleEnd = visibleStart;
	const bottom = relativeScroll + viewH;

	while (visibleEnd < count - 1 && offsets[visibleEnd]! + getSize(visibleEnd) < bottom) {
		visibleEnd += 1;
	}

	return {
		visibleStart,
		visibleEnd,
		start: Math.max(0, visibleStart - overscan),
		end: Math.min(count - 1, visibleEnd + overscan),
	};
}

interface VirtualizerEngineConfig {
	offsets: ReturnType<typeof buildOffsets>;
	estimateSize: VirtualListProps<unknown>['estimateSize'];
	overscan: number;
	external: boolean;
	windowScroll: boolean;
	scrollElement: VirtualListProps<unknown>['scrollElement'];
	metricsMode: boolean;
	scrollMetrics: VirtualListProps<unknown>['scrollMetrics'];
	scrollMetricsStore: VirtualListProps<unknown>['scrollMetricsStore'];
	onScroll: VirtualListProps<unknown>['onScroll'];
	onRangeChange: VirtualListProps<unknown>['onRangeChange'];
	onRangeChangeOptions: VirtualListProps<unknown>['onRangeChangeOptions'];
	getRoot: () => HTMLElement | null;
	setRange: (range: MountRange, transition: boolean) => void;
	onMeasure: () => void;
}

export class VirtualizerEngine {
	private config: VirtualizerEngineConfig;
	private measured: Array<number | undefined> = [];
	private range = EMPTY_RANGE;
	private lastReported: VirtualListRange | null = null;
	private idle: number | ReturnType<typeof setTimeout> | null = null;
	private rangeRaf = 0;
	private observer: ResizeObserver | null = null;
	private itemIndices = new WeakMap<Element, number>();
	private itemNodes = new Map<number, HTMLElement>();
	private itemRefCallbacks = new Map<number, (node: HTMLDivElement | null) => void>();
	private pendingScrollDelta = 0;
	private pendingTotalDelta = 0;
	private stickToEnd = false;
	private correctingScroll = false;

	constructor(config: VirtualizerEngineConfig) {
		this.config = config;
		this.resizeMeasurements();
	}

	update(config: Partial<VirtualizerEngineConfig>) {
		Object.assign(this.config, config);
		this.resizeMeasurements();
	}

	getItemSize(
		index: number,
		estimateSize: VirtualListProps<unknown>['estimateSize'] = this.config.estimateSize,
	) {
		return resolveItemSize(this.measured, estimateSize, index);
	}

	getItemRef(index: number) {
		let callback = this.itemRefCallbacks.get(index);
		if (!callback) {
			callback = (node) => this.setItemNode(index, node);
			this.itemRefCallbacks.set(index, callback);
		}
		return callback;
	}

	pruneItemRefs(range: MountRange) {
		this.itemRefCallbacks.forEach((_, index) => {
			if (index < range.start || index > range.end) {
				this.itemRefCallbacks.delete(index);
			}
		});
	}

	disposeItems() {
		this.observer?.disconnect();
		this.itemNodes.clear();
		this.itemRefCallbacks.clear();
	}

	sync(metrics: VirtualScrollMetrics, transition: boolean) {
		const {external, getRoot, offsets, overscan} = this.config;
		const target = this.readTarget();
		const list = getRoot();
		const listOffset = external && list && target
			? getListOffsetInScrollParent(list, target)
			: 0;
		const itemCount = offsets.list.length;
		const next = computeMountRange({
			count: itemCount,
			offsets: offsets.list,
			getSize: (index) => this.getItemSize(index),
			overscan,
			relativeScroll: external
				? Math.max(0, metrics.scrollTop - listOffset)
				: metrics.scrollTop,
			viewportHeight: metrics.clientHeight,
		});

		const prev = this.range;
		if (prev.start !== next.start || prev.end !== next.end) {
			this.range = next;
			this.config.setRange(next, transition);
		}

		const callback = this.config.onRangeChange;
		if (!callback) return;
		const options = this.config.onRangeChangeOptions;
		const reported = toReportedRange(next, itemCount, options?.mode ?? 'visible');
		const prevReported = this.lastReported;
		if (prevReported
			&& prevReported.start === reported.start
			&& prevReported.end === reported.end
			&& prevReported.count === reported.count) return;

		this.lastReported = reported;
		const run = () => callback(reported);
		const flushMode = options?.flush ?? 'sync';
		if (flushMode === 'idle') {
			cancelIdleTask(this.idle);
			this.idle = scheduleIdleTask(run);
		} else if (flushMode === 'layout') {
			if (this.rangeRaf) cancelAnimationFrame(this.rangeRaf);
			this.rangeRaf = requestAnimationFrame(() => {
				this.rangeRaf = 0;
				run();
			});
		} else {
			run();
		}
	}

	refresh(transition: boolean) {
		const {metricsMode, scrollMetrics, scrollMetricsStore} = this.config;
		if (metricsMode) {
			const metrics = scrollMetrics ?? scrollMetricsStore?.getSnapshot();
			if (metrics) this.sync(metrics, transition);
			return;
		}
		const target = this.readTarget();
		if (target) this.sync(getScrollMetrics(target), transition);
	}

	measure(index: number, rawSize: number) {
		const next = Math.max(1, Math.round(rawSize));
		const prev = this.measured[index];
		if (prev === next) return;

		const oldSize = prev ?? resolveEstimate(this.config.estimateSize, index);
		const delta = next - oldSize;
		this.measured[index] = next;

		const target = this.readTarget();
		const metrics = target ? getScrollMetrics(target) : null;
		const {external, offsets, getRoot} = this.config;
		const list = getRoot();

		if (target && metrics && delta !== 0) {
			const listOffset = external && list
				? getListOffsetInScrollParent(list, target)
				: 0;
			const relativeScroll = external
				? Math.max(0, metrics.scrollTop - listOffset)
				: metrics.scrollTop;
			const oldMax = Math.max(0, offsets.total - metrics.clientHeight);
			const nearEnd = relativeScroll >= oldMax - END_EPSILON;
			const itemTop = offsets.list[index] ?? 0;

			if (this.stickToEnd || nearEnd) {
				this.stickToEnd = true;
				this.pendingScrollDelta = 0;
				this.pendingTotalDelta += delta;
				const newMax = Math.max(
					0,
					offsets.total + this.pendingTotalDelta - metrics.clientHeight,
				);
				const absolute = external ? listOffset + newMax : newMax;
				this.correctingScroll = true;
				setScrollTop(target, absolute);
				this.correctingScroll = false;
			} else if (itemTop < relativeScroll) {
				this.pendingScrollDelta += delta;
			}
		}

		this.config.onMeasure();
	}

	correctScroll() {
		const target = this.readTarget();
		if (!target) return;

		const metrics = getScrollMetrics(target);
		const {external, getRoot, offsets} = this.config;
		const list = getRoot();
		const listOffset = external && list
			? getListOffsetInScrollParent(list, target)
			: 0;

		if (this.stickToEnd) {
			this.pendingScrollDelta = 0;
			this.pendingTotalDelta = 0;
			const maxScroll = Math.max(0, offsets.total - metrics.clientHeight);
			const absolute = external ? listOffset + maxScroll : maxScroll;
			if (Math.abs(metrics.scrollTop - absolute) > 0.5) {
				this.correctingScroll = true;
				setScrollTop(target, absolute);
				this.correctingScroll = false;
			}
			this.sync(getScrollMetrics(target), false);
			return;
		}

		this.pendingTotalDelta = 0;
		const delta = this.pendingScrollDelta;
		if (delta === 0) return;
		this.pendingScrollDelta = 0;
		this.correctingScroll = true;
		setScrollTop(target, Math.max(0, metrics.scrollTop + delta));
		this.correctingScroll = false;
		this.sync(getScrollMetrics(target), false);
	}

	listen(): () => void {
		let disposed = false;
		let removeListeners = () => undefined;
		let retryRaf = 0;

		const attach = () => {
			const list = this.config.getRoot();
			const target = this.readTarget();
			if (!list) return false;
			if (this.config.external && !this.config.metricsMode && !target) return false;

			const onResize = () => this.refresh(false);
			window.addEventListener('resize', onResize);

			let scrollNode: EventTarget | null = null;
			const onExternalScroll = (event: Event) => {
				const nextTarget = this.readTarget();
				if (!nextTarget) return;
				if (!this.correctingScroll) {
					const metrics = getScrollMetrics(nextTarget);
					const listNode = this.config.getRoot();
					const listOffset = this.config.external && listNode
						? getListOffsetInScrollParent(listNode, nextTarget)
						: 0;
					const relative = this.config.external
						? Math.max(0, metrics.scrollTop - listOffset)
						: metrics.scrollTop;
					const maxScroll = Math.max(
						0,
						this.config.offsets.total - metrics.clientHeight,
					);
					if (!(this.stickToEnd && relative >= maxScroll - END_EPSILON)) {
						this.stickToEnd = false;
						this.pendingScrollDelta = 0;
						this.pendingTotalDelta = 0;
					}
				}
				this.sync(getScrollMetrics(nextTarget), true);
				this.config.onScroll?.(event);
			};
			if (!this.config.metricsMode && this.config.external && target) {
				scrollNode = target === window ? window : target;
				scrollNode.addEventListener('scroll', onExternalScroll, {passive: true});
			}

			// Попап открывается без scroll/resize окна: высота scrollport была 0.
			let resizeObserver: ResizeObserver | undefined;
			if (typeof ResizeObserver !== 'undefined' && target instanceof HTMLElement) {
				resizeObserver = new ResizeObserver(() => this.refresh(false));
				resizeObserver.observe(target);
			}

			const store = this.config.scrollMetricsStore;
			const unsubscribe = this.config.scrollMetrics == null && store
				? store.subscribe(() => this.sync(store.getSnapshot(), true))
				: undefined;

			removeListeners = () => {
				scrollNode?.removeEventListener('scroll', onExternalScroll);
				window.removeEventListener('resize', onResize);
				resizeObserver?.disconnect();
				unsubscribe?.();
			};
			return true;
		};

		if (attach()) this.refresh(false);
		else {
			retryRaf = window.requestAnimationFrame(() => {
				if (disposed) return;
				if (attach()) this.refresh(false);
			});
		}

		return () => {
			disposed = true;
			if (retryRaf) window.cancelAnimationFrame(retryRaf);
			if (this.rangeRaf) {
				cancelAnimationFrame(this.rangeRaf);
				this.rangeRaf = 0;
			}
			cancelIdleTask(this.idle);
			this.idle = null;
			removeListeners();
		};
	}

	scrollToOffset(offset: number) {
		const target = this.readTarget();
		if (!target) return;
		const list = this.config.getRoot();
		const base = this.config.external && list
			? getListOffsetInScrollParent(list, target)
			: 0;
		setScrollTop(target, Math.max(0, base + offset));
		this.sync(getScrollMetrics(target), true);
	}

	scrollToIndex(index: number, options?: {align?: VirtualListAlign}) {
		const target = this.readTarget();
		const {external, offsets, getRoot} = this.config;
		const itemCount = offsets.list.length;
		if (!target || itemCount === 0) return;

		const clamped = Math.max(0, Math.min(itemCount - 1, index));
		const itemOffset = offsets.list[clamped] ?? 0;
		const itemSize = this.getItemSize(clamped);
		const metrics = getScrollMetrics(target);
		const list = getRoot();
		const base = external && list
			? getListOffsetInScrollParent(list, target)
			: 0;
		const aligned = resolveAlignedScrollTop({
			absoluteTop: base + itemOffset,
			itemSize,
			viewHeight: metrics.clientHeight,
			current: metrics.scrollTop,
			align: options?.align ?? 'auto',
		});
		if (aligned == null) return;
		const maxScroll = Math.max(0, (external
			? base + offsets.total
			: offsets.total) - metrics.clientHeight);
		const nextTop = Math.max(0, Math.min(maxScroll, aligned));
		const align = options?.align ?? 'auto';
		if (align === 'end' || nextTop >= maxScroll - END_EPSILON) {
			this.stickToEnd = true;
			this.pendingScrollDelta = 0;
		} else {
			this.stickToEnd = false;
		}
		this.correctingScroll = true;
		setScrollTop(target, nextTop);
		this.correctingScroll = false;
		this.sync(getScrollMetrics(target), true);
	}

	getScrollElement() {
		return this.readTarget();
	}

	handleSelfScroll(node: HTMLDivElement, event: UIEvent<HTMLDivElement>) {
		if (this.config.external || this.config.metricsMode) return;
		if (this.correctingScroll) {
			this.sync(getScrollMetrics(node), true);
			this.config.onScroll?.(event);
			return;
		}
		const maxScroll = Math.max(0, node.scrollHeight - node.clientHeight);
		// Отложенный scroll после programmatic setScrollTop не сбрасывает stick у края.
		if (!(this.stickToEnd && node.scrollTop >= maxScroll - END_EPSILON)) {
			this.stickToEnd = false;
			this.pendingScrollDelta = 0;
			this.pendingTotalDelta = 0;
		}
		this.sync(getScrollMetrics(node), true);
		this.config.onScroll?.(event);
	}

	private resizeMeasurements() {
		const count = this.config.offsets.list.length;
		if (this.measured.length === count) return;
		const next = new Array<number | undefined>(count);
		for (let index = 0; index < Math.min(count, this.measured.length); index += 1) {
			next[index] = this.measured[index];
		}
		this.measured = next;
	}

	private readTarget(): ScrollTarget | null {
		const {getRoot, windowScroll, scrollElement, external} = this.config;
		if (windowScroll) return window;
		const externalElement = unwrapScrollElement(scrollElement);
		if (externalElement) return externalElement;
		if (external) return null;
		return getRoot();
	}

	private setItemNode(index: number, node: HTMLDivElement | null) {
		const prev = this.itemNodes.get(index);
		if (prev === node) return;

		if (prev) {
			this.observer?.unobserve(prev);
			this.itemIndices.delete(prev);
			this.itemNodes.delete(index);
		}

		if (!node) return;

		this.itemNodes.set(index, node);
		this.itemIndices.set(node, index);

		const apply = (size: number) => {
			if (size > 0) this.measure(index, size);
		};

		if (typeof ResizeObserver === 'undefined') {
			apply(node.offsetHeight);
			return;
		}

		if (!this.observer) {
			this.observer = new ResizeObserver((entries) => {
				entries.forEach((entry) => {
					const entryIndex = this.itemIndices.get(entry.target);
					if (entryIndex === undefined) return;
					const currentNode = this.itemNodes.get(entryIndex);
					if (currentNode !== entry.target) return;
					const borderBox = entry.borderBoxSize?.[0]?.blockSize;
					const nextSize = borderBox ?? entry.contentRect.height ?? currentNode.offsetHeight;
					if (nextSize > 0) this.measure(entryIndex, nextSize);
				});
			});
		}
		this.observer.observe(node);
		apply(node.offsetHeight);
	}
}
