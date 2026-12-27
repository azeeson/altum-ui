import type {
	PullToRefreshProps,
} from './PullToRefresh.types';
export type {
	PullToRefreshProps,
} from './PullToRefresh.types';

import {useEffect, useRef, useState, type CSSProperties, type PointerEvent} from 'react';
import {Spinner} from '../Spinner/Spinner';
import styles from './PullToRefresh.module.css';
import scroll from '../../styles/scrollable.module.css';
import {cn} from '../../core/utils/cn';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {createDragSession} from '../../core/utils/dom';
import {pullDistance} from '../../core/utils/math';
import {useLocale} from '../../locales/localeContext';
import {pullToRefreshRu as ru_pullToRefresh} from '../../locales/domains/feedback';

const localeFallback = {
	pullToRefresh: ru_pullToRefresh,
};

/**
 * Pull-to-refresh для mobile-first списков (опционально).
 * Сдвиг пальца пишется в CSS-переменную и не перерисовывает список.
 *
 * @component
 * @example
 * <PullToRefresh onRefresh={async () => { await refetch(); }}>
 *   <VirtualList … />
 * </PullToRefresh>
 */
export const PullToRefresh = ({
	children,
	onRefresh,
	threshold = 64,
	disabled = false,
	className,
	pullLabel,
	releaseLabel,
	refreshingLabel,
	onPointerDown,
	onPointerMove,
	onPointerUp,
	onPointerCancel,
	rootRef,
	style,
	...rest
}: PullToRefreshProps) => {
	const {t} = useLocale(localeFallback);
	const [localRootRef, composedRootRef] = useJoinedRef(rootRef);
	const dragSession = useRef(createDragSession()).current;
	const currentPullRef = useRef(0);
	const refreshingRef = useRef(false);
	const [refreshing, setRefreshing] = useState(false);
	const latest = useRef({
		disabled,
		threshold,
		onRefresh,
	});
	latest.current = {
		disabled,
		threshold,
		onRefresh,
	};
	useEffect(() => () => dragSession.stop(), [dragSession]);

	const atTop = () => {
		const el = localRootRef.current;
		if (!el) return true;
		return el.scrollTop <= 0;
	};

	const setDOMPull = (value: number) => {
		currentPullRef.current = value;
		const el = localRootRef.current;
		if (!el) return;
		if (value >= latest.current.threshold) el.setAttribute('data-ptr-state', 'ready');
		else if (value > 8) el.setAttribute('data-ptr-state', 'pull');
		else el.removeAttribute('data-ptr-state');
		if (value <= 0) {
			// Пока тянем, transition выключен. Сначала возвращаем его, потом сбрасываем высоту.
			void el.offsetHeight;
		}
		el.style.setProperty('--local-pull-height', `${value}px`);
	};

	const finish = async () => {
		const {disabled: currentDisabled, threshold: currentThreshold, onRefresh: currentOnRefresh} = latest.current;
		const pull = currentPullRef.current;
		if (pull < currentThreshold || refreshingRef.current || currentDisabled) {
			setDOMPull(0);
			return;
		}
		refreshingRef.current = true;
		setRefreshing(true);
		setDOMPull(currentThreshold);
		try {
			await currentOnRefresh();
		} finally {
			refreshingRef.current = false;
			setRefreshing(false);
			setDOMPull(0);
		}
	};

	const cancelGesture = () => {
		setDOMPull(0);
	};

	const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
		onPointerDown?.(event);
		if (disabled || refreshingRef.current || !atTop()) return;
		if (event.pointerType === 'mouse' && event.button !== 0) return;
		setDOMPull(0);
		dragSession.begin({
			target: event.currentTarget,
			pointerId: event.pointerId,
			startX: event.clientX,
			startY: event.clientY,
			axis: 'y',
			threshold: 8,
			onMove: ({dy}) => {
				const current = latest.current;
				if (current.disabled || refreshingRef.current || !atTop() || dy <= 0) {
					setDOMPull(0);
					return;
				}
				setDOMPull(pullDistance(dy, current.threshold));
			},
			onEnd: finish,
			onCancel: cancelGesture,
		});
	};

	return (
		<div
			ref={composedRootRef}
			className={cn(scroll.area, styles.root, className)}
			{...rest}
			style={{
				'--altum-ptr-threshold': `${threshold}px`,
				...style,
			} as CSSProperties}
			onPointerDown={handlePointerDown}
			onPointerMove={onPointerMove}
			onPointerUp={onPointerUp}
			onPointerCancel={onPointerCancel}
			data-refreshing={refreshing ? '' : undefined}
		>
			<div
				className={styles.indicator}
				aria-hidden={refreshing ? undefined : true}
			>
				<Spinner size={20} />
				<span
					className={styles.label}
					data-label-pull={pullLabel ?? t('pullToRefresh.pull')}
					data-label-release={releaseLabel ?? t('pullToRefresh.release')}
					data-label-refreshing={refreshingLabel ?? t('pullToRefresh.refreshing')}
				/>
			</div>
			<div
				className={styles.content}
				aria-busy={refreshing || undefined}
			>
				{children}
			</div>
		</div>
	);
};
