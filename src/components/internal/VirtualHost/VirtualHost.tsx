import {useRef, type MutableRefObject, type ReactNode} from 'react';
import type {
	UseVirtualizerHook,
	UseVirtualizerOptions,
	VirtualizerInstance,
	VirtualizerRange,
} from '../../../hooks/useVirtualizer';

export interface VirtualHostProps {
	/** Хук из `altum/hooks`. Вызывается здесь, а не в родителе, чтобы не быть условным. */
	useVirtualizer: UseVirtualizerHook;
	count: UseVirtualizerOptions['count'];
	estimateSize?: UseVirtualizerOptions['estimateSize'];
	gap?: UseVirtualizerOptions['gap'];
	scrollElement?: UseVirtualizerOptions['scrollElement'];
	onRangeChange?: UseVirtualizerOptions['onRangeChange'];
	/** Куда записать `scrollToIndex`, пока окно смонтировано. */
	scrollToIndexRef?: MutableRefObject<((index: number) => void) | null>;
	renderRange: (
		range: VirtualizerRange,
		getItemRef: VirtualizerInstance['getItemRef'],
	) => ReactNode;
}

/**
 * Внутренний адаптер: монтируется только когда родитель получил `useVirtualizer`.
 * Сам хук не импортирует — вызывает проп и рисует сдвиг окна.
 */
export function VirtualHost({
	useVirtualizer,
	count,
	estimateSize,
	gap = 0,
	scrollElement,
	onRangeChange,
	scrollToIndexRef,
	renderRange,
}: VirtualHostProps) {
	const listRef = useRef<HTMLDivElement>(null);
	const virtualizer = useVirtualizer({
		count,
		estimateSize,
		gap,
		scrollElement,
		listElement: listRef,
		onRangeChange,
	});
	if (scrollToIndexRef) scrollToIndexRef.current = virtualizer.scrollToIndex;
	const {range, totalSize, startOffset, getItemRef} = virtualizer;

	return (
		<div
			ref={listRef}
			style={{
				height: totalSize,
				position: 'relative',
				width: '100%',
				overflow: 'clip',
				flexShrink: 0,
			}}
		>
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					width: '100%',
					display: 'flex',
					flexDirection: 'column',
					gap,
					transform: `translate3d(0, ${startOffset}px, 0)`,
				}}
			>
				{renderRange(range, getItemRef)}
			</div>
		</div>
	);
}
