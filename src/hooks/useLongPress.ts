import {
	useEffect,
	useRef,
	type MouseEvent as ReactMouseEvent,
	type MouseEventHandler as ReactMouseEventHandler,
	type PointerEvent as ReactPointerEvent,
	type PointerEventHandler as ReactPointerEventHandler,
} from 'react';
import {createLongPress, type LongPressOptions} from '../core/utils/longPress';

export interface UseLongPressOptions {
	/** Задержка до срабатывания, мс. @default 500 */
	delay?: number;
	/** Не запускать long-press. */
	disabled?: boolean;
	/**
	 * Смещение (px), после которого жест отменяется.
	 * Слушается на `window`, чтобы срабатывать даже при nested touch/swipe.
	 * @default 10
	 */
	moveThreshold?: number;
	/** CSS-селектор целей, для которых long-press не запускается. */
	ignoreSelector?: string;
	onPointerDown?: ReactPointerEventHandler;
	onPointerUp?: ReactPointerEventHandler;
	onPointerCancel?: ReactPointerEventHandler;
	onContextMenu?: ReactMouseEventHandler;
	onClick?: ReactMouseEventHandler;
}

export interface UseLongPressHandlers {
	onPointerDown: (event: ReactPointerEvent) => void;
	onPointerUp: (event: ReactPointerEvent) => void;
	onPointerCancel: (event: ReactPointerEvent) => void;
	onContextMenu: (event: ReactMouseEvent) => void;
	onClick: (event: ReactMouseEvent) => void;
	/** Сбросить таймер (например, при начале горизонтального свайпа). */
	cancel: () => void;
}

/**
 * Long-press (удержание): вызывает `onLongPress` после `delay` мс.
 * Движение отслеживается Pointer Events на `window`, чтобы nested
 * `touchmove` / `preventDefault` у свайпа не оставляли таймер живым.
 * После срабатывания подавляет следующий `click` (capture + `onClick`).
 */
export function useLongPress(
	onLongPress: () => void,
	options: UseLongPressOptions = {},
): UseLongPressHandlers {
	const latest = useRef<LongPressOptions<ReactPointerEvent, ReactMouseEvent>>({onLongPress});
	latest.current = {
		...options,
		onLongPress
	};
	const controllerRef = useRef<ReturnType<typeof createLongPress<ReactPointerEvent, ReactMouseEvent>> | null>(null);
	if (!controllerRef.current) {
		controllerRef.current = createLongPress<ReactPointerEvent, ReactMouseEvent>(() => latest.current);
	}
	const controller = controllerRef.current;
	useEffect(() => () => controller.dispose(), [controller]);

	return {
		onPointerDown: controller.onPointerDown,
		onPointerUp: controller.onPointerUp,
		onPointerCancel: controller.onPointerCancel,
		onContextMenu: controller.onContextMenu,
		onClick: controller.onClick,
		cancel: controller.cancel,
	};
}
