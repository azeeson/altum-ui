import type {ListboxEntry} from '../Listbox/Listbox.types';
import type {ActionListEntry, ActionListItem} from './ActionList.types';
import {ActionItem} from './ActionItem';

/** Пустое состояние фильтра (`data-action-list-empty`). */
export const ACTION_LIST_EMPTY_ATTR = 'data-action-list-empty';

/** Корень списка: подсветка пункта активна — гасим visual focus-chrome фильтра. */
export const ACTION_LIST_FOCUS_ATTR = 'data-list-focus';

/** Пункт действия, а не линия. */
export function isActionListItem(entry: ActionListEntry): entry is ActionListItem {
	return !('type' in entry && entry.type === 'separator');
}

/** Склеивает label / keywords / description / id для поиска. */
export function actionListItemText(item: ActionListItem): string {
	const label = item.textValue
		?? (typeof item.label === 'string' || typeof item.label === 'number' ? String(item.label) : item.id);
	return [
		label,
		...(item.keywords ?? []),
		typeof item.description === 'string' ? item.description : '',
		item.id,
	].join(' ');
}

/** Опции Listbox; DOM-фильтр использует те же `textValue`, не пересобирая массив. */
export function buildActionListOptions(items: readonly ActionListEntry[]): ListboxEntry[] {
	return items.map((item) => {
		if (!isActionListItem(item)) {
			return {
				type: 'separator' as const,
				id: item.id,
				groupId: item.groupId,
			};
		}
		return {
			value: item.id,
			label: (
				<ActionItem
					label={item.label}
					icon={item.icon}
					description={item.description}
					shortcut={item.shortcut}
				/>
			),
			textValue: actionListItemText(item),
			disabled: item.disabled,
			groupId: item.groupId,
			buttonProps: {
				...item.buttonProps,
				...(item.tone === 'danger' ? {'data-tone': 'danger' as const} : {}),
			},
		};
	});
}
