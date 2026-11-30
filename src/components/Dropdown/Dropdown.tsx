import type {
	DropdownTriggerAttrs,
	DropdownPopup,
	DropdownProps,
} from './Dropdown.types';
export type {
	DropdownPopupRole,
	DropdownTriggerMode,
	DropdownAlign,
	DropdownWidthMode,
	DropdownPanelScroll,
	DropdownPanelState,
	DropdownTriggerAttrs,
	DropdownTriggerSlotProps,
	DropdownPopup,
	DropdownProps,
} from './Dropdown.types';

import {
	useCallback,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
	type MouseEvent as ReactMouseEvent,
	type MutableRefObject,
	type ReactNode,
} from 'react';
import {Box} from '../Box/Box';
import {Popover} from '../Popover/Popover';
import {Title} from '../Title/Title';
import styles from './Dropdown.module.css';
import scroll from '../../styles/scrollable.module.css';
import {cn} from '../../core/utils/cn';
import {hidePopover, showPopover} from '../../core/utils/popover';

const ITEM_SELECTOR = '[role="option"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

/**
 * Список или меню у кнопки: выбрать значение или одну команду.
 * Панель — `Popover` (`popover="auto"`): клик снаружи и Escape закрывает браузер.
 * Выбор пункта закрывает панель, только если пункт принадлежит ей, а не вложенному поповеру.
 * На узком экране та же панель становится нижней шторкой силами CSS.
 * На широком вход идёт от стороны, с которой панель реально открылась.
 * Стрелки по пунктам ходят у списка внутри (`Listbox`, `ActionList`).
 * Форма, фильтры и календарь — это `Popover`, не список.
 *
 * @component
 * @example
 * <Dropdown trigger={<Button>Язык</Button>} widthMode="content">
 *   <ActionList items={languages} />
 * </Dropdown>
 */
export function Dropdown({
	children,
	trigger,
	defaultOpen = false,
	closeOnSelect = true,
	onOpenChange,
	popupRef,
	popupRole = 'none',
	triggerMode = 'toggle',
	className,
	boxProps,
	align = 'auto',
	widthMode = 'content',
	panelScroll = 'overlay',
	mobileTitle,
	mobileLeftControls,
	mobileRightControls,
	panelClassName,
	rootRef,
	...rest
}: DropdownProps) {
	const isCombobox = triggerMode === 'combobox';
	const renderPanel = typeof children === 'function' ? children : null;
	const [open, setOpen] = useState(defaultOpen);
	const panelRef = useRef<HTMLElement | null>(null);
	const api = useMemo<DropdownPopup>(() => ({
		show: () => showPopover(panelRef.current),
		hide: () => hidePopover(panelRef.current),
	}), []);

	useLayoutEffect(() => {
		const node = api;
		if (typeof popupRef === 'function') {
			popupRef(node);
			return () => popupRef(null);
		}
		if (popupRef) (popupRef as MutableRefObject<DropdownPopup | null>).current = node;
		return () => {
			if (popupRef) (popupRef as MutableRefObject<DropdownPopup | null>).current = null;
		};
	}, [api, popupRef]);

	const triggerAttrs = useMemo<DropdownTriggerAttrs>(() => ({
		type: 'button',
		'aria-haspopup': popupRole === 'menu' || popupRole === 'dialog' ? popupRole : 'listbox',
		...(isCombobox ? {} : {tabIndex: 0}),
	}), [isCombobox, popupRole]);
	const panelRole = popupRole === 'none' ? undefined : popupRole;
	const popoverAlign = align === 'end'
		? 'end'
		: align === 'center'
			? 'center'
			: 'start';
	const titled = typeof mobileTitle === 'string' || typeof mobileTitle === 'number';
	const hasMobileChrome = mobileTitle != null
		|| mobileLeftControls != null
		|| mobileRightControls != null;
	const {
		className: boxClassName,
		onClick: boxOnClick,
		onMouseDown: boxOnMouseDown,
		...boxRest
	} = boxProps ?? {};
	const latestRef = useRef({
		onOpenChange,
		closeOnSelect,
		isCombobox,
		renderPanel,
		boxOnClick,
		boxOnMouseDown,
	});
	latestRef.current = {
		onOpenChange,
		closeOnSelect,
		isCombobox,
		renderPanel,
		boxOnClick,
		boxOnMouseDown,
	};

	/** Свой Listbox/Menu — закрыть; вложенный PopupSwitch или портал чужого Select — нет. */
	const closeOnItem = useCallback((event: ReactMouseEvent) => {
		if (!latestRef.current.closeOnSelect) return;
		const panel = panelRef.current;
		if (!(event.target instanceof Element) || !panel) return;
		const item = event.target.closest(ITEM_SELECTOR);
		if (!(item instanceof Element) || !panel.contains(item)) return;
		if (item.closest('[popover]') !== panel || item.hasAttribute('data-keep-open')) return;
		hidePopover(panel);
	}, []);
	const onClick = useCallback((event: ReactMouseEvent<HTMLDivElement>) => {
		latestRef.current.boxOnClick?.(event);
		if (!event.defaultPrevented) closeOnItem(event);
	}, [closeOnItem]);
	const onMouseDown = useCallback((event: ReactMouseEvent<HTMLDivElement>) => {
		latestRef.current.boxOnMouseDown?.(event);
		if (!event.defaultPrevented && latestRef.current.isCombobox) event.preventDefault();
	}, []);
	const onToggle = useCallback((next: boolean) => {
		if (latestRef.current.renderPanel) setOpen(next);
		latestRef.current.onOpenChange?.(next);
	}, []);

	return (
		<div
			ref={rootRef}
			{...rest}
			className={cn(styles.root, className)}
		>
			<Popover
				variant='plain'
				defaultOpen={defaultOpen}
				popoverTargetAction={isCombobox ? 'show' : 'toggle'}
				side='bottom'
				align={popoverAlign}
				widthMode={widthMode}
				role={panelRole ?? 'presentation'}
				className={cn(styles.panel, panelClassName)}
				panelRef={panelRef}
				onToggle={onToggle}
				trigger={trigger}
				triggerProps={triggerAttrs}
			>
				{hasMobileChrome ? (
					<header className={styles.mobileHeader}>
						{mobileLeftControls}
						{mobileTitle != null ? (
							<div className={styles.mobileTitle}>
								{titled ? <Title level={3}>
									{mobileTitle}
								</Title> : mobileTitle}
							</div>
						) : null}
						{mobileRightControls}
					</header>
				) : null}
				<Box
					variant='floating'
					{...boxRest}
					data-scroll={panelScroll}
					className={cn(
						panelScroll === 'content' && scroll.area,
						styles.box,
						boxClassName,
					)}
					onClick={onClick}
					onMouseDown={onMouseDown}
				>
					{renderPanel ? renderPanel({open}) : children as ReactNode}
				</Box>
			</Popover>
		</div>
	);
}
