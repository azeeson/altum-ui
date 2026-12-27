import type React from 'react';
import type {ComponentPropsWithoutRef, ReactNode, Ref} from 'react';
import type {UseVirtualizerHook} from '../../hooks/useVirtualizer';
import type {ActionListItem} from '../ActionList/ActionList.types';
import type {Density} from '../../types';

export type TableSortDirection = 'asc' | 'desc';

/** Внешняя рамка таблицы: `bordered` — своя рамка, `flush` — без неё внутри `Card`. */
export type TableVariant = 'bordered' | 'flush';

export interface Column<T> {
	key: keyof T | string;
	header: string;
	render?: (row: T) => React.ReactNode;
	sortable?: boolean;
	/** Закрепить колонку */
	sticky?: 'left' | 'right';
	/** Разрешить ресайз. @default false */
	resizable?: boolean;
	/** Ширина (px или CSS) */
	width?: number | string;
	minWidth?: number;
	/** Выравнивание содержимого колонки. Числовые колонки по умолчанию — `end`. */
	align?: 'start' | 'center' | 'end';
}

/**
 * Пагинация таблицы.
 */
export interface TablePagination {
	page: number;
	totalPages: number;
	onPageChange: (page: number) => void;
	pageSize?: number;
	onPageSizeChange?: (pageSize: number) => void;
	pageSizeOptions?: number[];
	totalItems?: number;
}

export interface TableEmptyConfig {
	title?: string;
	description?: string;
	action?: ReactNode;
}

/**
 * Свойства `Table`.
 */
export interface TableProps<T> extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	columns: Column<T>[];
	data: T[];
	stickyHeader?: boolean;
	rowKey: (row: T) => string | number;
	selectedKeys?: Set<string | number>;
	onSelectionChange?: (keys: Set<string | number>) => void;
	/** Плотность строк. @default 'default' */
	density?: Density;
	/** Внешняя рамка таблицы. @default 'bordered' */
	variant?: TableVariant;
	/**
	 * Контролируемая сортировка (серверная).
	 * Без `onSortChange` — клиентская сортировка.
	 */
	sortKey?: string | null;
	sortDirection?: TableSortDirection;
	onSortChange?: (key: string, direction: TableSortDirection) => void;
	/** Раскрытые строки */
	expandedKeys?: Set<string | number>;
	onExpandedChange?: (keys: Set<string | number>) => void;
	/** Контент раскрытой строки */
	renderExpandedRow?: (row: T) => React.ReactNode;
	/** Меню действий строки (⋯) */
	rowActions?: (row: T) => ActionListItem[];
	rowActionsLabel?: string;
	toolbar?: ReactNode;
	loading?: boolean;
	/** Количество строк скелетона. @default 5 */
	loadingRows?: number;
	empty?: ReactNode | TableEmptyConfig;
	footer?: TablePagination;
	/**
	 * Окно строк в общем `<tbody>` (sticky `thead` сохраняется).
	 * Хук из `altum/hooks`. Без пропа рендерятся все строки.
	 */
	useVirtualizer?: UseVirtualizerHook;
	/**
	 * Оценка высоты строки (px), пока строка не измерена.
	 * @default 49
	 */
	estimateRowSize?: number;
	/** Корень таблицы. */
	rootRef?: Ref<HTMLDivElement>;
}

export interface TableViewProps<T> extends Omit<ComponentPropsWithoutRef<'table'>, 'children'> {
	data: T[];
	stickyHeader?: boolean;
	rowKey: (row: T) => string | number;
	selectedKeys?: Set<string | number>;
	onSelectionChange?: (keys: Set<string | number>) => void;
	density?: Density;
	sortKey?: string | null;
	sortDirection?: TableSortDirection;
	onSortChange?: (key: string, direction: TableSortDirection) => void;
	expandedKeys?: Set<string | number>;
	onExpandedChange?: (keys: Set<string | number>) => void;
	renderExpandedRow?: (row: T) => React.ReactNode;
	effectiveColumns: Column<T>[];
	/** Окно строк в общем `<tbody>`. Хук из `altum/hooks`. */
	useVirtualizer?: UseVirtualizerHook;
	/** Оценка высоты строки для виртуализации. @default 49 */
	estimateRowSize?: number;
	/** Элемент `<table>`. */
	tableRef?: Ref<HTMLTableElement>;
}

export interface TableRowActionsProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	items: ActionListItem[];
	/** Узел панели меню действий. */
	rootRef?: Ref<HTMLDivElement>;
}

export interface TableRowComponentProps<T> {
	row: T;
	rowKey: string | number;
	columns: Column<T>[];
	canExpand: boolean;
	isExpanded: boolean;
	isRowSelected: boolean;
	onSelectionChange?: (keys: Set<string | number>) => void;
	selectSticky?: boolean;
	controlSticky?: boolean;
	stickyLeftEdgeKeyId?: string;
	colCount: number;
	renderExpandedRow?: (row: T) => React.ReactNode;
	rowRef?: Ref<HTMLTableRowElement>;
	expandedRowRef?: Ref<HTMLTableRowElement>;
	t: (key: string, params?: Record<string, string | number>) => string;
}
