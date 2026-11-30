import type {
	ListboxFilterFn,
	ListboxOption,
} from '../../core/utils/listboxOptions';
import type {ListboxHandle, ListboxNavigation, ListboxProps} from './Listbox.types';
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
	applyListboxDomFilter,
	buildListboxView,
	clearListboxDomFilter,
	isListboxSeparator,
	LISTBOX_HIGHLIGHTED_ATTR,
	matchesListboxOption,
	type ListboxSlot,
	type ListboxView,
} from './Listbox.utils';
import {ListboxGroup} from './ListboxGroup';
import {ListboxRow} from './ListboxRow';
import {Separator} from '../Separator/Separator';
import {VirtualList, type VirtualListHandle, type VirtualListRenderItemInfo} from '../VirtualList/VirtualList';
import {cn} from '../../core/utils/cn';
import {uRef} from '../../core/utils/bundle';
import {useFallbackId} from '../../hooks/useFallbackId';
import {useLocale} from '../../locales/localeContext';
import scroll from '../../styles/scrollable.module.css';
import styles from './Listbox.module.css';
import {ruSlice as ru_listbox} from '../../locales/slices/listbox.ru';

const localeFallback = {
	listbox: ru_listbox,
};

const EMPTY_VALUES: string[] = [];

/** Авто-включение при `options.length > 100` (только плоский список без групп). */
const LISTBOX_VIRTUALIZE_THRESHOLD = 100;
const LISTBOX_OPTION_ESTIMATE = 40;
const LISTBOX_SEPARATOR_ESTIMATE = 1;
const VIRTUAL_RANGE_OPTIONS = {flush: 'layout' as const};

type ListboxState<T extends ListboxOption> = {
	view: ListboxView<T>;
	disabled: boolean;
	filterMode: 'data' | 'dom';
	filterQuery: string;
	filterFn: ListboxFilterFn<T>;
	activeDescendantTargetId?: string;
	onHighlightChange?: (index: number) => void;
	onSelect?: (optionValue: string, option: T) => void;
};

type OptionSnapshot = {
	value: string;
	matched: boolean;
	hidden: boolean;
	rawHidden: boolean | undefined;
	disabled: boolean;
};

type HighlightSnapshot = {
	options: readonly OptionSnapshot[];
	query: string;
	filterMode: 'data' | 'dom';
	navigation: ListboxNavigation;
	targetId?: string;
	controlled: boolean;
	controlledId?: string;
	listDisabled: boolean;
};

type DomFilterSnapshot = {
	structure: string;
	hasQuery: boolean;
	options: readonly OptionSnapshot[];
};

function sameHighlightOptions(a: readonly OptionSnapshot[], b: readonly OptionSnapshot[]): boolean {
	return a.length === b.length && a.every((option, index) => {
		const previous = b[index];
		return option.value === previous?.value
			&& option.matched === previous.matched
			&& option.hidden === previous.hidden
			&& option.disabled === previous.disabled;
	});
}

function sameDomFilter(a: DomFilterSnapshot, b: DomFilterSnapshot): boolean {
	return a.structure === b.structure
		&& a.hasQuery === b.hasQuery
		&& a.options.every((option, index) => (
			option.matched === b.options[index]?.matched
			&& option.hidden === b.options[index]?.hidden
			&& option.rawHidden === b.options[index]?.rawHidden
		));
}

function slotStructure(slot: ListboxSlot<ListboxOption>) {
	return slot.type === 'separator'
		? ['separator', slot.key]
		: ['option', slot.index, slot.option.value];
}

function listboxStructure(view: ListboxView<ListboxOption>): string {
	return JSON.stringify(view.groups
		? view.groups.map((group) => [group.id, group.slots.map(slotStructure)])
		: view.slots.map(slotStructure));
}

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
		if (
			state.filterMode === 'dom'
			&& !matchesListboxOption(option, state.filterQuery, state.filterFn)
		) return;
		indices.push(index);
	});
	return indices;
}

/**
 * Список опций. Выбор делегируется кнопкам `data-selection-value`; навигация и фильтрация
 * используют плоские данные, поэтому не зависят от смонтированного окна VirtualList.
 *
 * В roving стрелки переносят фокус по пунктам. В highlight фокус остаётся снаружи,
 * а `aria-activedescendant` синхронизируется с внешним combobox.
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
	loading = false,
	className,
	showCheck = false,
	navigation = 'roving',
	activeDescendantId,
	highlightedIndex,
	onHighlightChange,
	activeDescendantTargetId,
	filterMode = 'data',
	filterQuery = '',
	filterFn: providedFilterFn,
	onFilterChange,
	disabled = false,
	multiline = false,
	virtualized,
	onKeyDown,
	onClick,
	rootRef,
	controlRef,
	...rest
}: ListboxProps<T>) {
	const {t} = useLocale(localeFallback);
	const noOptionsText = noOptionsTextProp ?? t('listbox.noOptions');
	const listboxId = useFallbackId(providedId);
	const localRootRef = useRef<HTMLDivElement>(null);
	const composedRootRef = useMemo(() => uRef(localRootRef, rootRef), [rootRef]);
	const virtualRef = useRef<VirtualListHandle>(null);
	const activeIdRef = useRef<string | undefined>(undefined);
	const pendingVirtualRef = useRef<{
		id: string;
		focus: boolean;
	} | null>(null);
	const highlightSnapshotRef = useRef<HighlightSnapshot | null>(null);
	const domFilterSnapshotRef = useRef<DomFilterSnapshot | null>(null);
	const isRoving = navigation === 'roving';
	const filterFn = (providedFilterFn ?? defaultListboxFilterFn) as ListboxFilterFn<T>;

	const filteredEntries = useMemo(() => {
		if (filterMode === 'dom' || !filterQuery.trim()) return options;
		return options.filter((entry) => (
			!isListboxSeparator(entry) && matchesListboxOption(entry, filterQuery, filterFn)
		));
	}, [
		filterFn,
		filterMode,
		filterQuery,
		options,
	]);
	const view = useMemo(
		() => buildListboxView(filteredEntries, groups),
		[filteredEntries, groups],
	);
	const selectedSet = useMemo(() => new Set(value), [value]);
	const count = view.options.length;
	const shouldVirtualize = filterMode !== 'dom' && !groups?.length && (
		virtualized ?? count > LISTBOX_VIRTUALIZE_THRESHOLD
	);
	const highlightControlled = highlightedIndex !== undefined || activeDescendantId !== undefined;
	const controlledDescendantId = highlightedIndex !== undefined
		? (highlightedIndex >= 0 ? getListboxOptionDomId(listboxId, highlightedIndex) : undefined)
		: activeDescendantId;
	if (highlightControlled) activeIdRef.current = controlledDescendantId;

	const stateRef = useRef<ListboxState<T>>({
		view,
		disabled,
		filterMode,
		filterQuery,
		filterFn,
		activeDescendantTargetId,
		onHighlightChange,
		onSelect,
	});
	stateRef.current = {
		view,
		disabled,
		filterMode,
		filterQuery,
		filterFn,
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

	const scrollToId = useCallback((id: string) => {
		const root = localRootRef.current;
		if (!root) return;
		root.querySelectorAll<HTMLElement>(`[${LISTBOX_HIGHLIGHTED_ATTR}]`).forEach((node) => {
			node.removeAttribute(LISTBOX_HIGHLIGHTED_ATTR);
		});
		let node = optionNode(root, id);
		if (!node) {
			const optionIndex = optionIndexFromId(listboxId, id);
			const slotIndex = optionIndex === undefined
				? undefined
				: stateRef.current.view.slotIndexByOption[optionIndex];
			const virtual = virtualRef.current;
			if (slotIndex !== undefined && virtual) {
				const pending = pendingVirtualRef.current;
				pendingVirtualRef.current = {
					id,
					focus: pending?.id === id && pending.focus,
				};
				virtual.scrollToIndex(slotIndex);
				node = optionNode(root, id);
			}
		}
		if (!node) return;
		pendingVirtualRef.current = null;
		node.setAttribute(LISTBOX_HIGHLIGHTED_ATTR, '');
		node.scrollIntoView({block: 'nearest'});
	}, [listboxId]);

	const focusOption = useCallback((id: string) => {
		scrollToId(id);
		const root = localRootRef.current;
		const node = root ? optionNode(root, id) : null;
		if (!node) {
			const pending = pendingVirtualRef.current;
			if (pending?.id === id) pending.focus = true;
			return;
		}
		node.focus({preventScroll: true});
		node.scrollIntoView({block: 'nearest'});
	}, [scrollToId]);

	const handleVirtualRangeChange = useCallback(() => {
		const pending = pendingVirtualRef.current;
		if (!pending) return;
		scrollToId(pending.id);
		if (pending.focus) focusOption(pending.id);
	}, [focusOption, scrollToId]);

	const highlight = useCallback((
		id: string | undefined,
		scrollToOption = true,
		notify = true,
	): number => {
		activeIdRef.current = id;
		const targetId = stateRef.current.activeDescendantTargetId;
		const target = targetId ? document.getElementById(targetId) : null;
		if (id) target?.setAttribute('aria-activedescendant', id);
		else target?.removeAttribute('aria-activedescendant');

		const root = localRootRef.current;
		if (id && scrollToOption) scrollToId(id);
		else {
			if (!id) pendingVirtualRef.current = null;
			root?.querySelectorAll<HTMLElement>(`[${LISTBOX_HIGHLIGHTED_ATTR}]`).forEach((node) => {
				node.removeAttribute(LISTBOX_HIGHLIGHTED_ATTR);
			});
			const node = id && root ? optionNode(root, id) : null;
			node?.setAttribute(LISTBOX_HIGHLIGHTED_ATTR, '');
		}
		const index = id ? optionIndexFromId(listboxId, id) ?? -1 : -1;
		if (notify) stateRef.current.onHighlightChange?.(index);
		return index;
	}, [listboxId, scrollToId]);

	const moveHighlight = useCallback((step: 'next' | 'prev' | 'first' | 'last'): number => {
		const root = localRootRef.current;
		const enabled = enabledOptionIndices(stateRef.current);
		if (!root || enabled.length === 0) return -1;
		const active = document.activeElement;
		const focused = active instanceof HTMLElement
			&& root.contains(active)
			&& active.getAttribute('role') === 'option'
			? active
			: null;
		const currentId = focused?.id ?? activeIdRef.current;
		const current = currentId ? optionIndexFromId(listboxId, currentId) : undefined;
		const position = current === undefined ? -1 : enabled.indexOf(current);
		let nextPosition: number;
		if (step === 'first') nextPosition = 0;
		else if (step === 'last') nextPosition = enabled.length - 1;
		else if (step === 'next') nextPosition = position < 0 ? 0 : (position + 1) % enabled.length;
		else nextPosition = position < 0 ? enabled.length - 1 : (position - 1 + enabled.length) % enabled.length;
		const next = enabled[nextPosition] ?? -1;
		if (next >= 0) highlight(getListboxOptionDomId(listboxId, next));
		return next;
	}, [highlight, listboxId]);

	const selectIndex = useCallback((index: number) => {
		const state = stateRef.current;
		const option = state.view.options[index];
		if (!option || state.disabled) return;
		const root = localRootRef.current;
		const node = root ? optionNode(root, getListboxOptionDomId(listboxId, index)) : null;
		if (node) node.click();
		else state.onSelect?.(option.value, option);
	}, [listboxId]);

	const selectHighlighted = useCallback((fallbackFirst = false) => {
		const root = localRootRef.current;
		if (!root) return;
		const active = document.activeElement;
		const focused = active instanceof HTMLElement
			&& root.contains(active)
			&& active.getAttribute('role') === 'option'
			? active
			: null;
		const id = focused?.id ?? activeIdRef.current;
		let index = id ? optionIndexFromId(listboxId, id) ?? -1 : -1;
		const enabled = enabledOptionIndices(stateRef.current);
		if (!enabled.includes(index)) index = fallbackFirst ? enabled[0] ?? -1 : -1;
		if (index >= 0) selectIndex(index);
	}, [listboxId, selectIndex]);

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
	if (controlRef) controlRef.current = control;

	useLayoutEffect(() => {
		const options = view.options.map((option): OptionSnapshot => ({
			value: option.value,
			matched: filterMode === 'data' || matchesListboxOption(option, filterQuery, filterFn),
			hidden: option.buttonProps?.hidden === true,
			rawHidden: option.buttonProps?.hidden,
			disabled: option.disabled === true,
		}));
		const previous = highlightSnapshotRef.current;
		const listChanged = !previous
			|| previous.filterMode !== filterMode
			|| previous.query !== filterQuery
			|| previous.listDisabled !== disabled
			|| !sameHighlightOptions(previous.options, options);
		const contextChanged = !previous
			|| previous.navigation !== navigation
			|| previous.targetId !== activeDescendantTargetId;
		const controlledChanged = !previous
			|| previous.controlled !== highlightControlled
			|| previous.controlledId !== controlledDescendantId;

		const root = localRootRef.current;
		const previousDom = domFilterSnapshotRef.current;
		if (filterMode === 'dom') {
			const nextDom = {
				structure: listboxStructure(view),
				hasQuery: Boolean(filterQuery.trim()),
				options,
			};
			if (root && (!previousDom || !sameDomFilter(previousDom, nextDom))) {
				onFilterChange?.(applyListboxDomFilter(
					root,
					listboxId,
					view.options,
					filterQuery,
					filterFn,
				));
				domFilterSnapshotRef.current = nextDom;
			}
		} else if (previousDom) {
			if (root) clearListboxDomFilter(root, view.options);
			domFilterSnapshotRef.current = null;
		}

		highlightSnapshotRef.current = {
			options,
			query: filterQuery,
			filterMode,
			navigation,
			targetId: activeDescendantTargetId,
			controlled: highlightControlled,
			controlledId: controlledDescendantId,
			listDisabled: disabled,
		};

		if (highlightControlled) {
			if (listChanged || contextChanged || controlledChanged) {
				highlight(controlledDescendantId, true, false);
			}
			return;
		}
		const activeId = activeIdRef.current;
		const current = activeId ? optionIndexFromId(listboxId, activeId) ?? -1 : -1;
		const enabled = enabledOptionIndices(stateRef.current);
		const currentDisabled = current >= 0 && !enabled.includes(current);
		if (filterMode === 'dom') {
			if (listChanged || contextChanged || currentDisabled) {
				const first = filterQuery.trim() ? enabled[0] ?? -1 : -1;
				highlight(first >= 0 ? getListboxOptionDomId(listboxId, first) : undefined, first >= 0);
			}
			return;
		}
		if (navigation !== 'highlight' || !activeDescendantTargetId) return;
		if (listChanged || contextChanged || currentDisabled) {
			const first = enabled[0] ?? -1;
			highlight(first >= 0 ? getListboxOptionDomId(listboxId, first) : undefined, first >= 0, false);
		}
	}, [
		activeDescendantTargetId,
		controlledDescendantId,
		disabled,
		filterFn,
		filterMode,
		filterQuery,
		highlight,
		highlightControlled,
		listboxId,
		navigation,
		onFilterChange,
		view,
	]);

	useLayoutEffect(() => () => {
		const root = localRootRef.current;
		if (root && domFilterSnapshotRef.current) {
			clearListboxDomFilter(root, stateRef.current.view.options);
		}
		domFilterSnapshotRef.current = null;
	}, []);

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
		selectedSet,
		showCheck
	]);
	const renderVirtualItem = useCallback(({
		item,
	}: VirtualListRenderItemInfo<ListboxSlot<T>>) => slotNode(item), [slotNode]);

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
			data-activate-on-focus='false'
			tabIndex={isRoving && !disabled ? 0 : -1}
			onKeyDown={handleKeyDown}
			onClick={handleClick}
		>
			{view.slots.length === 0 ? (
				<div
					className={styles.emptyState}
					aria-live='polite'
				>
					{noOptionsText}
				</div>
			) : shouldVirtualize ? (
				<VirtualList
					controlRef={virtualRef}
					scrollElement={localRootRef}
					items={view.slots}
					estimateSize={estimateSize}
					gap={4}
					getItemKey={listboxSlotKey}
					renderItem={renderVirtualItem}
					onRangeChange={handleVirtualRangeChange}
					onRangeChangeOptions={VIRTUAL_RANGE_OPTIONS}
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
