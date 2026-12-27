import {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	type KeyboardEvent,
	type PointerEvent,
	type RefObject,
} from 'react';
import {beginPointerDrag} from '../../core/utils/dom';
import {useControlledState} from '../../hooks/useControlledState';
import {toggleSet} from '../../core/utils/toggleSet';
import {declaredColWidth} from './Table.utils';
import type {Column, TableSortDirection} from './Table.types';

interface SortState {
	key: string | null;
	direction: TableSortDirection;
}

function getSortValue(row: object, key: string): unknown {
	return (row as Record<string, unknown>)[key];
}

/** Сортировка таблицы: controlled по `onSortChange`, иначе локальное состояние. */
export function useTableSort<T extends object>({
	data,
	sortKey: controlledSortKey,
	sortDirection: controlledSortDirection,
	onSortChange,
}: {
	data: T[];
	sortKey?: string | null;
	sortDirection?: TableSortDirection;
	onSortChange?: (key: string, direction: TableSortDirection) => void;
}) {
	const [sort, setSort] = useControlledState<SortState>(
		onSortChange != null
			? {
				key: controlledSortKey ?? null,
				direction: controlledSortDirection ?? 'asc',
			}
			: undefined,
		{
			key: null,
			direction: 'asc',
		},
	);
	const {key: sortKey, direction: sortDirection} = sort;
	const isSortControlled = onSortChange != null;

	const handleSort = (key: string) => {
		const nextDir: TableSortDirection = sortKey === key && sortDirection === 'asc' ? 'desc' : 'asc';
		if (isSortControlled) {
			onSortChange(key, nextDir);
			return;
		}
		setSort({
			key,
			direction: sortKey === key ? nextDir : 'asc',
		});
	};

	const sortedData = useMemo(() => {
		if (isSortControlled || !sortKey) return data;
		const sorted = [...data];
		sorted.sort((a, b) => {
			const aVal = getSortValue(a, sortKey);
			const bVal = getSortValue(b, sortKey);
			if (typeof aVal === 'string' && typeof bVal === 'string') {
				return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
			}
			if (typeof aVal === 'number' && typeof bVal === 'number') {
				return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
			}
			const aText = aVal == null ? '' : String(aVal);
			const bText = bVal == null ? '' : String(bVal);
			return sortDirection === 'asc' ? aText.localeCompare(bText) : bText.localeCompare(aText);
		});
		return sorted;
	}, [
		data,
		isSortControlled,
		sortDirection,
		sortKey,
	]);

	return {
		sortKey,
		sortDirection,
		handleSort,
		sortedData,
	};
}

/** Выбор строк: «все» и переключение одной строки. */
export function useTableSelection<T>({
	data,
	rowKey,
	selectedKeys,
	onSelectionChange,
}: {
	data: T[];
	rowKey: (row: T) => string | number;
	selectedKeys?: Set<string | number>;
	onSelectionChange?: (keys: Set<string | number>) => void;
}) {
	const isAllSelected = Boolean(selectedKeys && data.length > 0 && selectedKeys.size === data.length);
	const isSomeSelected = Boolean(selectedKeys && selectedKeys.size > 0 && !isAllSelected);

	const handleSelectAll = () => {
		if (!onSelectionChange) return;
		onSelectionChange(isAllSelected ? new Set() : new Set(data.map(rowKey)));
	};

	const handleSelectRow = (key: string | number) => {
		if (!onSelectionChange || !selectedKeys) return;
		onSelectionChange(toggleSet(selectedKeys, key));
	};

	return {
		isAllSelected,
		isSomeSelected,
		handleSelectAll,
		handleSelectRow,
	};
}

function syncResizeHandleWidth(handle: HTMLElement): void {
	const width = handle.parentElement?.getBoundingClientRect().width;
	if (!width) return;
	const next = String(Math.round(width));
	if (handle.getAttribute('aria-valuenow') !== next) {
		handle.setAttribute('aria-valuenow', next);
	}
}

/** Ресайз колонок: pointer-drag и стрелки на разделителе, ширина пишется в `<col>`. */
export function useTableColumnResize<T extends object>({
	columns,
	innerTableRef,
	controlSticky,
	syncStickyLeft,
}: {
	columns: Array<Column<T>>;
	innerTableRef: RefObject<HTMLTableElement | null>;
	controlSticky: boolean;
	syncStickyLeft: (host: HTMLElement) => void;
}) {
	const resizeDisposeRef = useRef<(() => void) | null>(null);
	const resizedColWidthsRef = useRef(new Map<string, number>());
	useEffect(() => () => resizeDisposeRef.current?.(), []);

	const paintColumnWidth = useCallback((handle: HTMLElement, key: string, width: number) => {
		const host = innerTableRef.current;
		if (!host) return;
		resizedColWidthsRef.current.set(key, width);
		const selector = `col[data-col="${CSS.escape(key)}"]`;
		host.querySelectorAll<HTMLTableColElement>(selector).forEach((column) => {
			column.style.width = `${width}px`;
		});
		handle.setAttribute('aria-valuenow', String(Math.round(width)));
		syncResizeHandleWidth(handle);
		if (controlSticky) syncStickyLeft(host);
	}, [controlSticky, innerTableRef, syncStickyLeft]);

	const handleResizePointerDown = useCallback((event: PointerEvent<HTMLElement>) => {
		const handle = event.currentTarget;
		const key = handle.dataset.resizeKey;
		if (!key) return;
		const col = columns.find((column) => String(column.key) === key);
		const currentWidth = handle.parentElement?.getBoundingClientRect().width
			|| declaredColWidth(col?.width, col?.minWidth);
		event.preventDefault();
		event.stopPropagation();
		const rawMinWidth = Number(handle.dataset.minWidth);
		const minWidth = Number.isFinite(rawMinWidth) ? rawMinWidth : 60;
		resizeDisposeRef.current?.();
		resizeDisposeRef.current = beginPointerDrag({
			target: handle,
			pointerId: event.pointerId,
			startX: event.clientX,
			startY: event.clientY,
			axis: 'x',
			onMove: ({dx}) => {
				paintColumnWidth(handle, key, Math.max(minWidth, currentWidth + dx));
			},
			onEnd: () => {
				resizeDisposeRef.current = null;
			},
			onCancel: () => {
				resizeDisposeRef.current = null;
				paintColumnWidth(handle, key, currentWidth);
			},
		});
	}, [columns, paintColumnWidth]);

	const onResizeKeyDown = (event: KeyboardEvent<HTMLTableSectionElement>) => {
		if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
		const handle = (event.target as HTMLElement).closest<HTMLElement>('[data-resize-key]');
		if (!handle || !event.currentTarget.contains(handle)) return;
		const key = handle.dataset.resizeKey;
		if (!key) return;
		const col = columns.find((column) => String(column.key) === key);
		const currentWidth = handle.parentElement?.getBoundingClientRect().width
			|| Number(handle.getAttribute('aria-valuenow'))
			|| declaredColWidth(col?.width, col?.minWidth);
		const minWidth = Number(handle.dataset.minWidth) || 60;
		event.preventDefault();
		event.stopPropagation();
		paintColumnWidth(handle, key, Math.max(minWidth, currentWidth + (event.key === 'ArrowRight' ? 10 : -10)));
	};

	return {
		resizedColWidthsRef,
		handleResizePointerDown,
		onResizeKeyDown,
	};
}

/** Синхронизация ширины разделителя с фактической шириной колонки. */
export {syncResizeHandleWidth};
