export type LongPressPointerEvent = {
	defaultPrevented: boolean;
	button: number;
	clientX: number;
	clientY: number;
	target: EventTarget | null;
	currentTarget: EventTarget | null;
};

export type LongPressMouseEvent = {
	defaultPrevented: boolean;
	isTrusted: boolean;
	preventDefault: () => void;
	stopPropagation: () => void;
};

export type LongPressOptions<
	P extends LongPressPointerEvent = PointerEvent,
	M extends LongPressMouseEvent = MouseEvent,
> = {
	delay?: number;
	disabled?: boolean;
	moveThreshold?: number;
	ignoreSelector?: string;
	onLongPress: () => void;
	onPointerDown?: (event: P) => void;
	onPointerUp?: (event: P) => void;
	onPointerCancel?: (event: P) => void;
	onContextMenu?: (event: M) => void;
	onClick?: (event: M) => void;
};

const CLICK_SUPPRESS_MS = 400;

export function createLongPress<
	P extends LongPressPointerEvent = PointerEvent,
	M extends LongPressMouseEvent = MouseEvent,
>(getOptions: () => LongPressOptions<P, M>) {
	let timer: ReturnType<typeof setTimeout> | null = null;
	let suppressTimer: number | null = null;
	let fired = false;
	let suppressClick = false;
	let originX = 0;
	let originY = 0;
	let moveThreshold = 10;

	const onWinPointerMove = (event: PointerEvent) => {
		if (timer !== null && Math.hypot(event.clientX - originX, event.clientY - originY) > moveThreshold) clear();
	};
	const onWinEnd = () => clear();
	const clear = () => {
		if (timer != null) clearTimeout(timer);
		timer = null;
		window.removeEventListener('pointermove', onWinPointerMove);
		window.removeEventListener('pointerup', onWinEnd);
		window.removeEventListener('pointercancel', onWinEnd);
	};
	const suppress = (event: MouseEvent) => {
		if (!event.isTrusted) return;
		event.preventDefault();
		event.stopPropagation();
		event.stopImmediatePropagation();
		fired = false;
		suppressClick = false;
		clearClickSuppress();
	};
	const clearClickSuppress = () => {
		window.removeEventListener('click', suppress, true);
		if (suppressTimer !== null) window.clearTimeout(suppressTimer);
		suppressTimer = null;
	};
	const armClickSuppress = () => {
		clearClickSuppress();
		suppressClick = true;
		window.addEventListener('click', suppress, true);
		suppressTimer = window.setTimeout(() => {
			fired = false;
			suppressClick = false;
			clearClickSuppress();
		}, CLICK_SUPPRESS_MS);
	};

	const onPointerDown = (event: P) => {
		const options = getOptions();
		options.onPointerDown?.(event);
		if (event.defaultPrevented || options.disabled || event.button > 0) return;
		const target = event.target;
		const currentTarget = event.currentTarget;
		if (!(target instanceof Node) || !(currentTarget instanceof Node) || !currentTarget.contains(target)) return;
		if (options.ignoreSelector && target instanceof Element && target.closest(options.ignoreSelector)) return;

		fired = false;
		originX = event.clientX;
		originY = event.clientY;
		moveThreshold = options.moveThreshold ?? 10;
		clear();
		timer = setTimeout(() => {
			fired = true;
			timer = null;
			clear();
			armClickSuppress();
			getOptions().onLongPress();
		}, options.delay ?? 500);

		window.addEventListener('pointermove', onWinPointerMove);
		window.addEventListener('pointerup', onWinEnd);
		window.addEventListener('pointercancel', onWinEnd);
	};
	const onPointerUp = (event: P) => {
		getOptions().onPointerUp?.(event);
		clear();
	};
	const onPointerCancel = (event: P) => {
		getOptions().onPointerCancel?.(event);
		clear();
	};
	const onContextMenu = (event: M) => {
		const options = getOptions();
		options.onContextMenu?.(event);
		if (!event.defaultPrevented && (fired || options.disabled)) event.preventDefault();
	};
	const onClick = (event: M) => {
		if (event.isTrusted && (suppressClick || fired)) {
			event.preventDefault();
			event.stopPropagation();
			suppressClick = false;
			fired = false;
			clearClickSuppress();
		}
		if (!event.defaultPrevented) getOptions().onClick?.(event);
	};

	return {
		onPointerDown,
		onPointerUp,
		onPointerCancel,
		onContextMenu,
		onClick,
		cancel: clear,
		dispose: () => {
			clear();
			clearClickSuppress();
		},
	};
}

export function attachLongPress(node: HTMLElement, getOptions: () => LongPressOptions) {
	const controller = createLongPress(getOptions);
	const doc = node.ownerDocument;
	const onPointerDown = (event: PointerEvent) => {
		const target = event.target;
		if (target instanceof Node && node.contains(target)) controller.onPointerDown(event);
	};
	const events = [
		['pointerup', controller.onPointerUp],
		['pointercancel', controller.onPointerCancel],
		['contextmenu', controller.onContextMenu],
		['click', controller.onClick],
	] as const;
	doc.addEventListener('pointerdown', onPointerDown);
	for (const [type, listener] of events) node.addEventListener(type, listener);
	return () => {
		doc.removeEventListener('pointerdown', onPointerDown);
		for (const [type, listener] of events) node.removeEventListener(type, listener);
		controller.dispose();
	};
}
