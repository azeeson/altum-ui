import {
	type ReactNode,
} from 'react';
import styles from './VirtualList.module.css';
import scroll from '../../styles/scrollable.module.css';
import {cn} from '../../core/utils/cn';
import {mapVirtualRange} from '../../core/utils/virtualRange';
import {setRef} from '../../core/utils/bundle';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {useLocale} from '../../locales/localeContext';
import {useVirtualizer} from '../../hooks/useVirtualizer';
import {EmptyState} from '../EmptyState/EmptyState';
import {Skeleton} from '../Skeleton/Skeleton';
import type {VirtualListProps} from './VirtualList.types';
import {virtualListRu as ru_virtualList} from '../../locales/domains/data';

const localeFallback = {
	virtualList: ru_virtualList,
};

export type {
	VirtualListAlign,
	VirtualListRenderItemInfo,
	VirtualListRange,
	VirtualListProps,
	VirtualListHandle,
	ScrollTarget,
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
	estimateSize = 48,
	overscan = 4,
	height,
	gap = 0,
	getItemKey,
	renderItem,
	itemWrapper = true,
	loading = false,
	loadingRows = 5,
	empty,
	className,
	style,
	onScroll,
	onRangeChange,
	'aria-label': ariaLabel,
	scrollElement,
	useWindowScroll = false,
	controlRef,
	rootRef,
	...rest
}: VirtualListProps<T>) => {
	const {t} = useLocale(localeFallback);
	const [localRootRef, composedRootRef] = useJoinedRef(rootRef);
	const ownScroll = !useWindowScroll && scrollElement == null && height != null;
	const virtualizer = useVirtualizer({
		count: items.length,
		estimateSize,
		overscan,
		gap,
		height,
		scrollElement,
		useWindowScroll,
		listElement: localRootRef,
		onRangeChange,
		onScroll: onScroll
			? (event) => {
				onScroll(event);
			}
			: undefined,
	});

	setRef(controlRef, {
		scrollToIndex: virtualizer.scrollToIndex,
		scrollToOffset: virtualizer.scrollToOffset,
		getScrollElement: virtualizer.getScrollElement,
	});

	const {range, totalSize, startOffset, getItemRef} = virtualizer;
	const stateNode = loading
		? (
			<div
				className={styles.state}
				aria-busy
				aria-label={t('virtualList.loading')}
			>
				<Skeleton
					variant='table'
					rows={Math.max(1, loadingRows)}
					columns={2}
				/>
			</div>
		)
		: items.length === 0
			? (
				<div className={styles.state} aria-live='polite'>
					{empty ?? <EmptyState size='sm' title={t('virtualList.empty')} />}
				</div>
			)
			: null;
	const cells: ReactNode[] = mapVirtualRange(range, items, (item, index) => {
		const key = getItemKey?.(item, index) ?? index;
		const body = renderItem({
			item,
			index,
		});
		return itemWrapper ? (
			<div
				key={key}
				ref={getItemRef(index)}
				role='listitem'
				aria-posinset={index + 1}
				aria-setsize={items.length}
				className={styles.item}
			>
				{body}
			</div>
		) : (
			<span
				key={key}
				className={styles.measure}
			>
				{body}
			</span>
		);
	});

	return (
		<div
			{...rest}
			ref={composedRootRef}
			className={cn(ownScroll && scroll.area, styles.root, className)}
			style={{
				...(ownScroll ? {height} : undefined),
				...style,
			}}
			role='list'
			aria-label={ariaLabel ?? t('virtualList.ariaLabel')}
			data-external={ownScroll ? undefined : ''}
			aria-busy={loading || undefined}
		>
			{stateNode ?? (
				<div
					className={styles.spacer}
					style={{height: totalSize}}
				>
					<div
						className={styles.content}
						style={{
							gap,
							transform: `translate3d(0, ${startOffset}px, 0)`,
						}}
					>
						{cells}
					</div>
				</div>
			)}
		</div>
	);
};
