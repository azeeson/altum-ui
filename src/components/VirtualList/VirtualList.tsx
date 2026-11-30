import {
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
	useTransition,
	type ReactNode,
	type UIEvent,
} from 'react';
import styles from './VirtualList.module.css';
import scroll from '../../styles/scrollable.module.css';
import {cn} from '../../core/utils/cn';
import {uRef} from '../../core/utils/bundle';
import {useLocale} from '../../locales/localeContext';
import type {
	MountRange,
	VirtualListHandle,
	VirtualListProps,
} from './VirtualList.types';
import {
	DEFAULT_ESTIMATE,
	DEFAULT_OVERSCAN,
	EMPTY_RANGE,
	VirtualizerEngine,
	buildOffsets,
	resolveEstimate,
} from './VirtualList.utils';
import {ruSlice as ru_virtualList} from '../../locales/slices/virtualList.ru';

const localeFallback = {
	virtualList: ru_virtualList,
};

export type {
	VirtualListAlign,
	VirtualListRenderItemInfo,
	VirtualListRange,
	VirtualScrollMetrics,
	VirtualScrollMetricsStore,
	VirtualListOnRangeChangeOptions,
	VirtualListProps,
	VirtualListHandle,
} from './VirtualList.types';

/**
 * Виртуализированный список. Высота строк — `estimateSize`, затем уточнение
 * через ResizeObserver. Сдвиг окна — один `translate3d`. React обновляет
 * индексы только при смене смонтированного окна.
 *
 * @component
 * @example
 * <VirtualList
 *   items={rows}
 *   height={400}
 *   renderItem={({ item }) => <Row data={item} />}
 * />
 */
export const VirtualList = <T,>({
	items,
	estimateSize = DEFAULT_ESTIMATE,
	overscan = DEFAULT_OVERSCAN,
	height,
	gap = 0,
	getItemKey,
	renderItem,
	itemWrapper = true,
	className,
	style,
	onScroll,
	onRangeChange,
	onRangeChangeOptions,
	'aria-label': ariaLabel,
	scrollElement,
	useWindowScroll = false,
	scrollMetrics,
	scrollMetricsStore,
	controlRef,
	rootRef,
	...rest
}: VirtualListProps<T>) => {
	const {t} = useLocale(localeFallback);
	const localRootRef = useRef<HTMLDivElement>(null);
	const composedRootRef = useMemo(() => uRef(localRootRef, rootRef), [rootRef]);
	const count = items.length;
	const isExternal = useWindowScroll || scrollElement != null;
	const usesExternalMetrics = scrollMetrics != null || scrollMetricsStore != null;
	const [measureVersion, setMeasureVersion] = useState(0);
	const [range, setRange] = useState<MountRange>(EMPTY_RANGE);
	const [, startTransition] = useTransition();
	const engineRef = useRef<VirtualizerEngine | null>(null);

	const offsets = useMemo(
		() => buildOffsets(
			count,
			(index) => engineRef.current?.getItemSize(index, estimateSize)
				?? resolveEstimate(estimateSize, index),
			gap,
		),
		// measureVersion форсирует пересчёт после ResizeObserver.
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[
			count,
			estimateSize,
			gap,
			measureVersion,
		],
	);

	if (!engineRef.current) {
		engineRef.current = new VirtualizerEngine({
			offsets,
			estimateSize,
			overscan,
			external: isExternal,
			windowScroll: useWindowScroll,
			scrollElement,
			metricsMode: usesExternalMetrics,
			scrollMetrics,
			scrollMetricsStore,
			onScroll,
			onRangeChange,
			onRangeChangeOptions,
			getRoot: () => localRootRef.current,
			setRange: (next, transition) => {
				if (transition) startTransition(() => setRange(next));
				else setRange(next);
			},
			onMeasure: () => setMeasureVersion((value) => value + 1),
		});
	}
	const engine = engineRef.current;

	useLayoutEffect(() => {
		engine.update({
			offsets,
			estimateSize,
			overscan,
			external: isExternal,
			windowScroll: useWindowScroll,
			scrollElement,
			metricsMode: usesExternalMetrics,
			scrollMetrics,
			scrollMetricsStore,
			onScroll,
			onRangeChange,
			onRangeChangeOptions,
		});
	});

	useLayoutEffect(() => {
		engine.pruneItemRefs(range);
	}, [engine, range]);

	useEffect(() => () => engine.disposeItems(), [engine]);

	useLayoutEffect(() => {
		engine.refresh(false);
	}, [
		engine,
		offsets,
		overscan,
		scrollMetrics?.clientHeight,
		scrollMetrics?.scrollTop,
		scrollMetricsStore,
		isExternal,
		useWindowScroll,
		scrollElement,
	]);

	useLayoutEffect(() => {
		engine.correctScroll();
	}, [
		engine,
		measureVersion,
		offsets.total,
		isExternal,
	]);

	useEffect(() => engine.listen(), [
		engine,
		isExternal,
		usesExternalMetrics,
		useWindowScroll,
		scrollElement,
		scrollMetricsStore,
	]);

	const control = useMemo<VirtualListHandle>(() => ({
		scrollToOffset: (offset) => engine.scrollToOffset(offset),
		scrollToIndex: (index, options) => engine.scrollToIndex(index, options),
		getScrollElement: () => engine.getScrollElement(),
	}), [engine]);
	if (controlRef) controlRef.current = control;

	const handleSelfScroll = (event: UIEvent<HTMLDivElement>) => {
		engine.handleSelfScroll(event.currentTarget, event);
	};

	const cells: ReactNode[] = [];
	if (range.end >= range.start) {
		for (let index = range.start; index <= range.end; index += 1) {
			const item = items[index];
			if (item === undefined) continue;
			const key = getItemKey?.(item, index) ?? index;
			const body = renderItem({
				item,
				index,
			});
			if (itemWrapper) {
				cells.push(
					<div
						key={key}
						ref={engine.getItemRef(index)}
						role='listitem'
						aria-posinset={index + 1}
						aria-setsize={count}
						className={styles.item}
					>
						{body}
					</div>,
				);
			} else {
				cells.push(
					<span
						key={key}
						style={{display: 'contents'}}
					>
						{body}
					</span>,
				);
			}
		}
	}

	// Transform только из React range: eager translate3d до commit startTransition
	// рассинхронизирует визуальное окно и смонтированные строки.
	const contentOffset = offsets.list[range.start] ?? 0;

	return (
		<div
			{...rest}
			ref={composedRootRef}
			className={cn(!isExternal && scroll.area, styles.root, className)}
			style={{
				...(isExternal ? undefined : {height}),
				...style,
			}}
			onScroll={isExternal || usesExternalMetrics ? undefined : handleSelfScroll}
			role='list'
			aria-label={ariaLabel ?? t('virtualList.ariaLabel')}
			data-external={isExternal ? '' : undefined}
		>
			<div
				className={styles.spacer}
				style={{height: offsets.total}}
			>
				<div
					className={styles.content}
					style={{
						gap,
						transform: `translate3d(0, ${contentOffset}px, 0)`,
					}}
				>
					{cells}
				</div>
			</div>
		</div>
	);
};
