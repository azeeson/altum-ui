import {
	useCallback,
	useMemo,
	useRef,
	useState,
	type ComponentPropsWithoutRef,
	type FocusEvent,
	type FocusEventHandler,
	type MouseEvent,
	type MouseEventHandler,
	type ReactNode,
	type Ref,
	type RefCallback,
} from 'react';
import {Popover, type PopoverTriggerSlotProps} from '../../Popover/Popover';
import {bindFieldChromeRef} from '../../../core/utils/dom';
import {uEvMerge, uRef} from '../../../core/utils/bundle';
import {useFallbackId} from '../../../hooks/useFallbackId';
import {hidePopover, popoverDomId, showPopover} from '../../../core/utils/popover';
import {cn} from '../../../core/utils/cn';
import type {AnchorAlign} from '../../../types';
import floating from '../../../styles/floating.module.css';
import {usePopoverFieldTrigger} from '../PopoverFieldTrigger/usePopoverFieldTrigger';

export interface MaskedPopoverTriggerProps extends PopoverTriggerSlotProps {
	fieldId: string;
	inputRef?: Ref<HTMLInputElement>;
	onClick: (event: MouseEvent<HTMLElement>) => void;
	onFocus: (event: FocusEvent<HTMLElement>) => void;
	onFocusCapture: (event: FocusEvent<HTMLElement>) => void;
}

export interface MaskedPopoverPanelProps {
	open: boolean;
	close: () => void;
}

interface MaskedPopoverFieldProps {
	align: AnchorAlign;
	children: (props: MaskedPopoverPanelProps) => ReactNode;
	className?: string;
	inputRef?: Ref<HTMLInputElement>;
	interactive: boolean;
	onTriggerClick?: MouseEventHandler<HTMLElement>;
	onTriggerFocus?: FocusEventHandler<HTMLElement>;
	rootProps?: ComponentPropsWithoutRef<'div'>;
	rootRef?: Ref<HTMLDivElement>;
	trackOpen?: boolean;
	trigger: (
		props: MaskedPopoverTriggerProps,
		anchorRef?: RefCallback<HTMLElement>,
	) => ReactNode;
}

function markExpanded(host: HTMLElement | null, open: boolean) {
	host?.querySelectorAll<HTMLElement>('[data-field-control]').forEach((node) => {
		node.setAttribute('aria-expanded', open ? 'true' : 'false');
	});
}

export function MaskedPopoverField({
	align,
	children,
	className,
	inputRef,
	interactive,
	onTriggerClick,
	onTriggerFocus,
	rootProps,
	rootRef,
	trackOpen = false,
	trigger,
}: MaskedPopoverFieldProps) {
	const hostRef = useRef<HTMLDivElement>(null);
	const panelRef = useRef<HTMLElement | null>(null);
	const popoverId = popoverDomId(useFallbackId());
	const fieldId = `${popoverId}-field`;
	const [open, setOpen] = useState(false);
	const composedRootRef = useMemo(() => uRef(rootRef, hostRef), [rootRef]);
	const close = useCallback(() => hidePopover(panelRef.current), []);
	const openPanel = useCallback(() => showPopover(panelRef.current), []);
	const {
		resolveRef,
		onPointerDown,
		onMouseDown,
		onPointerUp,
		onPointerCancel,
		onPointerLeave,
		onClick,
		onFocus,
		onFocusCapture,
		onBlur,
		onKeyDown,
		onToggle,
	} = usePopoverFieldTrigger({
		interactive,
		openOnInteraction: true,
		externalRef: inputRef,
		hostRef,
		panelRef,
		bindAnchorRef: bindFieldChromeRef,
		onOpen: openPanel,
		onClick: onTriggerClick,
		onFocus: onTriggerFocus,
		pointerControlOnly: true,
	});
	const handleToggle = useCallback((next: boolean) => {
		onToggle(next);
		if (trackOpen) setOpen(next);
		markExpanded(hostRef.current, next);
	}, [onToggle, trackOpen]);

	const {
		className: rootClassName,
		onPointerDownCapture: rootOnPointerDownCapture,
		onMouseDownCapture: rootOnMouseDownCapture,
		onPointerUpCapture: rootOnPointerUpCapture,
		onPointerCancelCapture: rootOnPointerCancelCapture,
		onPointerLeave: rootOnPointerLeave,
		onBlurCapture: rootOnBlurCapture,
		onKeyDownCapture: rootOnKeyDownCapture,
		...restRootProps
	} = rootProps ?? {};
	const onPointerDownCapture = useMemo(
		() => uEvMerge(rootOnPointerDownCapture, onPointerDown),
		[onPointerDown, rootOnPointerDownCapture],
	);
	const onMouseDownCapture = useMemo(
		() => uEvMerge(rootOnMouseDownCapture, onMouseDown),
		[onMouseDown, rootOnMouseDownCapture],
	);
	const onPointerUpCapture = useMemo(
		() => uEvMerge(rootOnPointerUpCapture, onPointerUp),
		[onPointerUp, rootOnPointerUpCapture],
	);
	const onPointerCancelCapture = useMemo(
		() => uEvMerge(rootOnPointerCancelCapture, onPointerCancel),
		[onPointerCancel, rootOnPointerCancelCapture],
	);
	const handlePointerLeave = useMemo(
		() => uEvMerge(rootOnPointerLeave, onPointerLeave),
		[onPointerLeave, rootOnPointerLeave],
	);
	const onBlurCapture = useMemo(
		() => uEvMerge(rootOnBlurCapture, onBlur),
		[onBlur, rootOnBlurCapture],
	);
	const onKeyDownCapture = useMemo(
		() => uEvMerge(rootOnKeyDownCapture, onKeyDown),
		[onKeyDown, rootOnKeyDownCapture],
	);

	const renderTrigger = (
		slot?: PopoverTriggerSlotProps,
		anchorRef?: RefCallback<HTMLElement>,
	) => trigger({
		...slot,
		fieldId,
		inputRef: resolveRef(anchorRef),
		onClick: (event) => onClick(event, slot?.onClick),
		onFocus,
		onFocusCapture,
	}, anchorRef);

	return (
		<div
			{...restRootProps}
			ref={composedRootRef}
			className={cn(className, rootClassName)}
			onPointerDownCapture={onPointerDownCapture}
			onMouseDownCapture={onMouseDownCapture}
			onPointerUpCapture={onPointerUpCapture}
			onPointerCancelCapture={onPointerCancelCapture}
			onPointerLeave={handlePointerLeave}
			onBlurCapture={onBlurCapture}
			onKeyDownCapture={onKeyDownCapture}
		>
			{interactive ? (
				<Popover
					id={popoverId}
					popoverTargetAction='show'
					role='dialog'
					side='bottom'
					align={align}
					widthMode='content'
					className={floating.mobileSheet}
					panelRef={panelRef}
					onToggle={handleToggle}
					trigger={(slot, anchorRef) => renderTrigger(slot, anchorRef)}
				>
					{children({
						open,
						close,
					})}
				</Popover>
			) : renderTrigger()}
		</div>
	);
}
