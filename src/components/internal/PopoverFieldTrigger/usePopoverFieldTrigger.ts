import {
	useLayoutEffect,
	useRef,
	type FocusEvent,
	type FocusEventHandler,
	type KeyboardEventHandler,
	type MouseEvent,
	type MouseEventHandler,
	type PointerEvent,
	type PointerEventHandler,
} from 'react';
import {uEvMerge} from '../../../core/utils/bundle';

interface PopoverFieldTriggerHandlers {
	onPointerDown?: PointerEventHandler<HTMLElement>;
	onClick?: MouseEventHandler<HTMLElement>;
	onFocus?: FocusEventHandler<HTMLElement>;
	onKeyDown?: KeyboardEventHandler<HTMLElement>;
}

interface PopoverFieldTriggerOptions {
	interactive: boolean;
	openOnInteraction: boolean;
	panel?: HTMLElement | null;
	onOpen: (target: HTMLElement) => void;
	externalHandlers?: PopoverFieldTriggerHandlers;
	onClick?: MouseEventHandler<HTMLElement>;
	onFocus?: FocusEventHandler<HTMLElement>;
	onKeyDown?: KeyboardEventHandler<HTMLElement>;
	pointerControlOnly?: boolean;
}

export function usePopoverFieldTrigger({
	interactive,
	openOnInteraction,
	panel,
	onOpen,
	externalHandlers,
	onClick,
	onFocus,
	onKeyDown,
	pointerControlOnly = false,
}: PopoverFieldTriggerOptions) {
	const pointerDownRef = useRef(false);
	const closingRef = useRef(false);
	const {
		onPointerDown: externalOnPointerDown,
		onClick: externalOnClick,
		onFocus: externalOnFocus,
		onKeyDown: externalOnKeyDown,
	} = externalHandlers ?? {};

	useLayoutEffect(() => {
		if (!interactive || !panel) return;
		const onBeforeToggle = (event: Event) => {
			if ((event as ToggleEvent).newState !== 'closed') return;
			closingRef.current = true;
			queueMicrotask(() => {
				closingRef.current = false;
			});
		};
		panel.addEventListener('beforetoggle', onBeforeToggle);
		return () => panel.removeEventListener('beforetoggle', onBeforeToggle);
	}, [interactive, panel]);

	const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
		externalOnPointerDown?.(event);
		if (event.defaultPrevented || !interactive || !openOnInteraction) return;
		if (
			pointerControlOnly
			&& (!(event.target instanceof Element) || !event.target.closest('[data-field-control]'))
		) return;
		pointerDownRef.current = true;
	};
	const handleClick = (
		event: MouseEvent<HTMLElement>,
		slotOnClick?: MouseEventHandler<HTMLElement>,
	) => {
		pointerDownRef.current = false;
		externalOnClick?.(event);
		if (event.defaultPrevented) return;
		onClick?.(event);
		slotOnClick?.(event);
		if (interactive && openOnInteraction && !event.defaultPrevented) {
			onOpen(event.currentTarget);
		}
	};
	const handleFocus = (event: FocusEvent<HTMLElement>) => {
		const fromPointer = pointerDownRef.current;
		const fromClose = closingRef.current;
		pointerDownRef.current = false;
		closingRef.current = false;
		externalOnFocus?.(event);
		if (event.defaultPrevented) return;
		onFocus?.(event);
		const currentTarget = event.currentTarget;
		const target = currentTarget.matches(':focus-visible') ? currentTarget : event.target;
		if (
			!fromPointer
			&& !fromClose
			&& interactive
			&& openOnInteraction
			&& target instanceof HTMLElement
			&& target.matches(':focus-visible')
		) {
			onOpen(target);
		}
	};
	const handleKeyDown = uEvMerge(externalOnKeyDown, onKeyDown);

	return {
		onPointerDown: handlePointerDown,
		onClick: handleClick,
		onFocus: handleFocus,
		onKeyDown: handleKeyDown,
	};
}
