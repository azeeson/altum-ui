import {createContext, useEffect, useLayoutEffect, useRef, useState, type RefObject, type MouseEvent, type SyntheticEvent, useContext,} from 'react';
import {createPortal} from 'react-dom';
import {cn} from '../../core/utils/cn';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {useOverlayFocus} from './useOverlayFocus';
import {hidePopover, showPopover} from '../../core/utils/popover';
import type {OverlayProps} from './Overlay.types';
import styles from './Overlay.module.css';
import overlayTransition from '../../styles/overlayTransition.module.css';

export type {
	OverlayVariant,
	OverlaySheetSide,
	OverlayBaseProps,
	OverlayModalProps,
	OverlayFloatingProps,
	OverlaySheetProps,
	OverlayProps,
} from './Overlay.types';

const PortalNode = createContext<RefObject<HTMLElement | null> | null>(null)

/**
 * Куда вынести слой.
 * Открытый `<dialog>` — сюда же: popover с `document.body` оказывается под модалкой.
 * Иначе ближайший `[data-theme]` (не `<html>`), иначе `document.body`.
 */
function overlayPortalParent(from: HTMLElement | null): HTMLElement | null {
	if (typeof document === 'undefined') return null;
	const themed = from?.closest('[data-theme]:not(html)');
	return from?.closest('dialog')
		?? (themed instanceof HTMLElement ? themed : null)
		?? document.body;
}

/**
 * Слепой донор Top Layer: нативный `<dialog>` (`showModal`) или `popover="auto"`.
 * Узел слоя — портал в открытый `<dialog>`, иначе в ближайший `[data-theme]` или в `document.body`:
 * стили обёртки не наследуются содержимым, токены темы остаются. Внутри диалога панель
 * не уходит под модалку.
 * Фокус, Escape и scroll lock у modal/sheet — браузер (`showModal`); отдельный FocusTrap не нужен.
 * Приоритет начального фокуса: `initialFocusRef`, затем `autofocus` (у modal также стандартный React `autoFocus`),
 * затем панель с `tabIndex={-1}`. Недоступная ref-цель не блокирует autofocus; если и он недоступен, фокус получает панель.
 * У modal при каждом открытии содержимое перемонтируется после `showModal`, поэтому обычный React `autoFocus`
 * выполняется на открытом dialog. Локальное состояние содержимого при этом сбрасывается; при закрытии содержимое
 * остаётся смонтированным для exit transition.
 * Без иконок закрытия, шапок и Box — поверхность и chrome у потребителей (`Modal`, `Sheet`, `Popover`, …).
 * Floating: `open` опционален — без него показ через `popovertarget` / `showPopover`.
 * Визуальный `::backdrop` — `hostClassName` + `overlayScrim` у потребителей.
 * Появление и уход — CSS `@starting-style`, без таймера присутствия.
 * Для exit transition держите компонент смонтированным и закрывайте через `open={false}`.
 * Условный `{open && <Overlay>}` удаляет Top Layer сразу и не поддерживается для анимированного закрытия.
 *
 * @component
 * @example
 * <Overlay open={open} onOpenChange={setOpen} aria-label="Диалог">
 *   <p>Содержимое</p>
 * </Overlay>
 */
export function Overlay(props: OverlayProps) {
	const {
		open,
		onOpenChange,
		variant = 'modal',
		children,
		className,
		hostClassName,
		style,
		role = 'dialog',
		rootRef,
		initialFocusRef,
		'aria-label': ariaLabel,
		'aria-labelledby': ariaLabelledBy,
		'aria-describedby': ariaDescribedBy,
		side: sideProp,
		...rest
	} = props;
	const [nodeRef, composedRootRef] = useJoinedRef(rootRef);
	const anchorRef = useRef<HTMLSpanElement>(null);
	const contextNode = useContext(PortalNode)
	const [portalParent, setPortalParent] = useState<HTMLElement | null>(
		() => contextNode?.current ?? null,
	);
	const onOpenChangeRef = useRef(onOpenChange);
	onOpenChangeRef.current = onOpenChange;
	const {
		contentKey: modalContentKey,
		beginOpen,
		needsFocusAfterRemount,
		focusInitial,
		reset: resetFocus,
	} = useOverlayFocus({
		variant,
		initialFocusRef,
	});
	const side = props.variant === 'sheet' ? (sideProp ?? 'bottom') : undefined;
	const floatingId = props.variant === 'floating' ? props.id : undefined;
	const floatingDataSide = props.variant === 'floating' ? props['data-side'] : undefined;
	const floatingDataWidthMode = props.variant === 'floating' ? props['data-width-mode'] : undefined;

	useLayoutEffect(() => {
		if (portalParent !== null && contextNode === null) return;
		const resolvedParent = contextNode?.current ?? overlayPortalParent(anchorRef.current);
		if (resolvedParent !== portalParent) setPortalParent(resolvedParent);
	}, [portalParent, contextNode]);

	useLayoutEffect(() => {
		const node = nodeRef.current;
		if (!node) return;

		if (node instanceof HTMLDialogElement) {
			// showModal(): native focus move into dialog, focus restore on close, Escape, top layer.
			if (open) {
				const panel = node.querySelector<HTMLElement>(`:scope > [data-kind='${variant}']`);
				let opened = false;
				if (!node.open) {
					node.showModal();
					opened = true;
				}
				if (opened && variant === 'modal') {
					beginOpen(panel);
					return;
				}
				if (!opened && !needsFocusAfterRemount()) return;
				focusInitial(node, panel);
			} else if (node.open) {
				resetFocus();
				node.close();
			}
			return;
		}

		// Без controlled `open` показ ведёт popovertarget / showPopover снаружи.
		if (open === undefined) return;

		if (open) showPopover(node);
		else hidePopover(node);
	}, [
		open,
		variant,
		portalParent,
		initialFocusRef,
		modalContentKey,
		nodeRef,
		beginOpen,
		needsFocusAfterRemount,
		focusInitial,
		resetFocus,
	]);

	const hasOpenChange = onOpenChange != null;

	useEffect(() => {
		if (variant !== 'floating' || !hasOpenChange) return;
		const node = nodeRef.current;
		if (!node) return;
		const onToggle = (event: Event) => {
			const next = (event as ToggleEvent).newState === 'open';
			onOpenChangeRef.current?.(next);
		};
		node.addEventListener('toggle', onToggle);
		return () => node.removeEventListener('toggle', onToggle);
	}, [
		variant,
		hasOpenChange,
		nodeRef,
		portalParent
	]);

	const handleCancel = (event: SyntheticEvent) => {
		event.preventDefault();
		onOpenChange?.(false);
	};

	const handleLightDismiss = (event: MouseEvent<HTMLDialogElement>) => {
		if (event.target === event.currentTarget) onOpenChange?.(false);
	};

	const layer = variant === 'floating' ? (
		<div
			{...rest}
			id={floatingId}
			ref={composedRootRef}
			popover='auto'
			className={cn(styles.panel, overlayTransition.fadeScale, hostClassName, className)}
			style={style}
			data-kind='floating'
			data-side={floatingDataSide}
			data-width-mode={floatingDataWidthMode}
			role={role}
			aria-label={ariaLabel}
			aria-labelledby={ariaLabelledBy}
			aria-describedby={ariaDescribedBy}
		>
			{children}
		</div>
	) : (
		<PortalNode.Provider value={nodeRef}>
			<dialog
				ref={composedRootRef}
				className={cn(styles.scrim, hostClassName)}
				data-kind={variant}
				data-side={side}
				onCancel={handleCancel}
				onClick={handleLightDismiss}
				role={role}
				aria-label={ariaLabel}
				aria-labelledby={ariaLabelledBy}
				aria-describedby={ariaDescribedBy}
			>
				<div
					key={variant === 'modal' ? modalContentKey : undefined}
					className={cn(
						styles.panel,
						variant === 'modal' && overlayTransition.fadeScale,
						className,
					)}
					style={style}
					data-kind={variant}
					data-side={side}
					tabIndex={-1}
				>
					{children}
				</div>
			</dialog>
		</PortalNode.Provider>
	);

	return (
		<>
			{portalParent == null ? <span ref={anchorRef} hidden /> : null}
			{portalParent ? createPortal(layer, portalParent) : null}
		</>
	);
}
