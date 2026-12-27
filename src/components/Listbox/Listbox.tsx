import type {
	ListboxFilterFn,
	ListboxOption,
} from '../../core/utils/listboxOptions';
import type {ListboxHandle, ListboxProps} from './Listbox.types';
export type {
	ListboxOption,
	ListboxGroup,
	ListboxEntry,
	ListboxSeparator,
	ListboxNavigation,
	ListboxProps,
	ListboxHandle,
} from './Listbox.types';

import {useCallback, useLayoutEffect, useMemo, useRef, type KeyboardEvent, type MouseEvent, type ReactNode} from 'react';
import {
	defaultListboxFilterFn,
	getListboxOptionDomId,
	optionIndexFromId,
} from '../../core/utils/listboxOptions';
import {SELECTION_LIST_ATTR, SELECTION_VALUE_ATTR} from '../../base/SelectionGroup';
import {
	buildListboxView,
	isListboxSeparator,
	LISTBOX_HIGHLIGHTED_ATTR,
	matchesListboxOption,
	type ListboxSlot,
	type ListboxView,
} from './Listbox.utils';
import {ListboxGroup} from './ListboxGroup';
import {ListboxRow} from './ListboxRow';
import {Skeleton} from '../Skeleton/Skeleton';
import {Separator} from '../Separator/Separator';
import {VirtualHost} from '../internal/VirtualHost/VirtualHost';
import {cn} from '../../core/utils/cn';
import {mapVirtualRange} from '../../core/utils/virtualRange';
import {setRef} from '../../core/utils/bundle';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {useLocale} from '../../locales/localeContext';
import scroll from '../../styles/scrollable.module.css';
import styles from './Listbox.module.css';
import {listboxRu as ru_listbox} from '../../locales/domains/fields';

const localeFallback = {
	listbox: ru_listbox,
};

const EMPTY_VALUES: string[] = [];

const LISTBOX_OPTION_ESTIMATE = 40;
const LISTBOX_SEPARATOR_ESTIMATE = 1;
const LISTBOX_VIRTUAL_GAP = 4;

type ListboxState<T extends ListboxOption> = {
	view: ListboxView<T>;
	disabled: boolean;
	selected: ReadonlySet<string>;
	activeDescendantTargetId?: string;
	onHighlightChange?: (index: number) => void;
	onSelect?: (optionValue: string, option: T) => void;
};

function listboxSlotKey(item: ListboxSlot<ListboxOption>): string {
	return item.type === 'separator' ? item.key : item.option.value;
}

function optionNode(root: HTMLElement, id: string): HTMLElement | null {
	const node = document.getElementById(id);
	return node instanceof HTMLElement && root.contains(node) ? node : null;
}

function enabledOptionIndices<T extends ListboxOption>(state: ListboxState<T>): number[] {
	if (state.disabled) return [];
	const indices: number[] = [];
	state.view.options.forEach((option, index) => {
		if (option.disabled || option.buttonProps?.hidden) return;
		indices.push(index);
	});
	return indices;
}

/**
 * Список опций. Выбор делегируется кнопкам `data-selection-value`; навигация и фильтрация
 * используют плоские данные, поэтому не зависят от смонтированного окна.
 *
 * В roving стрелки переносят фокус по пунктам. В highlight фокус остаётся снаружи,
 * а `aria-activedescendant` синхронизируется с внешним полем.
 *
 * @component
 * @example
 * <Listbox
 *   options={options}
 *   value={[selected]}
 *   onSelect={setSelected}
 *   aria-label="Города"
 * />
 */
export function Listbox<T extends ListboxOption = ListboxOption>({
	options,
	groups,
	value = EMPTY_VALUES,
	multiple = false,
	onSelect,
	customRenderOption,
	id: providedId,
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledBy,
	noOptionsText: noOptionsTextProp,
	empty,
	loading = false,
	className,
	showCheck = true,
	navigation = 'roving',
	autoHighlight = true,
	activeDescendantId,
	highlightedIndex,
	onHighlightChange,
	activeDescendantTargetId,
	filterQuery = '',
	filterFn: providedFilterFn,
	disabled = false,
	multiline = false,
	bleed = 'none',
	useVirtualizer,
	onKeyDown,
	onClick,
	onMouseDown,
	onMouseOver,
	onMouseLeave,
	highlightOnHover = false,
	preventOptionMouseDown = false,
	rootRef,
	controlRef,
	...rest
}: ListboxProps<T>) {
	const {t} = useLocale(localeFallback);
	const noOptionsText = noOptionsTextProp ?? t('listbox.noOptions');
	const listboxId = useFallbackId(providedId);
	const [localRootRef, composedRootRef] = useJoinedRef(rootRef);
	const scrollToIndexRef = useRef<((index: number) => void) | null>(null);
	const activeValueRef = useRef<string | undefined>(undefined);
	const highlightedNodeRef = useRef<HTMLElement | null>(null);
	const previousQueryRef = useRef(filterQuery);
	const pendingVirtualRef = useRef<{
		id: string;
		focus: boolean;
	} | null>(null);
	const isRoving = navigation === 'roving';
	const filterFn = (providedFilterFn ?? defaultListboxFilterFn) as ListboxFilterFn<T>;

	const filteredEntries = useMemo(() => {
		if (!filterQuery.trim()) return options;
		return options.filter((entry) => (
			!isListboxSeparator(entry) && matchesListboxOption(entry, filterQuery, filterFn)
		));
	}, [filterFn, filterQuery, options]);
	const view = useMemo(
		() => buildListboxView(filteredEntries, groups),
		[filteredEntries, groups],
	);
	const selectedSet = useMemo(() => new Set(value), [value]);
	const count = view.options.length;
	const shouldVirtualize = useVirtualizer != null
		&& !groups?.length
		&& view.slots.length > 0;
	if (!shouldVirtualize) scrollToIndexRef.current = null;
	const highlightControlled = highlightedIndex !== undefined || activeDescendantId !== undefined;
	const controlledDescendantId = highlightedIndex !== undefined
		? (highlightedIndex >= 0 ? getListboxOptionDomId(listboxId, highlightedIndex) : undefined)
		: activeDescendantId;

	const stateRef = useRef<ListboxState<T>>({
		view,
		disabled,
		selected: selectedSet,
		activeDescendantTargetId,
		onHighlightChange,
		onSelect,
	});
	stateRef.current = {
		view,
		disabled,
		selected: selectedSet,
		activeDescendantTargetId,
		onHighlightChange,
		onSelect,
	};

	const slotsRef = useRef(view.slots);
	slotsRef.current = view.slots;
	const estimateSize = useRef((slotIndex: number) => (
		slotsRef.current[slotIndex]?.type === 'separator'
			? LISTBOX_SEPARATOR_ESTIMATE
			: LISTBOX_OPTION_ESTIMATE
	)).current;

	const scrollToId = useCallback((id: string, updateHighlight = true) => {
		const root = localRootRef.current;
		if (!root) return;
		if (updateHighlight) {
			const previous = highlightedNodeRef.current;
			if (previous?.id !== id) previous?.removeAttribute(LISTBOX_HIGHLIGHTED_ATTR);
			highlightedNodeRef.current = null;
		}
		let node = optionNode(root, id);
		if (!node) {
			const optionIndex = optionIndexFromId(listboxId, id);
			const slotIndex = optionIndex === undefined
				? undefined
				: stateRef.current.view.slotIndexByOption[optionIndex];
			const scrollToIndex = scrollToIndexRef.current;
			if (slotIndex !== undefined && scrollToIndex) {
				const pending = pendingVirtualRef.current;
				pendingVirtualRef.current = {
					id,
					focus: pending?.id === id && pending.focus,
				};
				scrollToIndex(slotIndex);
				node = optionNode(root, id);
			}
		}
		if (!node) return;
		pendingVirtualRef.current = null;
		if (updateHighlight) {
			node.setAttribute(LISTBOX_HIGHLIGHTED_ATTR, '');
			highlightedNodeRef.current = node;
		}
		node.scrollIntoView({block: 'nearest'});
	}, [listboxId, localRootRef]);

	const focusOption = useCallback((id: string) => {
		scrollToId(id, !highlightControlled);
		const root = localRootRef.current;
		const node = root ? optionNode(root, id) : null;
		if (!node) {
			const pending = pendingVirtualRef.current;
			if (pending?.id === id) pending.focus = true;
			return;
		}
		node.focus({preventScroll: true});
		node.scrollIntoView({block: 'nearest'});
	}, [highlightControlled, localRootRef, scrollToId]);

	const handleVirtualRangeChange = useCallback(() => {
		const pending = pendingVirtualRef.current;
		if (!pending) return;
		if (pending.focus) focusOption(pending.id);
		else scrollToId(pending.id);
	}, [focusOption, scrollToId]);

	const highlight = useCallback((
		id: string | undefined,
		scrollToOption = true,
		notify = true,
	): number => {
		const index = id ? optionIndexFromId(listboxId, id) ?? -1 : -1;
		if (notify && highlightControlled) {
			stateRef.current.onHighlightChange?.(index);
			return index;
		}
		activeValueRef.current = index >= 0
			? stateRef.current.view.options[index]?.value
			: undefined;
		const targetId = stateRef.current.activeDescendantTargetId;
		const target = targetId ? document.getElementById(targetId) : null;
		if (id) target?.setAttribute('aria-activedescendant', id);
		else target?.removeAttribute('aria-activedescendant');

		const root = localRootRef.current;
		if (id && scrollToOption) scrollToId(id);
		else {
			if (!id) pendingVirtualRef.current = null;
			const previous = highlightedNodeRef.current;
			if (previous?.id !== id) previous?.removeAttribute(LISTBOX_HIGHLIGHTED_ATTR);
			const node = id && root ? optionNode(root, id) : null;
			if (node) node.setAttribute(LISTBOX_HIGHLIGHTED_ATTR, '');
			highlightedNodeRef.current = node;
		}
		if (notify) stateRef.current.onHighlightChange?.(index);
		return index;
	}, [
		highlightControlled,
		listboxId,
		localRootRef,
		scrollToId
	]);

	const currentHighlightIndex = useCallback((): number => {
		if (highlightedIndex !== undefined) return highlightedIndex;
		if (activeDescendantId !== undefined) {
			return optionIndexFromId(listboxId, activeDescendantId) ?? -1;
		}
		const root = localRootRef.current;
		const active = document.activeElement;
		if (root && active instanceof HTMLElement && root.contains(active)
			&& active.getAttribute('role') === 'option') {
			return optionIndexFromId(listboxId, active.id) ?? -1;
		}
		return stateRef.current.view.options.findIndex(
			(option) => option.value === activeValueRef.current,
		);
	}, [
		activeDescendantId,
		highlightedIndex,
		listboxId,
		localRootRef
	]);

	const moveHighlight = useCallback((step: 'next' | 'prev' | 'first' | 'last'): number => {
		const root = localRootRef.current;
		const enabled = enabledOptionIndices(stateRef.current);
		if (!root || enabled.length === 0) return -1;
		const current = currentHighlightIndex();
		const position = enabled.indexOf(current);
		let nextPosition: number;
		if (step === 'first') nextPosition = 0;
		else if (step === 'last') nextPosition = enabled.length - 1;
		else if (step === 'next') nextPosition = position < 0 ? 0 : (position + 1) % enabled.length;
		else nextPosition = position < 0 ? enabled.length - 1 : (position - 1 + enabled.length) % enabled.length;
		const next = enabled[nextPosition] ?? -1;
		if (next >= 0) highlight(getListboxOptionDomId(listboxId, next));
		return next;
	}, [
		currentHighlightIndex,
		highlight,
		listboxId,
		localRootRef
	]);

	const selectIndex = useCallback((index: number) => {
		const state = stateRef.current;
		const option = state.view.options[index];
		if (!option || state.disabled) return;
		const root = localRootRef.current;
		const node = root ? optionNode(root, getListboxOptionDomId(listboxId, index)) : null;
		if (node) node.click();
		else state.onSelect?.(option.value, option);
	}, [listboxId, localRootRef]);

	const selectHighlighted = useCallback((fallbackFirst = false) => {
		const root = localRootRef.current;
		if (!root) return;
		let index = currentHighlightIndex();
		const enabled = enabledOptionIndices(stateRef.current);
		if (!enabled.includes(index)) index = fallbackFirst ? enabled[0] ?? -1 : -1;
		if (index >= 0) selectIndex(index);
	}, [currentHighlightIndex, localRootRef, selectIndex]);

	const focusFirst = useCallback(() => {
		const first = enabledOptionIndices(stateRef.current)[0];
		if (first !== undefined) focusOption(getListboxOptionDomId(listboxId, first));
	}, [focusOption, listboxId]);

	const control = useMemo<ListboxHandle>(() => ({
		focusFirst,
		highlight: (id, scrollToOption) => {
			highlight(id, scrollToOption);
		},
		moveHighlight,
		selectHighlighted,
		scrollToId,
	}), [
		focusFirst,
		highlight,
		moveHighlight,
		scrollToId,
		selectHighlighted,
	]);
	setRef(controlRef, control);

	useLayoutEffect(() => {
		const queryChanged = previousQueryRef.current !== filterQuery;
		previousQueryRef.current = filterQuery;
		if (highlightControlled) {
			highlight(controlledDescendantId, true, false);
			return;
		}

		const state = stateRef.current;
		const enabled = enabledOptionIndices(state);
		let current = state.view.options.findIndex(
			(option) => option.value === activeValueRef.current,
		);
		if (queryChanged || !enabled.includes(current)) current = -1;
		if (navigation !== 'highlight' || !activeDescendantTargetId) {
			if (current < 0) highlight(undefined, false, false);
			return;
		}

		let next = current;
		if (next < 0 && autoHighlight) {
			next = enabled.find((index) => state.selected.has(state.view.options[index]?.value ?? ''))
				?? enabled[0]
				?? -1;
		}
		const id = next >= 0 ? getListboxOptionDomId(listboxId, next) : undefined;
		highlight(id, next >= 0, !id && activeValueRef.current !== undefined);
	}, [
		activeDescendantTargetId,
		autoHighlight,
		controlledDescendantId,
		filterQuery,
		highlight,
		highlightControlled,
		listboxId,
		navigation,
		view,
		disabled,
	]);

	useLayoutEffect(() => {
		if (!activeDescendantTargetId) return;
		const target = document.getElementById(activeDescendantTargetId);
		return () => target?.removeAttribute('aria-activedescendant');
	}, [activeDescendantTargetId]);

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		onKeyDown?.(event);
		if (!isRoving || disabled || count === 0 || event.defaultPrevented) return;
		if (event.key === 'Enter' || event.key === ' ') {
			const active = document.activeElement;
			if (
				active instanceof HTMLElement
				&& event.currentTarget.contains(active)
				&& active.getAttribute('role') === 'option'
			) {
				event.preventDefault();
				selectHighlighted();
			}
			return;
		}
		const step = event.key === 'ArrowDown'
			? 'next'
			: event.key === 'ArrowUp'
				? 'prev'
				: event.key === 'Home'
					? 'first'
					: event.key === 'End'
						? 'last'
						: undefined;
		if (!step) return;
		event.preventDefault();
		const next = moveHighlight(step);
		if (next >= 0) focusOption(getListboxOptionDomId(listboxId, next));
	};

	const handleClick = (event: MouseEvent<HTMLDivElement>) => {
		onClick?.(event);
		if (disabled || event.defaultPrevented || !(event.target instanceof Element)) return;
		const item = event.target.closest<HTMLElement>(`[${SELECTION_VALUE_ATTR}]`);
		if (
			!item
			|| item.closest(`[${SELECTION_LIST_ATTR}]`) !== event.currentTarget
			|| item.hasAttribute('disabled')
			|| item.getAttribute('aria-disabled') === 'true'
		) return;
		const optionValue = item.getAttribute(SELECTION_VALUE_ATTR);
		if (!optionValue) return;
		const option = stateRef.current.view.options.find((entry) => entry.value === optionValue);
		if (option) onSelect?.(optionValue, option);
	};

	const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
		onMouseDown?.(event);
		if (!preventOptionMouseDown || event.defaultPrevented || !(event.target instanceof Element)) return;
		if (event.target.closest('[role="option"]')) event.preventDefault();
	};
	const handleMouseOver = (event: MouseEvent<HTMLDivElement>) => {
		onMouseOver?.(event);
		if (!highlightOnHover || event.defaultPrevented || !(event.target instanceof Element)) return;
		const option = event.target.closest<HTMLElement>('[role="option"]:not([hidden]):not([disabled])');
		if (!option || option.closest(`[${SELECTION_LIST_ATTR}]`) !== event.currentTarget
			|| option.getAttribute('aria-disabled') === 'true') return;
		highlight(option.id, false);
	};
	const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
		onMouseLeave?.(event);
		if (highlightOnHover && !event.defaultPrevented) highlight(undefined, false);
	};

	const slotNode = useCallback((slot: ListboxSlot<T>): ReactNode => {
		if (slot.type === 'separator') {
			return (
				<Separator
					key={slot.key}
					decorative
					data-separator=''
				/>
			);
		}
		const option = slot.option;
		const index = slot.index;
		return (
			<ListboxRow
				key={`${option.value}-${index}`}
				option={option}
				index={index}
				id={getListboxOptionDomId(listboxId, index)}
				selected={selectedSet.has(option.value)}
				disabled={disabled || !!option.disabled}
				multiple={multiple}
				showCheck={showCheck}
				multiline={multiline}
			>
				{customRenderOption ? customRenderOption(option) : option.label}
			</ListboxRow>
		);
	}, [
		customRenderOption,
		disabled,
		listboxId,
		multiline,
		multiple,
		selectedSet,
		showCheck,
	]);
	return (
		<div
			{...rest}
			ref={composedRootRef}
			id={listboxId}
			className={cn(
				styles.listbox,
				shouldVirtualize && scroll.area,
				shouldVirtualize && styles.listboxVirtualized,
				className,
			)}
			role='listbox'
			aria-label={ariaLabel}
			aria-labelledby={ariaLabelledBy}
			aria-multiselectable={multiple || undefined}
			aria-busy={loading || undefined}
			aria-disabled={disabled || undefined}
			aria-activedescendant={controlledDescendantId}
			data-selection-root=''
			data-selection-list=''
			data-selection-type={multiple ? 'checkbox' : 'radio'}
			data-orientation='vertical'
			data-disabled={disabled ? '' : undefined}
			data-bleed={bleed !== 'none' ? bleed : undefined}
			data-activate-on-focus='false'
			tabIndex={isRoving && !disabled ? 0 : -1}
			onKeyDown={handleKeyDown}
			onClick={handleClick}
			onMouseDown={handleMouseDown}
			onMouseOver={handleMouseOver}
			onMouseLeave={handleMouseLeave}
		>
			{view.slots.length === 0 ? (
				loading ? (
					<div className={styles.emptyState} aria-busy>
						<Skeleton
							variant='text'
							lines={3}
						/>
					</div>
				) : (
					<div
						className={styles.emptyState}
						aria-live='polite'
					>
						{empty ?? noOptionsText}
					</div>
				)
			) : shouldVirtualize && useVirtualizer ? (
				<VirtualHost
					useVirtualizer={useVirtualizer}
					count={view.slots.length}
					estimateSize={estimateSize}
					gap={LISTBOX_VIRTUAL_GAP}
					scrollElement={localRootRef}
					onRangeChange={handleVirtualRangeChange}
					scrollToIndexRef={scrollToIndexRef}
					renderRange={(range, getItemRef) => mapVirtualRange(
						range,
						view.slots,
						(item, index) => (
							<div
								key={listboxSlotKey(item)}
								ref={getItemRef(index)}
							>
								{slotNode(item)}
							</div>
						),
					)}
				/>
			) : view.groups ? (
				view.groups.map((group) => (
					<ListboxGroup
						key={group.id}
						id={group.id}
						label={group.label}
						listboxId={listboxId}
					>
						{group.slots.map(slotNode)}
					</ListboxGroup>
				))
			) : (
				view.slots.map(slotNode)
			)}
		</div>
	);
}
