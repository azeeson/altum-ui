import type {KeyboardEvent, MouseEvent, ReactElement, RefCallback} from 'react';
import type {MenuProps} from './Menu.types';
export type {MenuProps, MenuTrigger} from './Menu.types';

import {useCallback, useRef} from 'react';
import {ActionList} from '../ActionList/ActionList';
import {Dropdown} from '../Dropdown/Dropdown';
import styles from './Menu.module.css';
import focusRing from '../../styles/focusRing.module.css';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {popoverFromInvoker, showPopover} from '../../core/utils/popover';
import {renderChildren} from '../../core/utils/renderChildren';
import {ruSlice as ru_menu} from '../../locales/slices/menu.ru';

const localeFallback = {
	menu: ru_menu,
};

/**
 * Меню действий: клик по триггеру (`Dropdown` + `ActionList`) или ПКМ / Shift+F10 (`trigger="context"`).
 *
 * @component
 * @example
 * <Menu trigger={<ButtonIcon variant='ghost' aria-label="Меню" icon={<IconMenu/>} />} items={items} onAction={…} />
 * @example
 * <Menu trigger="context" items={items}>
 *   <Card>ПКМ здесь</Card>
 * </Menu>
 */
export function Menu({
	trigger,
	children,
	items,
	groups,
	onOpenChange,
	popupRef: popupRefProp,
	align = 'end',
	widthMode,
	mobileTitle,
	emptyText,
	onAction: onActionProp,
	className,
	tabIndex,
	'aria-label': ariaLabel,
	onContextMenu: onContextMenuProp,
	onKeyDown: onKeyDownProp,
	rootRef,
	...rest
}: MenuProps) {
	const {t} = useLocale(localeFallback);
	const context = trigger === 'context';
	const anchorRef = useRef<HTMLSpanElement | null>(null);
	const triggerRefRef = useRef<RefCallback<HTMLElement> | null>(null);
	const setAnchorRefs = useCallback((node: HTMLSpanElement | null) => {
		anchorRef.current = node;
		triggerRefRef.current?.(node);
	}, []);
	const positionPanel = useCallback((top: number, left: number) => {
		const panel = popoverFromInvoker(anchorRef.current);
		if (!panel) return panel;
		panel.style.setProperty('--altum-menu-x', `${left}px`);
		panel.style.setProperty('--altum-menu-y', `${top}px`);
		return panel;
	}, []);

	/**
	 * ПКМ: Safari шлёт contextmenu на mousedown (кнопка ещё зажата) —
	 * синхронный / microtask showPopover закрывает `popover=auto` на pointerup.
	 * Chrome шлёт contextmenu уже после pointerup (`buttons === 0`) — открываем сразу.
	 */
	const openAt = useCallback((top: number, left: number, buttons = 0) => {
		const panel = positionPanel(top, left);
		if (buttons & 2) {
			const onUp = () => {
				window.removeEventListener('pointerup', onUp, true);
				window.removeEventListener('pointercancel', onUp, true);
				showPopover(panel);
			};
			window.addEventListener('pointerup', onUp, true);
			window.addEventListener('pointercancel', onUp, true);
			return;
		}
		queueMicrotask(() => showPopover(panel));
	}, [positionPanel]);
	const onContextMenu = useCallback((event: MouseEvent<HTMLDivElement>) => {
		onContextMenuProp?.(event);
		if (event.defaultPrevented) return;
		event.preventDefault();
		let x = event.clientX;
		let y = event.clientY;
		if (!x && !y) {
			const rect = event.currentTarget.getBoundingClientRect();
			x = rect.left;
			y = rect.bottom;
		}
		openAt(y, x, event.buttons);
	}, [onContextMenuProp, openAt]);
	const onKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
		onKeyDownProp?.(event);
		if (event.defaultPrevented) return;
		if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return;
		event.preventDefault();
		const active = document.activeElement;
		const node = active instanceof HTMLElement && event.currentTarget.contains(active)
			? active
			: event.currentTarget;
		const rect = node.getBoundingClientRect();
		openAt(rect.bottom, rect.left, 0);
	}, [onKeyDownProp, openAt]);

	const dropdown = (
		<Dropdown
			rootRef={context ? undefined : rootRef}
			className={context ? styles.host : className}
			popupRef={popupRefProp}
			onOpenChange={onOpenChange}
			popupRole='none'
			align={context ? 'start' : align}
			widthMode={widthMode}
			mobileTitle={mobileTitle ?? t('menu.mobileTitle')}
			panelClassName={context ? styles.menu : undefined}
			trigger={(props, triggerRef) => {
				triggerRefRef.current = triggerRef ?? null;
				if (!context) {
					return renderChildren({
						children: trigger as ReactElement,
						props,
						contentRef: triggerRef,
					});
				}
				const {popovertarget} = props;
				return (
					<span
						ref={setAnchorRefs}
						tabIndex={-1}
						className={styles.anchor}
						aria-hidden
						popovertarget={popovertarget}
					/>
				);
			}}
			{...(context ? {} : rest)}
		>
			<ActionList
				aria-label={ariaLabel ?? (context ? t('menu.contextAriaLabel') : t('menu.ariaLabel'))}
				items={items}
				groups={groups}
				emptyText={emptyText}
				onAction={onActionProp}
			/>
		</Dropdown>
	);

	if (!context) return dropdown;

	return (
		<>
			<div
				ref={rootRef}
				className={cn(focusRing.ring, styles.target, className)}
				{...rest}
				tabIndex={tabIndex ?? 0}
				onContextMenu={onContextMenu}
				onKeyDown={onKeyDown}
			>
				{children}
			</div>
			{dropdown}
		</>
	);
}
