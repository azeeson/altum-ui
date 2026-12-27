import type {ButtonHTMLAttributes, ReactNode} from 'react';

/**
 * Элемент списка выбора (Listbox, Select, AutocompleteField).
 * Значение `value` — стабильный идентификатор; подпись может быть JSX.
 */
export interface ListboxOption {
	value: string;
	/** Подпись опции: строка или произвольный JSX */
	label: ReactNode;
	/** Текст для фильтрации / aria / отображения в инпуте, если `label` — JSX */
	textValue?: string;
	disabled?: boolean;
	/** Id группы из {@link ListboxGroup}; при совпадении опция попадает в эту группу */
	groupId?: string;
	/** Value родителя для каскада; без `parent` — корень */
	parent?: string;
	/**
	 * Доп. DOM-атрибуты видимой кнопки опции (`data-*`, `aria-*`, `title`, …).
	 * Служебные attrs Listbox (`id`, `role`, `aria-selected`, …) имеют приоритет.
	 */
	buttonProps?: Omit<
		ButtonHTMLAttributes<HTMLButtonElement>,
		| 'children'
		| 'type'
		| 'role'
		| 'id'
		| 'disabled'
		| 'tabIndex'
		| 'aria-selected'
		| 'aria-disabled'
		| 'onClick'
		| 'onMouseDown'
		| 'onMouseEnter'
		| 'onFocus'
	> & Record<`data-${string}`, string | number | boolean | undefined>;
}

/**
 * Метаданные группы опций (заголовок). Сами опции — в плоском `options` через `groupId`.
 */
export interface ListboxGroup {
	id: string;
	label: ReactNode;
}

export interface ListboxSourceEntry<T> {
	entry: T;
	source: number;
}

export interface ListboxEntryGroup<T> {
	id: string;
	label: ReactNode | null;
	entries: ListboxSourceEntry<T>[];
}

/** Общий проход группировки для публичных helpers и слотов Listbox. */
export function groupListboxEntries<T extends {groupId?: string}>(
	entries: readonly T[],
	groups?: readonly ListboxGroup[],
): ListboxEntryGroup<T>[] {
	const rows = entries.map((entry, source) => ({
		entry,
		source,
	}));
	if (!groups?.length) {
		return [
			{
				id: '__ungrouped__',
				label: null,
				entries: rows,
			}
		];
	}

	const known = new Set(groups.map((group) => group.id));
	const byGroup = new Map<string, ListboxSourceEntry<T>[]>();
	const loose: ListboxSourceEntry<T>[] = [];
	for (const row of rows) {
		const groupId = row.entry.groupId;
		if (!groupId || !known.has(groupId)) {
			loose.push(row);
			continue;
		}
		const bucket = byGroup.get(groupId);
		if (bucket) bucket.push(row);
		else byGroup.set(groupId, [row]);
	}

	const resolved = groups.map((group) => ({
		id: group.id,
		label: group.label,
		entries: byGroup.get(group.id) ?? [],
	}));
	if (loose.length > 0) {
		resolved.push({
			id: '__ungrouped__',
			label: null,
			entries: loose,
		});
	}
	return resolved;
}

/**
 * Разрешённая группа с опциями для рендера.
 */
export interface ResolvedListboxGroup {
	id: string;
	label: ReactNode | null;
	options: ListboxOption[];
}

/**
 * Собирает опции по группам: порядок групп из `groups`, внутри — порядок в `options`.
 * Опции без валидного `groupId` — в хвосте без заголовка (`label: null`).
 *
 * @param options - Плоский список опций.
 * @param groups - Метаданные групп (id + label).
 */
export function resolveListboxGroups(
	options: ListboxOption[],
	groups: ListboxGroup[] | undefined,
): ResolvedListboxGroup[] {
	return groupListboxEntries(options, groups).flatMap((group) => (
		group.entries.length > 0
			? [
				{
					id: group.id,
					label: group.label,
					options: group.entries.map((row) => row.entry),
				}
			]
			: []
	));
}

/**
 * Плоский порядок опций с учётом групп (для highlight-индексов).
 */
export function flattenResolvedListboxGroups(
	resolved: ResolvedListboxGroup[],
): ListboxOption[] {
	return resolved.flatMap((group) => group.options);
}

/**
 * Путь root→leaf по value листа (или промежуточного узла).
 * Если value не найден — пустой массив.
 */
export function getListboxPath(
	options: ListboxOption[],
	leafValue: string | undefined,
): ListboxOption[] {
	if (!leafValue) return [];

	const byValue = new Map(options.map((option) => [option.value, option]));
	const path: ListboxOption[] = [];
	let current = byValue.get(leafValue);

	while (current) {
		path.unshift(current);
		if (!current.parent) break;
		current = byValue.get(current.parent);
	}

	return path;
}

/**
 * Пользовательская функция фильтрации опций по строке запроса.
 *
 * @template T - Тип опции, расширяющий {@link ListboxOption}.
 */
export type ListboxFilterFn<T extends ListboxOption = ListboxOption> = (
	option: T,
	query: string,
) => boolean;

/**
 * Возвращает текстовое представление опции для поиска, aria и поля ввода.
 * Приоритет: `textValue` → строковый/числовой `label` → `value`.
 *
 * @param option - Опция списка.
 * @returns Нормализованная строка для сравнения и отображения.
 */
export function getListboxOptionText(option: ListboxOption): string {
	if (typeof option.textValue === 'string' && option.textValue.length > 0) {
		return option.textValue;
	}
	if (typeof option.label === 'string') {
		return option.label;
	}
	if (typeof option.label === 'number') {
		return String(option.label);
	}
	return option.value;
}

/**
 * Фильтр по умолчанию: подстрока без учёта регистра в textValue/label и value.
 * Пустой или состоящий из пробелов query — все опции проходят фильтр.
 */
export const defaultListboxFilterFn: ListboxFilterFn = (option, query) => {
	const normalizedQuery = query.trim().toLowerCase();
	if (!normalizedQuery) return true;

	return (
		getListboxOptionText(option).toLowerCase().includes(normalizedQuery)
		|| option.value.toLowerCase().includes(normalizedQuery)
	);
};

interface FilterListboxOptionsParams<T extends ListboxOption> {
	options: T[];
	query: string;
	/** Если false — не фильтровать (показать все). По умолчанию true. */
	enabled?: boolean;
	filterFn?: ListboxFilterFn<T>;
}

/**
 * Фильтрует опции по строке запроса с возможностью отключить фильтрацию.
 *
 * @param params - Опции, query, флаг enabled и кастомная filterFn.
 * @returns Отфильтрованный массив; при `enabled: false` или пустом query — исходный список.
 *
 * @example
 * filterListboxOptions({ options, query: 'моск' });
 */
export function filterListboxOptions<T extends ListboxOption>({
	options,
	query,
	enabled = true,
	filterFn = defaultListboxFilterFn as ListboxFilterFn<T>,
}: FilterListboxOptionsParams<T>): T[] {
	if (!enabled || !query.trim()) {
		return options;
	}

	return options.filter((option) => filterFn(option, query));
}

/**
 * Ищет опцию по значению `value`.
 *
 * @param options - Список опций.
 * @param value - Искомое значение; `undefined` или пустая строка → `undefined`.
 * @returns Найденная опция или `undefined`.
 */
export function findListboxOption<T extends ListboxOption>(
	options: T[],
	value: string | undefined,
): T | undefined {
	if (value === undefined || value === '') {
		return undefined;
	}

	return options.find((option) => option.value === value);
}

export function resolveSelectedOptions(
	options: ListboxOption[],
	values: string[],
	allowCustom = true,
): ListboxOption[] {
	return values.flatMap((value) => {
		const matched = findListboxOption(options, value);
		if (matched) return [matched];
		if (!allowCustom || !value) return [];
		return [
			{
				value,
				label: value,
			},
		];
	});
}

/**
 * Текст для поля ввода / триггера: подпись совпавшей опции или сырое значение.
 *
 * @param options - Список опций.
 * @param value - Текущее выбранное значение.
 * @returns Пустая строка, если value не задан; иначе textValue/label опции или само value.
 */
export function getListboxDisplayValue<T extends ListboxOption>(
	options: T[],
	value: string | undefined,
): string {
	if (value === undefined || value === '') {
		return '';
	}

	const matched = findListboxOption(options, value);
	return matched ? getListboxOptionText(matched) : value;
}

/**
 * Находит опцию при точном совпадении query с label/textValue или value (без учёта регистра).
 * Используется для автоподстановки при Enter / blur.
 *
 * @param options - Список опций.
 * @param query - Строка ввода пользователя.
 * @returns Совпавшая опция или `undefined`, если query пустой.
 */
export function matchListboxOption<T extends ListboxOption>(
	options: T[],
	query: string,
): T | undefined {
	const normalized = query.trim().toLowerCase();
	if (!normalized) {
		return undefined;
	}

	return options.find((option) => (
		getListboxOptionText(option).toLowerCase() === normalized
		|| option.value.toLowerCase() === normalized
	));
}

/**
 * Стабильный DOM-id опции для связи listbox ↔ option (aria-activedescendant).
 *
 * @param listboxId - Базовый id контейнера listbox.
 * @param index - Индекс опции в текущем плоском списке.
 * @returns Строка вида `{listboxId}-option-{index}`.
 */
export function getListboxOptionDomId(listboxId: string, index: number): string {
	return `${listboxId}-option-${index}`;
}

/**
 * Индекс опции из DOM-id вида `{listboxId}-option-{index}`.
 */
export function optionIndexFromId(listboxId: string, id: string): number | undefined {
	const prefix = `${listboxId}-option-`;
	if (!id.startsWith(prefix)) return undefined;
	const index = Number(id.slice(prefix.length));
	return Number.isInteger(index) ? index : undefined;
}
