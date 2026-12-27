import {hidePopover, isPopoverOpen, showPopover} from '../../core/utils/popover';

type TooltipOptions = {
	hidden: boolean;
	forcedOpen: boolean;
};

type TooltipControllerConfig = {
	host: HTMLElement | null;
	getBubble: () => HTMLSpanElement | null;
};

export function createTooltipController({
	host,
	getBubble,
}: TooltipControllerConfig, initialOptions: TooltipOptions) {
	let options = initialOptions;
	let closingBubble: HTMLSpanElement | null = null;

	const onCloseTransition = (event: TransitionEvent) => {
		const bubble = closingBubble;
		if (!bubble || event.target !== bubble || event.propertyName !== 'opacity') return;
		closingBubble = null;
		bubble.removeEventListener('transitionend', onCloseTransition);
		bubble.removeEventListener('transitioncancel', onCloseTransition);
		if (options.forcedOpen || host?.matches(':hover, :has(:focus-visible)')) return;
		if (getBubble() === bubble) hidePopover(bubble);
	};
	const cancelClose = () => {
		const bubble = closingBubble;
		if (!bubble) return;
		closingBubble = null;
		bubble.removeEventListener('transitionend', onCloseTransition);
		bubble.removeEventListener('transitioncancel', onCloseTransition);
	};
	const showTooltip = () => {
		if (options.hidden) return;
		cancelClose();
		showPopover(getBubble());
	};
	const scheduleClose = () => {
		cancelClose();
		if (options.forcedOpen) return;
		const bubble = getBubble();
		if (!bubble || !isPopoverOpen(bubble)) return;
		/*
		 * Пузырь уже прозрачен (вложенный Tooltip, открытый Dropdown у триггера):
		 * opacity-переход не стартует, transitionend не придёт — закрываем сразу.
		 */
		if (typeof bubble.checkVisibility === 'function'
			&& !bubble.checkVisibility({opacityProperty: true})) {
			hidePopover(bubble);
			return;
		}
		/* CSS сам проигрывает opacity 1 → 0 с задержкой; закрываем popover по концу перехода. */
		closingBubble = bubble;
		bubble.addEventListener('transitionend', onCloseTransition);
		bubble.addEventListener('transitioncancel', onCloseTransition);
	};
	const onFocusOut = (event: FocusEvent) => {
		const next = event.relatedTarget;
		if (next instanceof Node && host?.contains(next)) return;
		scheduleClose();
	};
	const sync = () => {
		const {hidden, forcedOpen} = options;
		if (!hidden && (forcedOpen || host?.matches(':hover, :has(:focus-visible)'))) {
			showTooltip();
			return;
		}
		cancelClose();
		hidePopover(getBubble());
	};

	const events = [
		['mouseenter', showTooltip],
		['mouseleave', scheduleClose],
		['focusin', showTooltip],
		['focusout', onFocusOut],
	] as const;
	for (const [type, listener] of events) host?.addEventListener(type, listener);
	sync();

	return {
		update(next: TooltipOptions) {
			const previous = options;
			options = next;
			if (previous.hidden !== next.hidden || previous.forcedOpen !== next.forcedOpen) sync();
		},
		dispose() {
			cancelClose();
			for (const [type, listener] of events) host?.removeEventListener(type, listener);
			hidePopover(getBubble());
		},
	};
}
