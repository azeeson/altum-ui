import type {TooltipProps} from './Tooltip.types';
export type {
	TooltipSide,
	TooltipTriggerProps,
	TooltipProps,
} from './Tooltip.types';

import {useId, useLayoutEffect, useRef, type CSSProperties} from 'react';
import {useAnchor} from '../../hooks/useAnchor';
import {cn} from '../../core/utils/cn';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {anchorNameFor, popoverDomId, positionArea} from '../../core/utils/popover';
import floating from '../../styles/floating.module.css';
import styles from './Tooltip.module.css';
import {createTooltipController} from './Tooltip.utils';

/**
 * Текстовая подсказка при наведении или фокусе.
 * Пузырь — `popover="manual"` в top layer, его не режет `overflow` предка.
 * Popover лениво открывается на hover/focus; `open` открывает его в layout effect.
 * CSS задаёт визуальные задержки; native popover закрывается по `transitionend` /
 * `transitioncancel` завершившегося opacity-перехода. Стрелки нет.
 * Позиция — CSS Anchor Positioning.
 *
 * Хост стабильно оборачивает триггер и пузырь, включая disabled и пустой content.
 * Триггер — render-prop `(props, ref) => …` без второй обёртки.
 *
 * @component
 * @example
 * <Tooltip content="Сохранить" openDelay={300}>
 *   {(props, ref) => <Button {...props} rootRef={ref} variant="ghost">Сохранить</Button>}
 * </Tooltip>
 * @example
 * <Tooltip content="Подсказка">
 *   {(props, ref) => <button type="button" {...props} ref={ref}>?</button>}
 * </Tooltip>
 */
export const Tooltip = ({
	content,
	side = 'top',
	children,
	className,
	disabled,
	open,
	openDelay = 300,
	closeDelay = 100,
	rootRef,
}: TooltipProps) => {
	const tipId = popoverDomId(useId());
	const anchorName = anchorNameFor(tipId);
	const [hostRef, setHostRefs] = useJoinedRef<HTMLElement>(rootRef);
	const anchorRef = useRef<HTMLElement | null>(null);
	const bubbleRef = useRef<HTMLSpanElement>(null);
	const controllerRef = useRef<ReturnType<typeof createTooltipController> | null>(null);
	const hidden = disabled || content == null || content === '';
	const forcedOpen = open ?? false;

	const assignAnchor = useAnchor(anchorName, anchorRef);
	const getOptions = () => ({
		hidden,
		forcedOpen,
	});

	useLayoutEffect(() => {
		const options = getOptions();
		if (controllerRef.current === null) {
			controllerRef.current = createTooltipController({
				host: hostRef.current,
				getBubble: () => bubbleRef.current,
			}, options);
		}
		controllerRef.current.update(options);
	});

	useLayoutEffect(() => {
		const controller = controllerRef.current;
		return () => {
			controller?.dispose();
			if (controllerRef.current === controller) controllerRef.current = null;
		};
	}, []);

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
		>
			{children(hidden ? {} : {'aria-describedby': tipId}, assignAnchor)}
			<span
				ref={bubbleRef}
				id={tipId}
				popover='manual'
				role='tooltip'
				className={cn(floating.panel, styles.bubble, className)}
				data-side={side}
			>
				{content}
			</span>
		</span>
	);
};
