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
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
	type MouseEvent as ReactMouseEvent,
	type ReactNode,
} from 'react';
import {Box} from '../Box/Box';
import {Popover} from '../Popover/Popover';
import floating from '../../styles/floating.module.css';
import styles from './Dropdown.module.css';
import scroll from '../../styles/scrollable.module.css';
import {cn} from '../../core/utils/cn';
import {hidePopover, showPopover} from '../../core/utils/popover';
import {setRef} from '../../core/utils/bundle';
import {useFallbackId} from '../../core/utils/useFallbackId';

const ITEM_SELECTOR = '[role="option"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

/**
 * Список или меню у кнопки: выбрать значение или одну команду.
 * Панель — `Popover` (`popover="auto"`): клик снаружи и Escape закрывает браузер.
 * Выбор пункта закрывает панель, только если пункт принадлежит ей, а не вложенному поповеру.
 * На узком экране та же панель становится нижней шторкой силами общего `floating.mobileSheet`.
 * На широком сторона и flip задаются CSS Anchor Positioning.
 * Стрелки по пунктам ходят у списка внутри (`Listbox`, `ActionList`).
 * Форма, фильтры и календарь — это `Popover`, не список.
 * Триггер рендерится без собственной DOM-обёртки: `className`, `panelClassName` и `rootRef` относятся к панели.
 *
 * @component
 * @example
 * <Dropdown
 *   trigger={(props, ref) => <Button {...props} rootRef={ref}>Язык</Button>}
 *   widthMode="content"
 * >
 *   <ActionList items={languages} />
 * </Dropdown>
 */
export function Dropdown({
	children,
	trigger,
	open: openProp,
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
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledBy,
}: DropdownProps) {
	const isCombobox = triggerMode === 'combobox';
	const renderPanel = typeof children === 'function' ? children : null;
	const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
	const controlledOpen = openProp !== undefined;
	const open = controlledOpen ? openProp : uncontrolledOpen;
	const panelRef = useRef<HTMLElement | null>(null);
	const api = useMemo<DropdownPopup>(() => ({
		show: () => showPopover(panelRef.current),
		hide: () => hidePopover(panelRef.current),
	}), []);

	useLayoutEffect(() => {
		setRef(popupRef, api);
		return () => setRef(popupRef, null);
	}, [api, popupRef]);

	const triggerAttrs: DropdownTriggerAttrs = {
		type: 'button',
		'aria-haspopup': popupRole === 'menu' || popupRole === 'dialog' ? popupRole : 'listbox',
		...(isCombobox ? {} : {tabIndex: 0}),
	};
	const panelRole = popupRole === 'none' ? undefined : popupRole;
	const popoverAlign = align === 'end'
		? 'end'
		: align === 'center'
			? 'center'
			: 'start';
	const titled = typeof mobileTitle === 'string' || typeof mobileTitle === 'number';
	const mobileTitleId = useFallbackId(undefined, 'mobile-title');
	const hasMobileChrome = mobileTitle != null
		|| mobileLeftControls != null
		|| mobileRightControls != null;
	const {
		className: boxClassName,
		onClick: boxOnClick,
		onMouseDown: boxOnMouseDown,
		...boxRest
	} = boxProps ?? {};
	/** Свой Listbox/Menu — закрыть; вложенный PopupSwitch или портал чужого Select — нет. */
	const closeOnItem = (event: ReactMouseEvent) => {
		if (!closeOnSelect) return;
		const panel = panelRef.current;
		if (!(event.target instanceof Element) || !panel) return;
		const item = event.target.closest(ITEM_SELECTOR);
		if (!(item instanceof Element) || !panel.contains(item)) return;
		if (item.closest('[popover]') !== panel || item.hasAttribute('data-keep-open')) return;
		hidePopover(panel);
	};
	const onClick = (event: ReactMouseEvent<HTMLDivElement>) => {
		boxOnClick?.(event);
		if (!event.defaultPrevented) closeOnItem(event);
	};
	const onMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
		boxOnMouseDown?.(event);
		if (!event.defaultPrevented && isCombobox) event.preventDefault();
	};
	const handleOpenChange = (next: boolean) => {
		if (!controlledOpen) setUncontrolledOpen(next);
		onOpenChange?.(next);
	};

	return (
		<Popover
			variant='plain'
			rootRef={rootRef}
			open={openProp}
			defaultOpen={controlledOpen ? false : defaultOpen}
			popoverTargetAction={isCombobox ? 'show' : 'toggle'}
			side='bottom'
			align={popoverAlign}
			widthMode={widthMode}
			role={panelRole ?? 'presentation'}
			aria-label={popupRole === 'dialog'
				? ariaLabel ?? (titled && ariaLabelledBy === undefined ? String(mobileTitle) : undefined)
				: undefined}
			aria-labelledby={popupRole === 'dialog'
				? ariaLabelledBy ?? (!titled && mobileTitle != null && ariaLabel === undefined ? mobileTitleId : undefined)
				: undefined}
			className={cn(styles.panel, floating.mobileSheet, className, panelClassName)}
			panelRef={panelRef}
			onOpenChange={handleOpenChange}
			trigger={trigger}
			triggerProps={triggerAttrs}
		>
			{hasMobileChrome ? (
				<header className={styles.mobileHeader}>
					{mobileLeftControls}
					{mobileTitle != null ? (
						<div id={mobileTitleId} className={styles.mobileTitle}>
							{titled ? <h3 className={styles.mobileHeading}>
								{mobileTitle}
							</h3> : mobileTitle}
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
	);
}
