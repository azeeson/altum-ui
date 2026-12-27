import {
	useCallback,
	useEffect,
	useRef,
	useSyncExternalStore,
	type MouseEvent,
} from 'react';
import type {SwipeAction, SwipeToActionProps} from './SwipeToAction.types';
import {calculateCappedX, findSwipeTriggerIndex} from './SwipeToAction.utils';
import {SwipeActionButtons} from './SwipeActionButtons';
import {getTranslateXFromTransform} from '../../core/utils/transform';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {createDragSession, setTranslate3d} from '../../core/utils/dom';
import {cn} from '../../core/utils/cn';
import {usePrefersReducedMotion} from '../../hooks/usePrefersReducedMotion';
import styles from './SwipeToAction.module.css';

const DEFAULT_ACTION_WIDTH = 76;
const DEFAULT_TRIGGER_THRESHOLD = 200;
/** Порог (px), после которого жест считается свайпом и long-press отменяется. */
const SWIPE_LOCK_THRESHOLD = 10;

type SwipeLatest = {
	leftActions: SwipeAction[];
	rightActions: SwipeAction[];
	leftOpenWidth: number;
	rightOpenWidth: number;
	swipeToTriggerThreshold: number;
	leftTrigger: SwipeAction | undefined;
	rightTrigger: SwipeAction | undefined;
};

/**
 * Touch-обёртка: свайп раскрывает действия (как уведомления iOS).
 * Без собственного chrome строки — визуал только у кнопок действий.
 * На устройствах без touch / при reduced-motion рендерит только `children`.
 * Сдвиг пальца пишется в DOM и не перерисовывает строку.
 *
 * @component
 * @example
 * <SwipeToAction
 *   rightActions={[
 *     { id: 'archive', label: 'Архив', icon: <IconArchive />, onClick: … },
 *     { id: 'delete', label: 'Удалить', icon: <IconTrash />, onClick: …, swipeToTrigger: true, bg: 'var(--altum-color-status-error)' },
 *   ]}
 * >
 *   <Item interactive>…</Item>
 * </SwipeToAction>
 */
export const SwipeToAction = ({
	children,
	leftActions = [],
	rightActions = [],
	closeOnOutsideClick = true,
	swipeToTriggerThreshold = DEFAULT_TRIGGER_THRESHOLD,
	actionWidth = DEFAULT_ACTION_WIDTH,
	className = '',
	style,
	rootRef,
	...rest
}: SwipeToActionProps) => {
	const isTouchDevice = useSyncExternalStore(
		() => () => {},
		() => 'ontouchstart' in window || navigator.maxTouchPoints > 0,
		() => false,
	);
	const prefersReducedMotion = usePrefersReducedMotion();

	const [containerRef, composedRootRef] = useJoinedRef(rootRef);
	const contentRef = useRef<HTMLDivElement>(null);
	const leftContainerRef = useRef<HTMLDivElement>(null);
	const rightContainerRef = useRef<HTMLDivElement>(null);
	const currentXRef = useRef(0);
	const isSwipingRef = useRef(false);
	const dragSession = useRef(createDragSession()).current;

	const leftOpenWidth = leftActions.length * actionWidth;
	const rightOpenWidth = rightActions.length * actionWidth;
	const leftTriggerIndex = findSwipeTriggerIndex(leftActions);
	const rightTriggerIndex = findSwipeTriggerIndex(rightActions);
	const latestValue: SwipeLatest = {
		leftActions,
		rightActions,
		leftOpenWidth,
		rightOpenWidth,
		swipeToTriggerThreshold,
		leftTrigger: leftActions[leftTriggerIndex],
		rightTrigger: rightActions[rightTriggerIndex],
	};
	const latest = useRef<SwipeLatest>(latestValue);
	latest.current = latestValue;

	const swipeEnabled = isTouchDevice
		&& !prefersReducedMotion
		&& (leftActions.length > 0 || rightActions.length > 0);

	const syncContainersDOM = useCallback((
		cappedX: number,
		activeSide: 'left' | 'right' | null,
		transitionStr?: string,
	) => {
		for (const [ref, direction] of [[leftContainerRef, 1], [rightContainerRef, -1]] as const) {
			const element = ref.current;
			if (!element) continue;
			const visible = cappedX * direction > 0;
			if (transitionStr !== undefined) element.style.transition = transitionStr;
			element.style.width = visible ? `${Math.abs(cappedX)}px` : '0px';
			element.style.visibility = visible ? 'visible' : 'hidden';
		}

		const container = containerRef.current;
		if (container) {
			if (activeSide) container.setAttribute('data-full-swipe-active', activeSide);
			else container.removeAttribute('data-full-swipe-active');
		}
	}, [containerRef]);

	const handleAnimateTo = useCallback((targetX: number) => {
		const contentEl = contentRef.current;
		if (!contentEl) return;

		const animConfig = 'transform 0.32s cubic-bezier(0.32, 0.72, 0, 1)';
		const sizeConfig = 'width 0.32s cubic-bezier(0.32, 0.72, 0, 1), visibility 0.32s';

		contentEl.style.transition = animConfig;
		setTranslate3d(contentEl, targetX);

		syncContainersDOM(targetX, null, sizeConfig);

		currentXRef.current = targetX;
	}, [syncContainersDOM]);

	useEffect(() => {
		if (!closeOnOutsideClick || !swipeEnabled) return;
		const onPointerDown = (event: PointerEvent) => {
			const root = containerRef.current;
			if (!root || root.contains(event.target as Node)) return;
			if (currentXRef.current === 0) return;
			handleAnimateTo(0);
		};
		document.addEventListener('pointerdown', onPointerDown);
		return () => document.removeEventListener('pointerdown', onPointerDown);
	}, [
		closeOnOutsideClick,
		containerRef,
		swipeEnabled,
		handleAnimateTo
	]);

	useEffect(() => {
		if (!swipeEnabled) {
			currentXRef.current = 0;
			return;
		}
		const contentEl = contentRef.current;
		if (!contentEl) return;

		const currentX = currentXRef.current;
		handleAnimateTo(currentX > 0 ? leftOpenWidth : currentX < 0 ? -rightOpenWidth : 0);

		const endSwipe = () => {
			if (!isSwipingRef.current) return;
			isSwipingRef.current = false;
			const current = latest.current;
			const finalX = getTranslateXFromTransform(contentEl.style.transform);

			const trigger = finalX > current.swipeToTriggerThreshold
				? current.leftTrigger
				: finalX < -current.swipeToTriggerThreshold ? current.rightTrigger : undefined;
			if (trigger) {
				handleAnimateTo(0);
				trigger.onClick();
				return;
			}

			let targetX = 0;
			if (finalX > 0 && current.leftActions.length > 0) {
				targetX = finalX > current.leftOpenWidth * 0.4 ? current.leftOpenWidth : 0;
			} else if (finalX < 0 && current.rightActions.length > 0) {
				targetX = finalX < -current.rightOpenWidth * 0.4 ? -current.rightOpenWidth : 0;
			}

			handleAnimateTo(targetX);
		};

		const cancelSwipe = () => {
			if (!isSwipingRef.current) return;
			isSwipingRef.current = false;
			handleAnimateTo(currentXRef.current);
		};

		const onPointerDown = (event: PointerEvent) => {
			if (event.pointerType === 'mouse' && event.button !== 0) return;
			if (isSwipingRef.current) return;

			isSwipingRef.current = true;
			contentEl.style.transition = 'none';

			syncContainersDOM(currentXRef.current, null, 'none');
			dragSession.begin({
				target: contentEl,
				pointerId: event.pointerId,
				startX: event.clientX,
				startY: event.clientY,
				axis: 'x',
				threshold: SWIPE_LOCK_THRESHOLD,
				onMove: ({dx, event: moveEvent}) => {
					if (!isSwipingRef.current) return;
					const current = latest.current;
					const diffX = dx + currentXRef.current;
					const host = containerRef.current?.closest<HTMLElement>('[data-action-sheet-trigger]');
					if (host?.hasAttribute('data-overflow-open')) {
						host.querySelector<HTMLElement>('[data-overflow-trigger]')?.click();
					}
					if (moveEvent.cancelable) moveEvent.preventDefault();

					const [cappedX, activeSide] = calculateCappedX({
						diffX,
						leftOpenWidth: current.leftOpenWidth,
						rightOpenWidth: current.rightOpenWidth,
						swipeToTriggerThreshold: current.swipeToTriggerThreshold,
						hasLeftTrigger: Boolean(current.leftTrigger),
						hasRightTrigger: Boolean(current.rightTrigger),
						hasLeftActions: current.leftActions.length > 0,
						hasRightActions: current.rightActions.length > 0,
					});

					setTranslate3d(contentEl, cappedX);
					syncContainersDOM(cappedX, activeSide);
				},
				onEnd: endSwipe,
				onCancel: cancelSwipe,
			});
		};

		contentEl.addEventListener('pointerdown', onPointerDown);

		return () => {
			contentEl.removeEventListener('pointerdown', onPointerDown);
			dragSession.stop();
			cancelSwipe();
		};
	}, [
		swipeEnabled,
		containerRef,
		leftOpenWidth,
		rightOpenWidth,
		handleAnimateTo,
		syncContainersDOM,
		dragSession,
	]);

	const onRootClick = (event: MouseEvent<HTMLDivElement>) => {
		const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-action-id]');
		if (!button || !event.currentTarget.contains(button)) return;
		const id = button.getAttribute('data-action-id');
		if (!id) return;
		const action = latest.current.leftActions.find((item) => item.id === id)
			?? latest.current.rightActions.find((item) => item.id === id);
		if (action) {
			handleAnimateTo(0);
			action.onClick();
		}
	};

	if (!swipeEnabled) {
		return (
			<div
				ref={composedRootRef}
				className={cn(styles.passthrough, className)}
				style={style}
				{...rest}
			>
				{children}
			</div>
		);
	}

	return (
		<div
			ref={composedRootRef}
			className={cn(styles.root, className)}
			style={{
				...style,
				['--altum-swipe-action-width' as string]: `${actionWidth}px`,
			}}
			onClick={onRootClick}
			{...rest}
		>
			<SwipeActionButtons
				actions={leftActions}
				side='left'
				triggerIndex={leftTriggerIndex}
				containerRef={leftContainerRef}
			/>
			<SwipeActionButtons
				actions={rightActions}
				side='right'
				triggerIndex={rightTriggerIndex}
				containerRef={rightContainerRef}
			/>
			<div ref={contentRef} className={styles.content}>
				{children}
			</div>
		</div>
	);
};
