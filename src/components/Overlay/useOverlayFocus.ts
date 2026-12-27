import {useCallback, useRef, useState, type RefObject} from 'react';
import type {OverlayVariant} from './Overlay.types';

interface ModalFocusOptions {
	variant: OverlayVariant;
	initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Фокус-последовательность modal-слоя.
 *
 * Порядок: `showModal` → фокус панели → remount содержимого (`contentKey`) → начальный фокус
 * (`initialFocusRef` → `autofocus` → панель). Remount остаётся контрактом: обычный React
 * `autoFocus` срабатывает уже внутри открытого `<dialog>`.
 */
export function useOverlayFocus({variant, initialFocusRef}: ModalFocusOptions) {
	const [contentKey, setContentKey] = useState(0);
	const pendingKeyRef = useRef<number | null>(null);

	const beginOpen = useCallback((panel: HTMLElement | null) => {
		const nextKey = contentKey + 1;
		pendingKeyRef.current = nextKey;
		panel?.focus({preventScroll: true});
		setContentKey(nextKey);
	}, [contentKey]);

	const needsFocusAfterRemount = useCallback(
		() => variant === 'modal' && pendingKeyRef.current === contentKey,
		[variant, contentKey],
	);

	const focusInitial = useCallback((node: HTMLDialogElement, panel: HTMLElement | null) => {
		pendingKeyRef.current = null;
		const initialFocus = initialFocusRef?.current;
		initialFocus?.focus({preventScroll: true});
		const activeElement = node.ownerDocument.activeElement;
		const hasInitialFocus = initialFocus != null && activeElement === initialFocus;
		const hasAutofocus = activeElement != null
			&& node.contains(activeElement)
			&& activeElement.matches('[autofocus]:not(:disabled):not([hidden])');
		const hasFocusedContent = variant === 'modal'
			&& activeElement instanceof HTMLElement
			&& panel != null
			&& activeElement !== panel
			&& panel.contains(activeElement);
		if (hasInitialFocus || hasAutofocus || hasFocusedContent) return;

		const fallbackAutofocus = variant === 'modal'
			? node.querySelector<HTMLElement>('[autofocus]:not(:disabled):not([hidden])')
			: null;
		fallbackAutofocus?.focus({preventScroll: true});
		if (fallbackAutofocus == null || node.ownerDocument.activeElement !== fallbackAutofocus) {
			panel?.focus({preventScroll: true});
		}
	}, [initialFocusRef, variant]);

	const reset = useCallback(() => {
		pendingKeyRef.current = null;
	}, []);

	return {
		contentKey,
		beginOpen,
		needsFocusAfterRemount,
		focusInitial,
		reset,
	};
}
