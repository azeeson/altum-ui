import type {ButtonGroupRootProps} from './ButtonGroup.types';
export type {
	ButtonGroupOrientation,
	ButtonGroupItemFit,
	ButtonGroupTone,
	ButtonGroupAppearance,
	ButtonGroupRootProps,
} from './ButtonGroup.types';

import {useLayoutEffect, useRef, type FocusEvent, type HTMLAttributes, type KeyboardEvent} from 'react';
import surface from '../../styles/surfaceRecipe.module.css';
import focusRing from '../../styles/focusRing.module.css';
import styles from './ButtonGroup.module.css';
import {cn} from '../../core/utils/cn';
import {handleRovingFocus, uEvMerge} from '../../core/utils/bundle';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {useLocale} from '../../locales/localeContext';
import {buttonGroupRu as ru_buttonGroup} from '../../locales/domains/actions';

const localeFallback = {
	buttonGroup: ru_buttonGroup,
};

const ITEM_SELECTOR = ':scope > :is(button, a)';
const ENABLED_ITEM_SELECTOR = `${ITEM_SELECTOR}:not([aria-disabled='true'])`;

function getItems(group: HTMLElement): HTMLElement[] {
	return Array.from(group.querySelectorAll<HTMLElement>(ITEM_SELECTOR));
}

function getEnabledItems(group: HTMLElement): HTMLElement[] {
	return getItems(group).filter(isItemEnabled);
}

function getDirectItem(group: HTMLElement, target: EventTarget | null): HTMLElement | null {
	const item = target as HTMLElement | null;
	return item?.parentElement === group && item.matches('button, a') ? item : null;
}

function isItemEnabled(item: HTMLElement): boolean {
	return !item.hasAttribute('disabled')
		&& !item.hasAttribute('hidden')
		&& item.getAttribute('aria-disabled') !== 'true';
}

function getNearestEnabledItem(group: HTMLElement, index: number): HTMLElement | undefined {
	const items = getItems(group);
	const origin = Math.min(Math.max(index, 0), items.length - 1);
	for (let distance = 0; distance < items.length; distance += 1) {
		const next = items[origin + distance];
		if (next && isItemEnabled(next)) return next;
		const previous = items[origin - distance];
		if (previous && isItemEnabled(previous)) return previous;
	}
	return undefined;
}

function syncRovingTabIndex(group: HTMLElement, active?: HTMLElement): void {
	const items = getItems(group);
	const current = active && isItemEnabled(active)
		? active
		: items.find((item) => isItemEnabled(item) && item.tabIndex === 0)
			?? items.find(isItemEnabled);
	for (const item of items) item.setAttribute('tabindex', item === current ? '0' : '-1');
}

/**
 * Коробка для независимых кнопок: склейка, радиус по краям, зазор и ось.
 * Внутрь кладётся `Button`. Кнопки не выбирают друг друга.
 * `active` на кнопке рисует нажатый пункт (`aria-pressed`). Значение хранит вызывающий код.
 * Выбор из списка — `SegmentedControl` или `RadioGroup`.
 * Стрелки двигают фокус по кнопкам внутри. В Tab-порядке находится одна доступная кнопка.
 *
 * @component
 * @example
 * <ButtonGroup aria-label="Навигация">
 *   <Button aria-label="Вверх" prefix={<IconChevronUp />} />
 *   <Button aria-label="Вниз" prefix={<IconChevronDown />} />
 * </ButtonGroup>
 */
export const ButtonGroup = ({
	children,
	tone = 'neutral',
	appearance = 'outline',
	size = 'md',
	disabled = false,
	focusable = true,
	width = 'auto',
	itemFit = 'equal',
	orientation = 'horizontal',
	role = 'group',
	'aria-label': ariaLabel,
	className,
	onKeyDown,
	onFocus,
	onBlur,
	rootRef,
	...rest
}: ButtonGroupRootProps) => {
	const {t} = useLocale(localeFallback);
	const [groupRef, composedRootRef] = useJoinedRef(rootRef);
	const focusedItemRef = useRef<HTMLElement | null>(null);
	const focusedIndexRef = useRef(0);
	const managedRef = useRef(false);
	const isInteractive = focusable && !disabled;

	useLayoutEffect(() => {
		const group = groupRef.current;
		if (!group) return;
		if (!isInteractive) {
			if (managedRef.current) {
				for (const item of getItems(group)) item.removeAttribute('tabindex');
			}
			managedRef.current = false;
			return;
		}
		managedRef.current = true;
		const focused = focusedItemRef.current;
		const lostFocus = focused !== null && (!focused.isConnected || !isItemEnabled(focused));
		const activeElement = group.ownerDocument.activeElement;
		const restoreFocus = lostFocus && (
			activeElement === null
			|| activeElement === focused
			|| activeElement === group.ownerDocument.body
			|| activeElement === group.ownerDocument.documentElement
		);
		const nextFocus = restoreFocus
			? getNearestEnabledItem(group, focusedIndexRef.current)
			: focused && isItemEnabled(focused) ? focused : undefined;
		syncRovingTabIndex(group, nextFocus);
		if (!restoreFocus) return;
		focusedItemRef.current = nextFocus ?? null;
		if (nextFocus) focusedIndexRef.current = getItems(group).indexOf(nextFocus);
		nextFocus?.focus({preventScroll: true});
	});

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (!isInteractive || event.defaultPrevented) return;
		const item = getDirectItem(event.currentTarget, event.target);
		if (!item || !isItemEnabled(item)) return;
		handleRovingFocus(event, event.currentTarget, ENABLED_ITEM_SELECTOR, (index) => {
			const next = getEnabledItems(event.currentTarget)[index];
			focusedItemRef.current = next ?? null;
			if (next) focusedIndexRef.current = getItems(event.currentTarget).indexOf(next);
			syncRovingTabIndex(event.currentTarget, next);
		}, {orientation});
	};
	const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
		if (!isInteractive) return;
		const item = getDirectItem(event.currentTarget, event.target);
		if (!item || !isItemEnabled(item)) return;
		focusedItemRef.current = item;
		focusedIndexRef.current = getItems(event.currentTarget).indexOf(item);
		syncRovingTabIndex(event.currentTarget, item);
	};
	const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
		const item = getDirectItem(event.currentTarget, event.target);
		if (item === focusedItemRef.current && item?.isConnected && isItemEnabled(item)) {
			focusedItemRef.current = null;
		}
	};

	return (
		<div
			ref={composedRootRef}
			className={cn(
				styles.group,
				surface.surface,
				focusRing.outerDouble,
				className,
			)}
			{...rest}
			role={role}
			aria-label={ariaLabel ?? t('buttonGroup.ariaLabel')}
			aria-disabled={disabled || undefined}
			data-tone={tone}
			data-appearance={appearance}
			data-button-group=''
			data-size={size !== 'md' ? size : undefined}
			data-disabled={disabled ? '' : undefined}
			data-width={width === 'full' ? 'full' : undefined}
			data-fit={itemFit === 'content' ? 'content' : undefined}
			data-orientation={orientation !== 'horizontal' ? orientation : undefined}
			onKeyDown={uEvMerge(onKeyDown, handleKeyDown)}
			onFocus={uEvMerge(onFocus, handleFocus)}
			onBlur={uEvMerge(onBlur, handleBlur)}
			{...(disabled ? {inert: ''} as HTMLAttributes<HTMLDivElement> : {})}
		>
			{children}
		</div>
	);
};
