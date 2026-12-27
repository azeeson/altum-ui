import {
	useCallback,
	useContext,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
	type RefObject,
} from 'react';
import {LayoutScrollContext} from '../components/Layout/LayoutScrollContext';
import type {
	ScrollTarget,
	VirtualListAlign,
	VirtualListRange,
} from '../components/VirtualList/VirtualList.types';

const DEFAULT_ESTIMATE = 48;
const DEFAULT_OVERSCAN = 4;

interface MountRange {
	visibleStart: number;
	visibleEnd: number;
	start: number;
	end: number;
}

const EMPTY_MOUNT: MountRange = {
	visibleStart: 0,
	visibleEnd: -1,
	start: 0,
	end: -1,
};

/** Узел или ref узла скроллпорта / списка. */
export type VirtualizerElement = HTMLElement | null | RefObject<HTMLElement | null>;

/**
 * Смонтированное окно, включая overscan.
 * `end` равен `-1`, когда рендерить нечего.
 */
export interface VirtualizerRange {
	start: number;
	end: number;
}

/** Результат `useVirtualizer`. */
export interface VirtualizerInstance {
	/** Индексы, которые нужно смонтировать (видимые ± overscan). */
	range: VirtualizerRange;
	/** Полная высота списка, px. */
	totalSize: number;
	/** Сдвиг первого смонтированного элемента, px. */
	startOffset: number;
	/** Хвост после последнего смонтированного элемента, px. */
	endOffset: number;
	/** Ref строки или части `expanded`; высоты этих узлов суммируются. */
	getItemRef: (index: number, part?: string) => (node: HTMLElement | null) => void;
	scrollToIndex: (index: number, options?: {align?: VirtualListAlign}) => void;
	scrollToOffset: (offset: number) => void;
	getScrollElement: () => ScrollTarget | null;
	/** Обработчик scroll. Хук уже вешает его на скроллпорт. */
	onScroll: (event: Event) => void;
}

/**
 * Параметры окна.
 * Скроллпорт: `scrollElement`, иначе `window` при `useWindowScroll`,
 * иначе собственный узел при `height`, иначе scrollport ближайшего `Layout`.
 */
export interface UseVirtualizerOptions {
	count: number;
	/**
	 * Оценка высоты строки до измерения.
	 * @default 48
	 */
	estimateSize?: number | ((index: number) => number);
	/**
	 * Сколько строк держать за краем вьюпорта.
	 * @default 4
	 */
	overscan?: number;
	/**
	 * Зазор между строками, px. Входит в оффсеты, не в высоту строки.
	 * @default 0
	 */
	gap?: number;
	/**
	 * Высота собственного скроллпорта.
	 * Без `scrollElement` и без `useWindowScroll` хук скроллит `listElement`.
	 */
	height?: number | string;
	/** Внешний скроллпорт: элемент или ref. */
	scrollElement?: VirtualizerElement;
	/**
	 * Скролл окна документа.
	 * @default false
	 */
	useWindowScroll?: boolean;
	/**
	 * Узел списка внутри внешнего скроллера.
	 * Его offset вычитается из `scrollTop`. Для собственного вьюпорта это скроллящийся узел.
	 */
	listElement?: VirtualizerElement;
	/**
	 * Видимый диапазон без overscan.
	 * Вызывается при смене индексов, не на каждый пиксель.
	 */
	onRangeChange?: (range: VirtualListRange) => void;
	/** Событие scroll скроллпорта. Хук вызывает его из своего слушателя. */
	onScroll?: (event: Event) => void;
}

/** Хук, который можно передать в `Listbox`, `SortableList`, `Table`, `Select`. */
export type UseVirtualizerHook = typeof useVirtualizer;

interface VirtualizerState {
	count: number;
	offsets: number[];
	total: number;
	overscan: number;
	estimateSize: number | ((index: number) => number);
	useWindowScroll: boolean;
	height: number | string | undefined;
	scrollElement: VirtualizerElement | undefined;
	listElement: VirtualizerElement | undefined;
	layoutScroll: RefObject<HTMLElement | null> | null;
	onRangeChange?: (range: VirtualListRange) => void;
	onScroll?: (event: Event) => void;
	sync: () => MountRange | null;
	commitSize: (index: number, raw: number) => void;
	measure: (index: number) => void;
	assign: (index: number, part: string | undefined, node: HTMLElement | null) => void;
}

function resolveEstimate(
	estimateSize: number | ((index: number) => number) | undefined,
	index: number,
): number {
	if (typeof estimateSize === 'function') return Math.max(1, estimateSize(index));
	return Math.max(1, estimateSize ?? DEFAULT_ESTIMATE);
}

function itemSize(
	measured: Array<number | undefined>,
	estimateSize: number | ((index: number) => number) | undefined,
	index: number,
): number {
	const size = measured[index];
	if (size != null && size > 0) return size;
	return resolveEstimate(estimateSize, index);
}

function buildOffsets(
	count: number,
	getSize: (index: number) => number,
	gap: number,
): {
	list: number[];
	total: number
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

function computeMountRange(options: {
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
	if (count === 0) return EMPTY_MOUNT;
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

function unwrap(value: VirtualizerElement | undefined): HTMLElement | null {
	if (!value) return null;
	if (typeof value === 'object' && 'current' in value) return value.current;
	return value;
}

function readTarget(state: VirtualizerState): ScrollTarget | null {
	if (state.useWindowScroll) return window;
	if (state.scrollElement != null) return unwrap(state.scrollElement);
	if (state.height != null) return unwrap(state.listElement);
	return state.layoutScroll?.current ?? unwrap(state.listElement);
}

function readMetrics(target: ScrollTarget): {
	scrollTop: number;
	clientHeight: number
} {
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

function writeScrollTop(target: ScrollTarget, value: number) {
	if (target === window) {
		window.scrollTo({top: value});
		return;
	}
	(target as HTMLElement).scrollTop = value;
}

/** Offset списка внутри scroll-content. */
function listOffset(list: HTMLElement, scrollParent: ScrollTarget): number {
	if (scrollParent === window) {
		return list.getBoundingClientRect().top
			+ (window.scrollY || document.documentElement.scrollTop);
	}
	const parent = scrollParent as HTMLElement;
	const parentRect = parent.getBoundingClientRect();
	const listRect = list.getBoundingClientRect();
	return listRect.top - parentRect.top + parent.scrollTop;
}

function alignedScrollTop(options: {
	absoluteTop: number;
	itemSize: number;
	viewHeight: number;
	current: number;
	align: VirtualListAlign;
}): number | null {
	const {
		absoluteTop,
		itemSize: size,
		viewHeight,
		current,
		align,
	} = options;
	const absoluteEnd = absoluteTop + size;
	if (align === 'center') return absoluteTop - (viewHeight - size) / 2;
	if (align === 'end') return absoluteEnd - viewHeight;
	if (align === 'start') return absoluteTop;
	if (absoluteTop < current) return absoluteTop;
	if (absoluteEnd > current + viewHeight) return absoluteEnd - viewHeight;
	return null;
}

function sameMount(a: MountRange, b: MountRange): boolean {
	return a.start === b.start
		&& a.end === b.end
		&& a.visibleStart === b.visibleStart
		&& a.visibleEnd === b.visibleEnd;
}

/**
 * Окно виртуального списка: бинарный поиск по оффсетам и один ResizeObserver на строки.
 * Слушает скроллпорт сам. `onRangeChange` — после смены видимых индексов, не на каждый пиксель.
 *
 * @returns Окно с overscan, распорки и прокрутка к индексу (`start` / `center` / `end` / `auto`).
 *
 * @example
 * const listRef = useRef<HTMLDivElement>(null);
 * const virtualizer = useVirtualizer({
 *   count: rows.length,
 *   estimateSize: 48,
 *   height: 400,
 *   listElement: listRef,
 * });
 */
export function useVirtualizer({
	count,
	estimateSize = DEFAULT_ESTIMATE,
	overscan = DEFAULT_OVERSCAN,
	gap = 0,
	height,
	scrollElement,
	useWindowScroll = false,
	listElement,
	onRangeChange,
	onScroll,
}: UseVirtualizerOptions): VirtualizerInstance {
	const layoutScroll = useContext(LayoutScrollContext);
	const measuredRef = useRef<Array<number | undefined>>([]);
	const [measureVersion, setMeasureVersion] = useState(0);
	const [mount, setMount] = useState<MountRange>(EMPTY_MOUNT);
	const reportedRef = useRef<VirtualListRange | null>(null);
	const nodesRef = useRef(new Map<string, HTMLElement>());
	const indexByNodeRef = useRef(new WeakMap<Element, number>());
	const callbacksRef = useRef(new Map<string, (node: HTMLElement | null) => void>());
	const observerRef = useRef<ResizeObserver | null>(null);
	const scrollFrameRef = useRef<number | null>(null);
	const stateRef = useRef<VirtualizerState | null>(null);

	if (measuredRef.current.length !== count) {
		const next = measuredRef.current.slice(0, count);
		next.length = count;
		measuredRef.current = next;
	}

	const offsets = useMemo(
		() => buildOffsets(
			count,
			(index) => itemSize(measuredRef.current, estimateSize, index),
			gap,
		),
		// measureVersion — сигнал, что measuredRef обновился на месте.
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[
			count,
			estimateSize,
			gap,
			measureVersion,
		],
	);

	stateRef.current = {
		count,
		offsets: offsets.list,
		total: offsets.total,
		overscan,
		estimateSize,
		useWindowScroll,
		height,
		scrollElement,
		listElement,
		layoutScroll,
		onRangeChange,
		onScroll,
		sync() {
			const state = stateRef.current;
			if (!state) return null;
			const target = readTarget(state);
			if (!target) return null;
			const metrics = readMetrics(target);
			const list = unwrap(state.listElement);
			const external = target !== list;
			const base = external && list ? listOffset(list, target) : 0;
			const relative = external
				? Math.max(0, metrics.scrollTop - base)
				: metrics.scrollTop;
			const next = computeMountRange({
				count: state.count,
				offsets: state.offsets,
				getSize: (index) => itemSize(measuredRef.current, state.estimateSize, index),
				overscan: state.overscan,
				relativeScroll: relative,
				viewportHeight: metrics.clientHeight,
			});
			setMount((prev) => (sameMount(prev, next) ? prev : next));
			return next;
		},
		commitSize(index, raw) {
			const next = Math.max(1, Math.round(raw));
			const measured = measuredRef.current;
			if (measured[index] === next) return;
			const previous = measured[index]
				?? resolveEstimate(stateRef.current?.estimateSize, index);
			measured[index] = next;
			if (previous === next) return;
			setMeasureVersion((version) => version + 1);
		},
		measure(index) {
			const nodes = nodesRef.current;
			const main = nodes.get(`${index}`);
			if (!main) return;
			const size = main.offsetHeight + (nodes.get(`${index}:expanded`)?.offsetHeight ?? 0);
			if (size > 0) stateRef.current?.commitSize(index, size);
		},
		assign(index, part, node) {
			const key = part ? `${index}:${part}` : `${index}`;
			const nodes = nodesRef.current;
			const prev = nodes.get(key);
			if (prev === node) return;
			if (prev) {
				observerRef.current?.unobserve(prev);
				indexByNodeRef.current.delete(prev);
				nodes.delete(key);
			}
			if (node) {
				nodes.set(key, node);
				indexByNodeRef.current.set(node, index);
			}
			if (nodes.get(`${index}`)) stateRef.current?.measure(index);
			if (!node || typeof ResizeObserver === 'undefined') return;
			if (!observerRef.current) {
				observerRef.current = new ResizeObserver((entries) => {
					const state = stateRef.current;
					if (!state) return;
					entries.forEach((entry) => {
						const row = indexByNodeRef.current.get(entry.target);
						if (row == null) return;
						const tracked = nodesRef.current;
						if (
							tracked.get(`${row}`) !== entry.target
							&& tracked.get(`${row}:expanded`) !== entry.target
						) return;
						state.measure(row);
					});
				});
			}
			observerRef.current.observe(node);
		},
	};

	const getItemRef = useCallback((index: number, part?: string) => {
		const key = part ? `${index}:${part}` : `${index}`;
		const callbacks = callbacksRef.current;
		let callback = callbacks.get(key);
		if (!callback) {
			callback = (node) => stateRef.current?.assign(index, part, node);
			callbacks.set(key, callback);
		}
		return callback;
	}, []);

	const handleScroll = useCallback((event: Event) => {
		const state = stateRef.current;
		if (!state) return;
		state.sync();
		state.onScroll?.(event);
	}, []);

	const scrollKey = useWindowScroll
		? 'window'
		: scrollElement != null
			? 'element'
			: height != null
				? 'own'
				: layoutScroll;

	useLayoutEffect(() => {
		let disposed = false;
		let remove = () => {};
		let retry = 0;
		const attach = () => {
			const state = stateRef.current;
			const target = state ? readTarget(state) : null;
			if (!target) return false;
			const onResize = () => stateRef.current?.sync();
			window.addEventListener('resize', onResize);
			const scrollNode: EventTarget = target === window ? window : target;
			scrollNode.addEventListener('scroll', handleScroll, {passive: true});
			let viewportObserver: ResizeObserver | undefined;
			if (typeof ResizeObserver !== 'undefined' && target instanceof HTMLElement) {
				viewportObserver = new ResizeObserver(() => stateRef.current?.sync());
				viewportObserver.observe(target);
			}
			remove = () => {
				scrollNode.removeEventListener('scroll', handleScroll);
				window.removeEventListener('resize', onResize);
				viewportObserver?.disconnect();
			};
			stateRef.current?.sync();
			return true;
		};
		if (!attach()) {
			retry = requestAnimationFrame(() => {
				if (!disposed) attach();
			});
		}
		return () => {
			disposed = true;
			if (retry) cancelAnimationFrame(retry);
			remove();
		};
	}, [
		handleScroll,
		scrollKey,
		scrollElement,
		listElement,
		height
	]);

	useLayoutEffect(() => {
		const callbacks = callbacksRef.current;
		callbacks.forEach((_, key) => {
			const index = Number(key.split(':')[0]);
			if (index < mount.start || index > mount.end) callbacks.delete(key);
		});
	}, [mount.start, mount.end]);

	useLayoutEffect(() => {
		const next = stateRef.current?.sync() ?? null;
		if (!next || !sameMount(next, mount)) return;
		const callback = stateRef.current?.onRangeChange;
		if (!callback) return;
		const reported: VirtualListRange = {
			start: count === 0 ? 0 : mount.visibleStart,
			end: count === 0 ? -1 : mount.visibleEnd,
			count,
		};
		const prev = reportedRef.current;
		if (
			prev
			&& prev.start === reported.start
			&& prev.end === reported.end
			&& prev.count === reported.count
		) return;
		reportedRef.current = reported;
		callback(reported);
	}, [
		count,
		mount,
		offsets,
		overscan,
	]);

	useEffect(() => () => {
		observerRef.current?.disconnect();
		observerRef.current = null;
		if (scrollFrameRef.current !== null) cancelAnimationFrame(scrollFrameRef.current);
		nodesRef.current.clear();
		callbacksRef.current.clear();
	}, []);

	const scrollToOffset = useCallback((offset: number) => {
		if (scrollFrameRef.current !== null) {
			cancelAnimationFrame(scrollFrameRef.current);
			scrollFrameRef.current = null;
		}
		const state = stateRef.current;
		if (!state) return;
		const target = readTarget(state);
		if (!target) return;
		const list = unwrap(state.listElement);
		const base = target !== list && list ? listOffset(list, target) : 0;
		writeScrollTop(target, Math.max(0, base + offset));
		state.sync();
	}, []);

	const scrollToIndex = useCallback((index: number, options?: {align?: VirtualListAlign}) => {
		if (scrollFrameRef.current !== null) {
			cancelAnimationFrame(scrollFrameRef.current);
			scrollFrameRef.current = null;
		}
		const align = options?.align ?? 'auto';
		const update = () => {
			const state = stateRef.current;
			if (!state || state.count === 0) return;
			const target = readTarget(state);
			if (!target) return;
			const clamped = Math.max(0, Math.min(state.count - 1, index));
			const itemOffset = state.offsets[clamped] ?? 0;
			const size = itemSize(measuredRef.current, state.estimateSize, clamped);
			const metrics = readMetrics(target);
			const list = unwrap(state.listElement);
			const external = target !== list;
			const base = external && list ? listOffset(list, target) : 0;
			const aligned = alignedScrollTop({
				absoluteTop: base + itemOffset,
				itemSize: size,
				viewHeight: metrics.clientHeight,
				current: metrics.scrollTop,
				align,
			});
			if (aligned == null) return;
			const maxScroll = Math.max(
				0,
				(external ? base + state.total : state.total) - metrics.clientHeight,
			);
			writeScrollTop(target, Math.max(0, Math.min(maxScroll, aligned)));
			state.sync();
		};
		update();
		scrollFrameRef.current = requestAnimationFrame(() => {
			scrollFrameRef.current = null;
			update();
		});
	}, []);

	const getScrollElement = useCallback(() => {
		const state = stateRef.current;
		return state ? readTarget(state) : null;
	}, []);

	const lastIndex = mount.end < count ? mount.end : count - 1;
	const hasWindow = count > 0 && mount.start >= 0 && mount.start <= lastIndex;
	const startOffset = hasWindow ? offsets.list[mount.start] ?? 0 : 0;
	const endOffset = hasWindow
		? Math.max(
			0,
			offsets.total - ((offsets.list[lastIndex] ?? 0) + itemSize(
				measuredRef.current,
				estimateSize,
				lastIndex,
			)),
		)
		: 0;

	return {
		range: {
			start: mount.start,
			end: mount.end,
		},
		totalSize: offsets.total,
		startOffset,
		endOffset,
		getItemRef,
		scrollToIndex,
		scrollToOffset,
		getScrollElement,
		onScroll: handleScroll,
	};
}
