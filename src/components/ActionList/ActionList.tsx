import type {ActionListItem, ActionListProps} from './ActionList.types';
export type {
	ActionListItem,
	ActionListSeparator,
	ActionListEntry,
	ActionListGroup,
	ActionListProps,
} from './ActionList.types';

import {
	useCallback,
	useMemo,
	useRef,
	type ChangeEvent,
	type KeyboardEvent,
	type MouseEvent,
} from 'react';
import {Listbox, type ListboxHandle} from '../Listbox/Listbox';
import {cn} from '../../core/utils/cn';
import {uRef} from '../../core/utils/bundle';
import {useFallbackId} from '../../hooks/useFallbackId';
import {useControlledState} from '../../hooks/useControlledState';
import {useLocale} from '../../locales/localeContext';
import {SearchField} from '../SearchField/SearchField';
import {handleListHighlightKeyDown} from '../../core/utils/keyboard';
import {
	ACTION_LIST_EMPTY_ATTR,
	ACTION_LIST_FOCUS_ATTR,
	buildActionListOptions,
	isActionListItem,
} from './actionListFilter';
import styles from './ActionList.module.css';
import scroll from '../../styles/scrollable.module.css';
import {ruSlice as ru_actionList} from '../../locales/slices/actionList.ru';

const localeFallback = {
	actionList: ru_actionList,
};

/**
 * Список действий с поиском, группами и клавиатурной навигацией.
 * Фильтр скрывает строки через `hidden` и не пересобирает `options`.
 *
 * @component
 * @example
 * <ActionList
 *   items={[{id: 'add', label: 'Добавить', groupId: 'actions'}]}
 *   groups={[{id: 'actions', label: 'Действия'}]}
 *   filterable
 *   onAction={handleAction}
 * />
 */
export function ActionList({
	items,
	groups,
	className,
	id: providedId,
	'aria-label': ariaLabelProp,
	onAction,
	onHighlightChange,
	filterable = false,
	filterPlaceholder,
	filterInputRef,
	query,
	onQueryChange,
	emptyText,
	rootRef,
	...rest
}: ActionListProps) {
	const {t} = useLocale(localeFallback);
	const listId = useFallbackId(providedId);
	const filterId = `${listId}-filter`;
	const containerRef = useRef<HTMLDivElement>(null);
	const listboxRef = useRef<ListboxHandle | null>(null);
	const emptyRef = useRef<HTMLParagraphElement>(null);
	const composedRootRef = useMemo(() => uRef(rootRef, containerRef), [rootRef]);
	const options = useMemo(() => buildActionListOptions(items), [items]);
	const [currentQuery, setCurrentQuery] = useControlledState(query, '');
	const activate = useCallback((itemId: string) => {
		const item = items.find((entry): entry is ActionListItem =>
			isActionListItem(entry) && entry.id === itemId);
		if (!item) return;
		item.onSelect?.();
		onAction?.(item);
	}, [items, onAction]);
	const filterLabel = filterPlaceholder ?? t('actionList.filterPlaceholder');
	const resolvedEmpty = emptyText ?? t('actionList.empty');
	const filtersInDom = filterable || query !== undefined;
	const handleFilterChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		setCurrentQuery(event.target.value);
		onQueryChange?.(event.target.value);
	}, [onQueryChange, setCurrentQuery]);
	const handleFilterKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
		const listbox = listboxRef.current;
		if (!listbox) return;
		handleListHighlightKeyDown(event, {
			onNext: () => listbox.moveHighlight('next'),
			onPrev: () => listbox.moveHighlight('prev'),
			onFirst: () => listbox.moveHighlight('first'),
			onLast: () => listbox.moveHighlight('last'),
			onSelect: () => listbox.selectHighlighted(true),
		});
	}, []);
	const handleHighlightChange = useCallback((index: number) => {
		containerRef.current?.toggleAttribute(ACTION_LIST_FOCUS_ATTR, index >= 0);
		onHighlightChange?.(index);
	}, [onHighlightChange]);
	const handleFilterMatches = useCallback((matches: number) => {
		emptyRef.current?.toggleAttribute('data-visible', matches === 0);
	}, []);
	const handleListboxMouseDown = useCallback((event: MouseEvent<HTMLDivElement>) => {
		const target = event.target;
		if (target instanceof Element && target.closest('[role="option"]')) {
			event.preventDefault();
		}
	}, []);
	const onMouseOver = useCallback((event: MouseEvent<HTMLDivElement>) => {
		const target = event.target;
		if (!(target instanceof Element)) return;
		const option = target.closest<HTMLElement>('[role="option"]:not([hidden]):not([disabled])');
		if (!option || !event.currentTarget.contains(option)) return;
		listboxRef.current?.highlight(option.id, false);
	}, []);
	const onMouseLeave = useCallback(() => {
		listboxRef.current?.highlight();
	}, []);

	return (
		<div
			{...rest}
			ref={composedRootRef}
			className={cn(styles.root, className)}
		>
			{filterable && (
				<SearchField
					id={filterId}
					inputRef={filterInputRef}
					wrapperClassName={styles.filter}
					size='sm'
					keepPlaceholder
					aria-label={filterLabel}
					placeholder={filterLabel}
					value={currentQuery}
					autoComplete='off'
					role='combobox'
					aria-expanded
					aria-controls={listId}
					aria-autocomplete='list'
					autoFocus
					onChange={handleFilterChange}
					onKeyDown={handleFilterKeyDown}
				/>
			)}
			<Listbox
				controlRef={listboxRef}
				id={listId}
				className={cn(scroll.area, styles.list)}
				options={options}
				groups={groups}
				navigation='highlight'
				multiline
				filterMode={filtersInDom ? 'dom' : undefined}
				filterQuery={currentQuery}
				onFilterChange={filtersInDom ? handleFilterMatches : undefined}
				onHighlightChange={handleHighlightChange}
				activeDescendantTargetId={filterable ? filterId : undefined}
				virtualized={filtersInDom ? false : undefined}
				noOptionsText={resolvedEmpty}
				aria-label={ariaLabelProp ?? t('actionList.ariaLabel')}
				onMouseDown={filtersInDom ? handleListboxMouseDown : undefined}
				onMouseOver={onMouseOver}
				onMouseLeave={onMouseLeave}
				onSelect={activate}
			/>
			{filtersInDom && items.length > 0 ? (
				<p
					ref={emptyRef}
					{...{[ACTION_LIST_EMPTY_ATTR]: ''}}
					className={styles.empty}
				>
					{resolvedEmpty}
				</p>
			) : null}
		</div>
	);
}
