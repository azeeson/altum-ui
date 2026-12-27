import type {ActionListItem, ActionListProps} from './ActionList.types';
export type {
	ActionListItem,
	ActionListSeparator,
	ActionListEntry,
	ActionListGroup,
	ActionListProps,
} from './ActionList.types';

import {useRef} from 'react';
import type {ListboxHandle} from '../Listbox/Listbox';
import {PopoverList} from '../internal/PopoverList/PopoverList';
import {cn} from '../../core/utils/cn';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {useControlledState} from '../../hooks/useControlledState';
import {useLocale} from '../../locales/localeContext';
import {
	ACTION_LIST_FOCUS_ATTR,
	buildActionListOptions,
	isActionListItem,
} from './actionListFilter';
import styles from './ActionList.module.css';
import scroll from '../../styles/scrollable.module.css';
import {actionListRu as ru_actionList} from '../../locales/domains/actions';

const localeFallback = {
	actionList: ru_actionList,
};

/**
 * Список действий с поиском, группами и клавиатурной навигацией.
 * Фильтрация делегируется `Listbox` через `filterQuery`.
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
	empty,
	loading = false,
	bleed = 'none',
	rootRef,
	...rest
}: ActionListProps) {
	const {t} = useLocale(localeFallback);
	const listId = useFallbackId(providedId);
	const [containerRef, composedRootRef] = useJoinedRef(rootRef);
	const listboxRef = useRef<ListboxHandle | null>(null);
	const options = buildActionListOptions(items);
	const [currentQuery, setCurrentQuery] = useControlledState(query, '');
	const activate = (itemId: string) => {
		const item = items.find((entry): entry is ActionListItem =>
			isActionListItem(entry) && entry.id === itemId);
		if (!item) return;
		onAction?.(item);
		item.onSelect?.();
	};
	const filterLabel = filterPlaceholder ?? t('actionList.filterPlaceholder');
	const resolvedEmpty = emptyText ?? t('actionList.empty');
	const handleQueryChange = (next: string) => {
		setCurrentQuery(next);
		onQueryChange?.(next);
	};
	const handleHighlightChange = (index: number) => {
		containerRef.current?.toggleAttribute(ACTION_LIST_FOCUS_ATTR, index >= 0);
		onHighlightChange?.(index);
	};

	return (
		<div
			{...rest}
			ref={composedRootRef}
			className={cn(styles.root, className)}
		>
			<PopoverList
				controlRef={listboxRef}
				id={listId}
				className={cn(scroll.area, styles.list)}
				options={options}
				groups={groups}
				navigation={filterable ? 'highlight' : 'roving'}
				showCheck={false}
				autoHighlight={Boolean(currentQuery.trim())}
				multiline
				filterable={filterable}
				filterQuery={currentQuery}
				onFilterQueryChange={handleQueryChange}
				filterPlaceholder={filterLabel}
				filterInputRef={filterInputRef}
				filterAutoFocus
				filterRole='combobox'
				onHighlightChange={handleHighlightChange}
				noOptionsText={resolvedEmpty}
				empty={empty}
				loading={loading}
				aria-label={ariaLabelProp ?? t('actionList.ariaLabel')}
				highlightOnHover
				bleed={bleed}
				preventOptionMouseDown={filterable}
				onSelect={activate}
			/>
		</div>
	);
}
