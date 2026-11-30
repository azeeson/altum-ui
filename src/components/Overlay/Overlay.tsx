import {createContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject, type MouseEvent, type SyntheticEvent, useContext,} from 'react';
import {createPortal} from 'react-dom';
import {cn} from '../../core/utils/cn';
import {uRef} from '../../core/utils/bundle';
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
 * Без иконок закрытия, шапок и Box — поверхность и chrome у потребителей (`Modal`, `Sheet`, `Popover`, …).
 * Floating: `open` опционален — без него показ через `popovertarget` / `showPopover`.
 * Визуальный `::backdrop` — `hostClassName` + `overlayScrim` у потребителей.
 * Появление и уход — CSS `@starting-style`, без таймера присутствия.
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
	} = props;
	const nodeRef = useRef<HTMLElement | null>(null);
	const composedRootRef = useMemo(() => uRef(rootRef, nodeRef), [rootRef]);
	const anchorRef = useRef<HTMLSpanElement>(null);
	const contextNode = useContext(PortalNode)
	const [portalParent, setPortalParent] = useState<HTMLElement | null>(
		() => contextNode?.current ?? overlayPortalParent(anchorRef.current),
	);
	const onOpenChangeRef = useRef(onOpenChange);
	onOpenChangeRef.current = onOpenChange;
	const side = props.variant === 'sheet' ? (props.side ?? 'bottom') : undefined;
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
				if (!node.open) {
					node.showModal();
					const initialFocus = initialFocusRef?.current;
					if (initialFocus) {
						initialFocus.focus({preventScroll: true});
					} else if (!node.querySelector('[autofocus]')) {
						const panel = node.querySelector<HTMLElement>(`:scope > [data-kind='${variant}']`);
						if (panel) {
							panel.tabIndex = -1;
							panel.focus({preventScroll: true});
						}
					}
				}
			} else if (node.open) {
				node.close();
			}
			return;
		}

		// Без controlled `open` показ ведёт popovertarget / showPopover снаружи.
		if (open === undefined) return;

		if (open) {
			if (!node.matches(':popover-open')) node.showPopover();
		} else if (node.matches(':popover-open')) {
			node.hidePopover();
		}
	}, [
		open,
		variant,
		portalParent,
		initialFocusRef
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
	}, [variant, hasOpenChange, portalParent]);

	const handleCancel = (event: SyntheticEvent) => {
		event.preventDefault();
		onOpenChange?.(false);
	};

	const handleLightDismiss = (event: MouseEvent<HTMLDialogElement>) => {
		if (event.target === event.currentTarget) onOpenChange?.(false);
	};

	const layer = variant === 'floating' ? (
		<div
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
					className={cn(
						styles.panel,
						variant === 'modal' && overlayTransition.fadeScale,
						className,
					)}
					style={style}
					data-kind={variant}
					data-side={side}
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
