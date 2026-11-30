import type {TooltipProps, TooltipTriggerProps} from './Tooltip.types';
export type {
	TooltipSide,
	TooltipTriggerProps,
	TooltipProps,
} from './Tooltip.types';

import {
	useCallback,
	useId,
	useLayoutEffect,
	useMemo,
	useRef,
	type CSSProperties,
	type FocusEvent,
} from 'react';
import {useAnchor} from '../../hooks/useAnchor';
import {cn} from '../../core/utils/cn';
import {uRef} from '../../core/utils/bundle';
import {readTransitionMs} from '../../core/utils/duration';
import {
	anchorNameFor,
	hidePopover,
	popoverDomId,
	positionArea,
	readPlacedSide,
	showPopover,
} from '../../core/utils/popover';
import {renderChildren} from '../../core/utils/renderChildren';
import styles from './Tooltip.module.css';

/**
 * Текстовая подсказка при наведении или фокусе.
 * Пузырь — `popover="manual"` в top layer, его не режет `overflow` предка.
 * Popover лениво открывается на hover/focus; `open` / `defaultOpen` открывают его в layout effect.
 * Видимость и задержки решает CSS. Позиция — CSS Anchor Positioning, стрелка — фактическая сторона после flip.
 *
 * Хост оборачивает триггер и пузырь (CSS-hover, в т.ч. над disabled).
 * Триггер: элемент-child (slot) или render-prop — без второй обёртки.
 *
 * @component
 * @example
 * <Tooltip content="Сохранить" openDelay={300}>
 *   <Button variant="ghost">Сохранить</Button>
 * </Tooltip>
 * @example
 * <Tooltip content="Подсказка">
 *   {(props, ref) => <button type="button" {...props} ref={ref}>?</button>}
 * </Tooltip>
 * @example
 * <Tooltip content="Недоступно">
 *   <Button disabled>Действие</Button>
 * </Tooltip>
 */
export const Tooltip = ({
	content,
	side = 'top',
	children,
	className,
	disabled,
	open,
	defaultOpen,
	openDelay = 200,
	closeDelay = 100,
	rootRef,
}: TooltipProps) => {
	const tipId = popoverDomId(useId());
	const anchorName = anchorNameFor(tipId);
	const hostRef = useRef<HTMLElement | null>(null);
	const anchorRef = useRef<HTMLElement | null>(null);
	const bubbleRef = useRef<HTMLSpanElement>(null);
	const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const hidden = disabled || content == null || content === '';
	const forcedOpen = Boolean(open || defaultOpen);
	const forcedOpenRef = useRef(forcedOpen);
	forcedOpenRef.current = forcedOpen;
	const setHostRefs = useMemo(() => uRef<HTMLElement>(hostRef, rootRef), [rootRef]);

	const assignAnchor = useAnchor(anchorName, anchorRef);

	const cancelClose = useCallback(() => {
		if (closeTimerRef.current == null) return;
		clearTimeout(closeTimerRef.current);
		closeTimerRef.current = null;
	}, []);
	const syncPlacement = useCallback(() => {
		const host = hostRef.current;
		const bubble = bubbleRef.current;
		if (!host || !bubble) return;
		const box = (anchorRef.current ?? host).getBoundingClientRect();
		const next = readPlacedSide(bubble, side, box);
		bubble.dataset.arrow = next;
	}, [side]);
	const showTooltip = useCallback(() => {
		cancelClose();
		const bubble = bubbleRef.current;
		if (!bubble) return;
		showPopover(bubble);
		syncPlacement();
	}, [cancelClose, syncPlacement]);
	const hideIfInactive = useCallback((bubble: HTMLElement) => {
		const host = hostRef.current;
		if (forcedOpenRef.current || host?.matches(':hover, :has(:focus-visible)')) return;
		if (bubbleRef.current === bubble) hidePopover(bubble);
	}, []);
	const scheduleClose = useCallback(() => {
		cancelClose();
		if (forcedOpenRef.current) return;
		const bubble = bubbleRef.current;
		if (!bubble || !bubble.matches(':popover-open')) return;
		const style = getComputedStyle(bubble);
		const duration = readTransitionMs(style.transitionDuration);
		if (duration <= 0) {
			hideIfInactive(bubble);
			return;
		}
		const delay = readTransitionMs(style.transitionDelay);
		closeTimerRef.current = setTimeout(() => {
			closeTimerRef.current = null;
			hideIfInactive(bubble);
		}, duration + delay + 40);
	}, [cancelClose, hideIfInactive]);

	const onMouseEnter = useCallback(() => {
		showTooltip();
	}, [showTooltip]);
	const onFocus = useCallback(() => {
		showTooltip();
	}, [showTooltip]);
	const onMouseLeave = useCallback(() => {
		scheduleClose();
	}, [scheduleClose]);
	const onBlur = useCallback((event: FocusEvent<HTMLSpanElement>) => {
		const next = event.relatedTarget;
		if (next instanceof Node && event.currentTarget.contains(next)) return;
		scheduleClose();
	}, [scheduleClose]);

	useLayoutEffect(() => {
		if (hidden) {
			cancelClose();
			hidePopover(bubbleRef.current);
			return;
		}
		if (forcedOpen) {
			showTooltip();
			return;
		}
		const host = hostRef.current;
		if (!host?.matches(':hover, :has(:focus-visible)')) {
			cancelClose();
			hidePopover(bubbleRef.current);
		}
	}, [
		cancelClose,
		forcedOpen,
		hidden,
		showTooltip,
		side
	]);

	useLayoutEffect(() => {
		const bubble = bubbleRef.current;
		return () => {
			cancelClose();
			hidePopover(bubble);
		};
	}, [cancelClose]);

	if (hidden) {
		return renderChildren({
			children,
			props: {} as TooltipTriggerProps,
			contentRef: rootRef,
		});
	}

	const hostStyle = {
		'--altum-tooltip-anchor': anchorName,
		'--altum-tooltip-area': positionArea(side, 'center'),
		'--altum-tooltip-open-delay': `${openDelay}ms`,
		'--altum-tooltip-close-delay': `${closeDelay}ms`,
	} as CSSProperties;

	return (
		<span
			ref={setHostRefs}
			className={styles.host}
			style={hostStyle}
			data-open={forcedOpen ? '' : undefined}
			onMouseEnter={onMouseEnter}
			onMouseLeave={onMouseLeave}
			onFocus={onFocus}
			onBlur={onBlur}
		>
			{renderChildren({
				children,
				props: {'aria-describedby': tipId},
				contentRef: assignAnchor,
			})}
			<span
				ref={bubbleRef}
				id={tipId}
				popover='manual'
				role='tooltip'
				className={cn(styles.bubble, className)}
				data-side={side}
				data-arrow={side}
			>
				{content}
			</span>
		</span>
	);
};
