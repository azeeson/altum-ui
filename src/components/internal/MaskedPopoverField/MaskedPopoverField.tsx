import {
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
import {useJoinedRef} from '../../../hooks/useJoinedRef';
import {useFallbackId} from '../../../core/utils/useFallbackId';
import {hidePopover, popoverDomId, showPopover} from '../../../core/utils/popover';
import {cn} from '../../../core/utils/cn';
import type {AnchorAlign, GridColSpan} from '../../../types';
import floating from '../../../styles/floating.module.css';
import gridSpan from '../../../styles/gridSpan.module.css';
import {usePopoverFieldTrigger} from '../PopoverFieldTrigger/usePopoverFieldTrigger';

export interface MaskedPopoverTriggerProps extends PopoverTriggerSlotProps {
	fieldId: string;
	inputRef?: Ref<HTMLInputElement>;
	rootRef?: Ref<HTMLElement>;
	anchorRef?: RefCallback<HTMLElement>;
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
	footer?: ReactNode;
	className?: string;
	/** Сколько колонок CSS Grid занимает поле. */
	colSpan?: GridColSpan;
	inputRef?: Ref<HTMLInputElement>;
	fieldRootRef?: Ref<HTMLElement>;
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
	footer,
	className,
	colSpan,
	inputRef,
	fieldRootRef,
	interactive,
	onTriggerClick,
	onTriggerFocus,
	rootProps,
	rootRef,
	trackOpen = false,
	trigger,
}: MaskedPopoverFieldProps) {
	const [panel, setPanel] = useState<HTMLElement | null>(null);
	const [hostRef, composedRootRef] = useJoinedRef(rootRef);
	const [panelRef, setPanelRefs] = useJoinedRef<HTMLElement>(setPanel);
	const popoverId = popoverDomId(useFallbackId());
	const fieldId = `${popoverId}-field`;
	const [open, setOpen] = useState(false);
	const close = () => hidePopover(panelRef.current);
	const openPanel = () => showPopover(panelRef.current);
	const {
		className: rootClassName,
		onPointerDownCapture: rootOnPointerDownCapture,
		...restRootProps
	} = rootProps ?? {};
	const {
		onPointerDown: onPointerDownCapture,
		onClick,
		onFocus,
	} = usePopoverFieldTrigger({
		interactive,
		openOnInteraction: true,
		panel,
		onOpen: openPanel,
		externalHandlers: {onPointerDown: rootOnPointerDownCapture},
		onClick: onTriggerClick,
		onFocus: onTriggerFocus,
		pointerControlOnly: true,
	});
	const handleOpenChange = (next: boolean) => {
		if (trackOpen) setOpen(next);
		markExpanded(hostRef.current, next);
	};

	const renderTrigger = (
		slot?: PopoverTriggerSlotProps,
		anchorRef?: RefCallback<HTMLElement>,
	) => trigger({
		...slot,
		fieldId,
		inputRef,
		rootRef: fieldRootRef,
		anchorRef,
		onClick: (event) => onClick(event, slot?.onClick),
		onFocus,
		onFocusCapture: onFocus,
	}, anchorRef);

	return (
		<div
			{...restRootProps}
			ref={composedRootRef}
			className={cn(gridSpan.span, className, rootClassName)}
			data-col-span={colSpan && colSpan !== 1 ? colSpan : undefined}
			onPointerDownCapture={onPointerDownCapture}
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
					panelRef={setPanelRefs}
					onOpenChange={handleOpenChange}
					trigger={(slot, anchorRef) => renderTrigger(slot, anchorRef)}
				>
					{children({
						open,
						close,
					})}
				</Popover>
			) : renderTrigger()}
			{footer}
		</div>
	);
}
