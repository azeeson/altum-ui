import type {PopoverProps, PopoverTriggerSlotProps} from './Popover.types';
export type {
	PopoverContentVariant,
	PopoverTargetAction,
	PopoverTriggerSlotProps,
	PopoverProps,
} from './Popover.types';

import {
	useCallback,
	useLayoutEffect,
	useRef,
	type CSSProperties,
} from 'react';
import {Box} from '../Box/Box';
import {Overlay} from '../Overlay/Overlay';
import {cn} from '../../core/utils/cn';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {useAnchor} from '../../hooks/useAnchor';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {
	anchorNameFor,
	isPopoverOpen,
	popoverDomId,
	positionArea,
	showPopover,
} from '../../core/utils/popover';
import floating from '../../styles/floating.module.css';
import styles from './Popover.module.css';

/**
 * Немодальная панель у триггера: текст, форма, фильтры, календарь.
 * Хост — `Overlay variant="floating"` (`popover="auto"`). Сторона и flip — CSS Anchor Positioning.
 * Появление и закрытие — общий transition `Overlay`.
 * Клик внутри не закрывает. `Tab` ходит по полям и дальше по странице: фокус не запирается.
 *
 * @component
 * @example
 * <Popover
 *   trigger={(props, ref) => <Button {...props} rootRef={ref}>Фильтры</Button>}
 * >
 *   Форма фильтров
 * </Popover>
 */
export function Popover({
	children,
	trigger,
	triggerProps,
	id,
	disabled = false,
	variant = 'panel',
	className,
	role,
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledBy,
	side = 'bottom',
	align = 'center',
	widthMode,
	popoverTargetAction = 'toggle',
	open,
	defaultOpen = false,
	onOpenChange,
	panelRef,
	rootRef,
}: PopoverProps) {
	const generatedId = useFallbackId();
	const popoverId = id ?? popoverDomId(generatedId);
	const anchorName = anchorNameFor(popoverId);
	const [localPanelRef, setPanelRef] = useJoinedRef(panelRef);
	const [, setRootRef] = useJoinedRef(rootRef);
	const anchorRef = useRef<HTMLElement | null>(null);
	const area = positionArea(side, align);

	const assignAnchor = useAnchor(anchorName, anchorRef);
	const setAnchorRef = useCallback((node: HTMLElement | null) => {
		const previous = anchorRef.current;
		if (previous && previous !== node) previous.removeAttribute('data-popover-open');
		assignAnchor(node);
		node?.toggleAttribute('data-popover-open', isPopoverOpen(localPanelRef.current));
	}, [assignAnchor, localPanelRef]);

	const controlled = open !== undefined;
	const setPanelRefs = useCallback((node: HTMLElement | null) => {
		setPanelRef(node);
		if (!node || controlled || !defaultOpen || disabled || isPopoverOpen(node)) return;
		showPopover(node);
	}, [
		controlled,
		defaultOpen,
		disabled,
		setPanelRef,
	]);
	const setLayerRef = useCallback((node: HTMLElement | null) => {
		setPanelRefs(node);
		setRootRef(node);
	}, [setPanelRefs, setRootRef]);
	const handleOpenChange = (next: boolean) => {
		anchorRef.current?.toggleAttribute('data-popover-open', next);
		onOpenChange?.(next);
	};

	useLayoutEffect(() => {
		if (open !== undefined) anchorRef.current?.toggleAttribute('data-popover-open', open);
	}, [open]);

	const triggerSlotProps: PopoverTriggerSlotProps = disabled
		? {}
		: {
			popovertarget: popoverId,
			popovertargetaction: popoverTargetAction,
		};
	const panelStyle = {
		'--altum-popover-anchor': anchorName,
		'--altum-popover-area': area,
	} as CSSProperties;

	return (
		<>
			{trigger(
				{
					...triggerProps,
					...triggerSlotProps,
				},
				setAnchorRef,
			)}
			<Overlay
				variant='floating'
				id={popoverId}
				open={open}
				rootRef={setLayerRef}
				role={role ?? 'dialog'}
				aria-label={ariaLabel}
				aria-labelledby={ariaLabelledBy}
				className={cn(
					floating.panel,
					styles.anchor,
					styles.content,
					className,
				)}
				style={panelStyle}
				data-side={side}
				data-width-mode={widthMode}
				onOpenChange={handleOpenChange}
			>
				{variant === 'panel' ? (
					<Box
						variant='floating'
						className={styles.contentPanel}
					>
						{children}
					</Box>
				) : (
					children
				)}
			</Overlay>
		</>
	);
}
