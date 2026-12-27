import type {RefCallback} from 'react';
import {pointerDelta} from './math';

/**
 * Безопасный `setPointerCapture` с защитой от ошибок на старых браузерах.
 */
export function setPointerCapture(target: Element, pointerId: number): void {
	try {
		target.setPointerCapture(pointerId);
	} catch {
		/* iOS Safari / старые движки могут бросить InvalidStateError */
	}
}

/**
 * Безопасный `releasePointerCapture`.
 */
export function releasePointerCapture(target: Element, pointerId: number): void {
	try {
		if (target.hasPointerCapture?.(pointerId)) {
			target.releasePointerCapture(pointerId);
		}
	} catch {
		/* no-op */
	}
}

/**
 * Есть ли захват указателя на узле.
 */
export function hasPointerCapture(target: Element, pointerId: number): boolean {
	try {
		return Boolean(target.hasPointerCapture?.(pointerId));
	} catch {
		return false;
	}
}

/**
 * Якорь панели — рамка `TextField` (`data-field-chrome`), не input внутри слота.
 */
export function bindFieldChromeRef(
	ref: RefCallback<HTMLElement>,
): RefCallback<HTMLElement> {
	return (node) => {
		if (!node) {
			ref(null);
			return;
		}
		const chrome = node.closest('[data-field-chrome]');
		ref(chrome instanceof HTMLElement ? chrome : node);
	};
}

/**
 * Пишет `translate3d` в inline-style (жест без React-рендера).
 */
export function setTranslate3d(el: HTMLElement, x: number, y = 0): void {
	el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
}

export type PointerDragMoveContext = {
	dx: number;
	dy: number;
	startX: number;
	startY: number;
	event: PointerEvent;
};

export type BeginPointerDragOptions = {
	target: Element;
	pointerId: number;
	startX: number;
	startY: number;
	axis?: 'x' | 'y' | 'both';
	threshold?: number;
	onStart?: () => void;
	onMove?: (ctx: PointerDragMoveContext) => void;
	onEnd?: (event: PointerEvent) => void;
	onCancel?: (event: PointerEvent | globalThis.KeyboardEvent) => void;
};

/**
 * Сессия Pointer Capture с axis/threshold lock и отменой по pointercancel/Escape.
 * Возвращает dispose (снять слушатели и capture).
 */
export function beginPointerDrag({
	target,
	pointerId,
	startX,
	startY,
	axis = 'both',
	threshold = 0,
	onStart,
	onMove,
	onEnd,
	onCancel,
}: BeginPointerDragOptions): () => void {
	onStart?.();
	setPointerCapture(target, pointerId);
	const doc = target.ownerDocument;
	let active = threshold <= 0;
	let disposed = false;

	const onPointerMove = (event: PointerEvent) => {
		if (event.pointerId !== pointerId) return;
		const dx = pointerDelta(event.clientX, startX);
		const dy = pointerDelta(event.clientY, startY);
		if (!active) {
			const x = Math.abs(dx);
			const y = Math.abs(dy);
			if (Math.max(x, y) < threshold) return;
			if ((axis === 'x' && y > x) || (axis === 'y' && x > y)) {
				cancel(event);
				return;
			}
			active = true;
		}
		onMove?.({
			dx,
			dy,
			startX,
			startY,
			event
		});
	};

	const dispose = () => {
		if (disposed) return;
		disposed = true;
		target.removeEventListener('pointermove', onPointerMove as EventListener);
		target.removeEventListener('pointerup', end as EventListener);
		target.removeEventListener('pointercancel', cancel as EventListener);
		target.removeEventListener('lostpointercapture', cancel as EventListener);
		doc.removeEventListener('keydown', onKeyDown);
		releasePointerCapture(target, pointerId);
	};

	const end = (event: PointerEvent) => {
		if (event.pointerId !== pointerId) return;
		dispose();
		onEnd?.(event);
	};

	const cancel = (event: PointerEvent) => {
		if (event.pointerId !== pointerId) return;
		dispose();
		onCancel?.(event);
	};

	const onKeyDown = (event: globalThis.KeyboardEvent) => {
		if (event.key !== 'Escape') return;
		dispose();
		onCancel?.(event);
	};

	target.addEventListener('pointermove', onPointerMove as EventListener);
	target.addEventListener('pointerup', end as EventListener);
	target.addEventListener('pointercancel', cancel as EventListener);
	target.addEventListener('lostpointercapture', cancel as EventListener);
	doc.addEventListener('keydown', onKeyDown);

	return dispose;
}

export function createDragSession() {
	let dispose: (() => void) | null = null;
	const stop = () => {
		const current = dispose;
		dispose = null;
		current?.();
	};
	return {
		begin(options: BeginPointerDragOptions) {
			stop();
			const {onStart, onEnd, onCancel, ...dragOptions} = options;
			let currentDispose: () => void;
			const clear = () => {
				if (dispose === currentDispose) dispose = null;
			};
			dispose = currentDispose = beginPointerDrag({
				...dragOptions,
				onEnd: (event) => {
					clear();
					onEnd?.(event);
				},
				onCancel: (event) => {
					clear();
					onCancel?.(event);
				},
			});
			onStart?.();
		},
		stop,
	};
}
