import {
	useCallback,
	useLayoutEffect,
	useMemo,
	useRef,
	type FocusEvent,
	type FocusEventHandler,
	type MouseEvent,
	type MouseEventHandler,
	type PointerEvent,
	type Ref,
	type RefCallback,
	type RefObject,
} from 'react';
import {uRef} from '../../../core/utils/bundle';

interface PopoverFieldTriggerOptions<T extends HTMLElement> {
	interactive: boolean;
	openOnInteraction: boolean;
	externalRef?: Ref<T>;
	hostRef?: RefObject<HTMLElement | null>;
	panelRef?: RefObject<HTMLElement | null>;
	bindAnchorRef?: (anchorRef: RefCallback<HTMLElement>) => RefCallback<HTMLElement>;
	anchorRefFirst?: boolean;
	onOpen: (target: HTMLElement) => void;
	onClick?: MouseEventHandler<HTMLElement>;
	onFocus?: FocusEventHandler<HTMLElement>;
	pointerControlOnly?: boolean;
}

export function usePopoverFieldTrigger<T extends HTMLElement>({
	interactive,
	openOnInteraction,
	externalRef,
	hostRef,
	panelRef,
	bindAnchorRef,
	anchorRefFirst = false,
	onOpen,
	onClick,
	onFocus,
	pointerControlOnly = false,
}: PopoverFieldTriggerOptions<T>) {
	const pointerDownRef = useRef(false);
	const closingRef = useRef(false);
	const refCache = useMemo(() => {
		void externalRef;
		void bindAnchorRef;
		return new WeakMap<RefCallback<HTMLElement>, RefCallback<T>>();
	}, [externalRef, bindAnchorRef]);

	useLayoutEffect(() => {
		if (!interactive) return;
		const panel = panelRef?.current;
		if (!panel) return;
		const onBeforeToggle = (event: Event) => {
			if ((event as ToggleEvent).newState !== 'closed') return;
			closingRef.current = true;
			queueMicrotask(() => {
				closingRef.current = false;
			});
		};
		panel.addEventListener('beforetoggle', onBeforeToggle);
		return () => panel.removeEventListener('beforetoggle', onBeforeToggle);
	}, [interactive, panelRef]);

	const resolveRef = useCallback((anchorRef?: RefCallback<HTMLElement>) => {
		if (!anchorRef) return externalRef;
		const cached = refCache.get(anchorRef);
		if (cached) return cached;
		const boundAnchorRef = bindAnchorRef ? bindAnchorRef(anchorRef) : anchorRef;
		const composed = anchorRefFirst
			? uRef(boundAnchorRef, externalRef)
			: uRef(externalRef, boundAnchorRef);
		refCache.set(anchorRef, composed);
		return composed;
	}, [
		anchorRefFirst,
		bindAnchorRef,
		externalRef,
		refCache,
	]);
	const markPointerDown = useCallback((target: EventTarget | null) => {
		if (!interactive || !openOnInteraction) return;
		if (
			pointerControlOnly
			&& (!(target instanceof Element) || !target.closest('[data-field-control]'))
		) return;
		pointerDownRef.current = true;
	}, [interactive, openOnInteraction, pointerControlOnly]);
	const handlePointerDown = useCallback((event: PointerEvent<HTMLElement>) => {
		markPointerDown(event.target);
	}, [markPointerDown]);
	const handleMouseDown = useCallback((event: MouseEvent<HTMLElement>) => {
		markPointerDown(event.target);
	}, [markPointerDown]);
	const handleClick = useCallback((
		event: MouseEvent<HTMLElement>,
		slotOnClick?: MouseEventHandler<HTMLElement>,
	) => {
		pointerDownRef.current = false;
		onClick?.(event);
		slotOnClick?.(event);
		if (interactive && openOnInteraction && !event.defaultPrevented) {
			onOpen(event.currentTarget);
		}
	}, [
		interactive,
		onClick,
		onOpen,
		openOnInteraction,
	]);
	const openFromFocus = useCallback((target: EventTarget | null, beforeOpen?: () => void) => {
		const fromPointer = pointerDownRef.current;
		const fromClose = closingRef.current;
		pointerDownRef.current = false;
		closingRef.current = false;
		beforeOpen?.();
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
	}, [interactive, onOpen, openOnInteraction]);
	const handleFocus = useCallback((event: FocusEvent<HTMLElement>) => {
		openFromFocus(event.currentTarget, () => onFocus?.(event));
	}, [onFocus, openFromFocus]);
	const handleFocusCapture = useCallback((event: FocusEvent<HTMLElement>) => {
		openFromFocus(event.target);
	}, [openFromFocus]);
	const handleBlur = useCallback((event: FocusEvent<HTMLElement>) => {
		if (event.relatedTarget instanceof Node && hostRef?.current?.contains(event.relatedTarget)) return;
		pointerDownRef.current = false;
	}, [hostRef]);
	const resetPointer = useCallback(() => {
		pointerDownRef.current = false;
	}, []);
	const handlePointerEnd = useCallback(() => {
		queueMicrotask(resetPointer);
	}, [resetPointer]);
	const handleToggle = useCallback((next: boolean) => {
		if (!next) closingRef.current = false;
	}, []);

	return {
		resolveRef,
		onPointerDown: handlePointerDown,
		onMouseDown: handleMouseDown,
		onPointerUp: handlePointerEnd,
		onPointerCancel: resetPointer,
		onPointerLeave: handlePointerEnd,
		onClick: handleClick,
		onFocus: handleFocus,
		onFocusCapture: handleFocusCapture,
		onBlur: handleBlur,
		onKeyDown: resetPointer,
		onToggle: handleToggle,
	};
}
