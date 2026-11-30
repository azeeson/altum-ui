import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
	useTransition,
	type FormEvent,
	type MouseEvent,
	type PointerEvent,
	type ReactNode,
	type RefObject,
} from 'react';
import styles from './Table.module.css';
import scroll from '../../styles/scrollable.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import {cn} from '../../core/utils/cn';
import {uRef} from '../../core/utils/bundle';
import {beginPointerDrag} from '../../core/utils/dom';
import {toggleSet} from '../../core/utils/toggleSet';
import {useControlledState, useControlledStateWithCallback} from '../../hooks/useControlledState';
import {useLocale} from '../../locales/localeContext';
import {Checkbox} from '../Checkbox/Checkbox';
import type {MountRange} from '../VirtualList/VirtualList.types';
import {
	DEFAULT_OVERSCAN,
	EMPTY_RANGE,
	VirtualizerEngine,
	buildOffsets,
	resolveEstimate,
} from '../VirtualList/VirtualList.utils';
import {TableRow} from './TableRow';
import type {TableSortDirection, TableViewProps} from './Table.types';
import {
	declaredColWidth,
	stickyAttrs,
	tableColCellStyle,
	tableColLeftVar,
	tableControlStickyStyle,
	tableGeometry,
} from './Table.utils';
import {ruSlice as ru_common} from '../../locales/slices/common.ru';
import {ruSlice as ru_table} from '../../locales/slices/table.ru';

const localeFallback = {
	common: ru_common,
	table: ru_table,
};

const DEFAULT_ESTIMATE_ROW = 49;
const CONTROL_COL_STYLE = {
	width: 40,
	minWidth: 40,
};

/**
 * Разметка `<table>`: сортировка, выбор, expand, sticky columns, density и resize.
 */
function getSortValue(row: object, key: string): unknown {
	return (row as Record<string, unknown>)[key];
}

interface SortState {
	key: string | null;
	direction: TableSortDirection;
}

type VirtualRowRef = (node: HTMLTableRowElement | null) => void;
type VirtualRowPart = 'row' | 'expanded';

interface VirtualRowRefs {
	rowRef: VirtualRowRef;
	expandedRowRef: VirtualRowRef;
}

interface VirtualRowNodes {
	row: HTMLTableRowElement | null;
	expanded: HTMLTableRowElement | null;
}

interface VirtualTableBodyProps<T> {
	items: T[];
	estimateSize: number;
	frameRef: RefObject<HTMLDivElement>;
	colCount: number;
	renderRow: (row: T, refs: VirtualRowRefs) => ReactNode;
	onClick: (event: MouseEvent<HTMLElement>) => void;
	onChange: (event: FormEvent<HTMLElement>) => void;
}

function VirtualTableBody<T extends object>({
	items,
	estimateSize,
	frameRef,
	colCount,
	renderRow,
	onClick,
	onChange,
}: VirtualTableBodyProps<T>) {
	const bodyRef = useRef<HTMLTableSectionElement>(null);
	const observerRef = useRef<ResizeObserver | null>(null);
	const itemNodesRef = useRef(new Map<number, VirtualRowNodes>());
	const itemIndicesRef = useRef(new WeakMap<Element, number>());
	const itemRefCallbacksRef = useRef<Record<VirtualRowPart, Map<number, VirtualRowRef>>>({
		row: new Map(),
		expanded: new Map(),
	});
	const [measureVersion, setMeasureVersion] = useState(0);
	const [range, setRange] = useState<MountRange>(EMPTY_RANGE);
	const [, startTransition] = useTransition();
	const engineRef = useRef<VirtualizerEngine | null>(null);
	const count = items.length;

	const offsets = useMemo(
		() => buildOffsets(
			count,
			(index) => engineRef.current?.getItemSize(index, estimateSize)
				?? resolveEstimate(estimateSize, index),
			0,
		),
		// measureVersion форсирует пересчёт после ResizeObserver.
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[count, estimateSize, measureVersion],
	);

	if (!engineRef.current) {
		engineRef.current = new VirtualizerEngine({
			offsets,
			estimateSize,
			overscan: DEFAULT_OVERSCAN,
			external: true,
			windowScroll: false,
			scrollElement: frameRef,
			metricsMode: false,
			scrollMetrics: undefined,
			scrollMetricsStore: undefined,
			onScroll: undefined,
			onRangeChange: undefined,
			onRangeChangeOptions: undefined,
			getRoot: () => bodyRef.current,
			setRange: (next, transition) => {
				if (transition) startTransition(() => setRange(next));
				else setRange(next);
			},
			onMeasure: () => setMeasureVersion((value) => value + 1),
		});
	}
	const engine = engineRef.current;

	const measureItem = useCallback((index: number) => {
		const nodes = itemNodesRef.current.get(index);
		if (!nodes?.row) return;
		const size = nodes.row.offsetHeight + (nodes.expanded?.offsetHeight ?? 0);
		if (size > 0) engine.measure(index, size);
	}, [engine]);

	const getObserver = useCallback(() => {
		if (typeof ResizeObserver === 'undefined') return null;
		if (!observerRef.current) {
			observerRef.current = new ResizeObserver((entries) => {
				const indices = new Set<number>();
				entries.forEach((entry) => {
					const index = itemIndicesRef.current.get(entry.target);
					if (index === undefined) return;
					const nodes = itemNodesRef.current.get(index);
					if (nodes?.row !== entry.target && nodes?.expanded !== entry.target) return;
					indices.add(index);
				});
				indices.forEach(measureItem);
			});
		}
		return observerRef.current;
	}, [measureItem]);

	const setItemNode = useCallback((
		index: number,
		part: VirtualRowPart,
		node: HTMLTableRowElement | null,
	) => {
		const nodes = itemNodesRef.current.get(index) ?? {
			row: null,
			expanded: null,
		};
		const prev = nodes[part];
		if (prev === node) return;
		if (prev) {
			observerRef.current?.unobserve(prev);
			itemIndicesRef.current.delete(prev);
		}
		nodes[part] = node;
		if (!nodes.row && !nodes.expanded) itemNodesRef.current.delete(index);
		else itemNodesRef.current.set(index, nodes);
		if (node) {
			itemIndicesRef.current.set(node, index);
			getObserver()?.observe(node);
		}
	}, [getObserver]);

	const getItemRef = useCallback((index: number, part: VirtualRowPart) => {
		const callbacks = itemRefCallbacksRef.current[part];
		let callback = callbacks.get(index);
		if (!callback) {
			callback = (node) => setItemNode(index, part, node);
			callbacks.set(index, callback);
		}
		return callback;
	}, [setItemNode]);

	useLayoutEffect(() => {
		engine.update({
			offsets,
			estimateSize,
			scrollElement: frameRef,
		});
	});

	useLayoutEffect(() => {
		(['row', 'expanded'] as const).forEach((part) => {
			itemRefCallbacksRef.current[part].forEach((_, index) => {
				if (index < range.start || index > range.end) {
					itemRefCallbacksRef.current[part].delete(index);
				}
			});
		});
	}, [range]);

	useLayoutEffect(() => {
		const observer = getObserver();
		itemNodesRef.current.forEach((nodes, index) => {
			if (nodes.row) observer?.observe(nodes.row);
			if (nodes.expanded) observer?.observe(nodes.expanded);
			measureItem(index);
		});
	});

	useLayoutEffect(() => {
		engine.refresh(false);
	}, [engine, offsets]);

	useLayoutEffect(() => {
		engine.correctScroll();
	}, [engine, measureVersion, offsets.total]);

	useEffect(() => engine.listen(), [engine, frameRef]);
	useEffect(() => () => observerRef.current?.disconnect(), []);

	const rows: ReactNode[] = [];
	const hasRows = range.end >= range.start && range.start < count;
	const end = Math.min(range.end, count - 1);
	if (hasRows) {
		for (let index = range.start; index <= end; index += 1) {
			const item = items[index];
			if (item === undefined) continue;
			rows.push(renderRow(item, {
				rowRef: getItemRef(index, 'row'),
				expandedRowRef: getItemRef(index, 'expanded'),
			}));
		}
	}

	const topSpace = hasRows ? offsets.list[range.start] ?? 0 : 0;
	const bottomSpace = hasRows
		? Math.max(0, offsets.total - ((offsets.list[end] ?? 0) + engine.getItemSize(end, estimateSize)))
		: 0;

	return (
		<tbody
			ref={bodyRef}
			onClick={onClick}
			onChange={onChange}
		>
			<tr
				aria-hidden
				className={styles.virtualSpacer}
				style={{height: topSpace}}
			>
				<td colSpan={colCount} />
			</tr>
			{rows}
			<tr
				aria-hidden
				className={styles.virtualSpacer}
				style={{height: bottomSpace}}
			>
				<td colSpan={colCount} />
			</tr>
		</tbody>
	);
}

export function TableView<T extends object>({
	effectiveColumns: columns,
	data,
	stickyHeader = false,
	rowKey,
	selectedKeys,
	onSelectionChange,
	density = 'default',
	sortKey: controlledSortKey,
	sortDirection: controlledSortDirection,
	onSortChange,
	expandedKeys: controlledExpanded,
	onExpandedChange,
	renderExpandedRow,
	virtualized = false,
	estimateRowSize = DEFAULT_ESTIMATE_ROW,
	className,
	'aria-label': ariaLabel,
	tableRef,
	...rest
}: TableViewProps<T>) {
	const {t} = useLocale(localeFallback);
	const frameRef = useRef<HTMLDivElement>(null);
	const innerTableRef = useRef<HTMLTableElement>(null);
	const composedTableRef = useMemo(() => uRef(tableRef, innerTableRef), [tableRef]);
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
	const [expandedKeys, setExpandedKeys] = useControlledStateWithCallback(
		controlledExpanded,
		new Set<string | number>(),
		onExpandedChange,
	);
	const resizeDisposeRef = useRef<(() => void) | null>(null);
	const resizedColWidthsRef = useRef(new Map<string, number>());
	useEffect(() => () => resizeDisposeRef.current?.(), []);

	const {key: sortKey, direction: sortDirection} = sort;
	const canExpand = !!renderExpandedRow;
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

	const isAllSelected = selectedKeys && data.length > 0 && selectedKeys.size === data.length;
	const isSomeSelected = Boolean(
		selectedKeys && selectedKeys.size > 0 && !isAllSelected,
	);

	const handleSelectAll = () => {
		if (!onSelectionChange) return;
		if (isAllSelected) {
			onSelectionChange(new Set());
		} else {
			onSelectionChange(new Set(data.map(rowKey)));
		}
	};

	const handleSelectRow = (key: string | number) => {
		if (!onSelectionChange || !selectedKeys) return;
		onSelectionChange(toggleSet(selectedKeys, key));
	};

	const toggleExpand = (key: string | number) => {
		setExpandedKeys(toggleSet(expandedKeys, key));
	};

	const {stickyLeftOffsets, stickyLeftEdgeKeyId} = useMemo(
		() => tableGeometry(columns, canExpand, onSelectionChange != null),
		[canExpand, columns, onSelectionChange],
	);
	const controlSticky = stickyLeftEdgeKeyId != null;
	const selectStickyLeft = canExpand ? 40 : 0;

	const syncStickyLeft = useCallback((host: HTMLElement) => {
		let left = 0;
		if (canExpand) left += 40;
		if (onSelectionChange) left += 40;
		columns.forEach((col) => {
			if (col.sticky !== 'left') return;
			const key = String(col.key);
			const selector = `[data-col="${CSS.escape(key)}"]`;
			host.style.setProperty(tableColLeftVar(key), `${left}px`);
			const column = host.querySelector<HTMLTableColElement>(`col${selector}`);
			const cell = host.querySelector<HTMLElement>(`th${selector}`);
			const measured = column?.getBoundingClientRect().width || cell?.getBoundingClientRect().width;
			left += measured != null && measured > 0 ? measured : declaredColWidth(col.width);
		});
	}, [canExpand, columns, onSelectionChange]);

	const handleResizePointerDown = useCallback((event: PointerEvent<HTMLElement>) => {
		const handle = event.currentTarget;
		const key = handle.dataset.resizeKey;
		if (!key) return;
		const col = columns.find((column) => String(column.key) === key);
		const currentWidth = handle.parentElement?.getBoundingClientRect().width
			?? declaredColWidth(col?.width);
		event.preventDefault();
		event.stopPropagation();
		const rawMinWidth = Number(handle.dataset.minWidth);
		const minWidth = Number.isFinite(rawMinWidth) ? rawMinWidth : 60;
		const colSelector = `col[data-col="${CSS.escape(key)}"]`;
		resizeDisposeRef.current?.();
		resizeDisposeRef.current = beginPointerDrag({
			target: handle,
			pointerId: event.pointerId,
			startX: event.clientX,
			startY: event.clientY,
			onMove: ({dx}) => {
				const host = virtualized ? frameRef.current : innerTableRef.current;
				if (!host) return;
				const nextWidth = Math.max(minWidth, currentWidth + dx);
				resizedColWidthsRef.current.set(key, nextWidth);
				host.querySelectorAll<HTMLTableColElement>(colSelector).forEach((column) => {
					column.style.width = `${nextWidth}px`;
				});
				if (controlSticky) syncStickyLeft(host);
			},
		});
	}, [
		columns,
		controlSticky,
		syncStickyLeft,
		virtualized,
	]);

	const onHeadClick = (event: MouseEvent<HTMLTableSectionElement>) => {
		const button = (event.target as HTMLElement).closest<HTMLElement>('button[data-sort-key]');
		if (!button || !event.currentTarget.contains(button)) return;
		const key = button.getAttribute('data-sort-key');
		if (key) handleSort(key);
	};

	const colCount = columns.length
		+ (onSelectionChange ? 1 : 0)
		+ (canExpand ? 1 : 0);

	const renderColGroup = useCallback(() => (
		<colgroup>
			{canExpand && <col style={CONTROL_COL_STYLE} />}
			{onSelectionChange && <col style={CONTROL_COL_STYLE} />}
			{columns.map((col) => {
				const key = String(col.key);
				return (
					<col
						key={key}
						data-col={key}
						style={{
							width: resizedColWidthsRef.current.get(key) ?? col.width,
							minWidth: col.minWidth,
						}}
					/>
				);
			})}
		</colgroup>
	), [canExpand, columns, onSelectionChange]);

	const onBodyClick = (event: MouseEvent<HTMLElement>) => {
		const action = (event.target as HTMLElement).closest<HTMLElement>('[data-row-action="expand"]');
		if (!action || !event.currentTarget.contains(action)) return;
		const key = action.closest('[data-row-key]')?.getAttribute('data-row-key');
		if (key != null) toggleExpand(key);
	};

	const onBodyChange = (event: FormEvent<HTMLElement>) => {
		const target = event.target as HTMLInputElement;
		if (target.type !== 'checkbox') return;
		const key = target.closest('[data-row-key]')?.getAttribute('data-row-key');
		if (key != null) handleSelectRow(key);
	};

	const renderRow = useCallback((row: T, virtualRefs?: VirtualRowRefs) => {
		const rKey = rowKey(row);
		return (
			<TableRow
				key={rKey}
				row={row}
				rowKey={rKey}
				columns={columns}
				canExpand={canExpand}
				isExpanded={expandedKeys.has(rKey)}
				isRowSelected={selectedKeys?.has(rKey) ?? false}
				onSelectionChange={onSelectionChange}
				stickyLeftOffsets={stickyLeftOffsets}
				controlSticky={controlSticky}
				selectStickyLeft={selectStickyLeft}
				stickyLeftEdgeKeyId={stickyLeftEdgeKeyId}
				colCount={colCount}
				renderExpandedRow={renderExpandedRow}
				rowRef={virtualRefs?.rowRef}
				expandedRowRef={virtualRefs?.expandedRowRef}
				t={t}
			/>
		);
	}, [
		canExpand,
		colCount,
		columns,
		controlSticky,
		expandedKeys,
		onSelectionChange,
		renderExpandedRow,
		rowKey,
		selectStickyLeft,
		selectedKeys,
		stickyLeftEdgeKeyId,
		stickyLeftOffsets,
		t,
	]);

	const head = (
		<thead onClick={onHeadClick}>
			<tr>
				{canExpand && (
					<th
						scope='col'
						className={styles.controlCol}
						{...stickyAttrs(controlSticky ? 'left' : undefined, false)}
						aria-label={t('table.expandColumn')}
					/>
				)}
				{onSelectionChange && (
					<th
						scope='col'
						className={styles.controlCol}
						{...stickyAttrs(controlSticky ? 'left' : undefined, false)}
						style={controlSticky ? tableControlStickyStyle(selectStickyLeft) : undefined}
					>
						<Checkbox
							size='sm'
							labelVisibility='hidden'
							checked={isAllSelected || false}
							indeterminate={isSomeSelected}
							aria-label={t('table.selectAll')}
							onChange={handleSelectAll}
						/>
					</th>
				)}
				{columns.map((col) => {
					const key = String(col.key);
					const isColSorted = sortKey === key;
					const isLeftEdge = key === stickyLeftEdgeKeyId;

					return (
						<th
							key={key}
							data-col={key}
							scope='col'
							data-sortable={col.sortable ? '' : undefined}
							{...stickyAttrs(
								col.sticky,
								col.sticky === 'left' ? isLeftEdge : col.sticky === 'right',
							)}
							style={tableColCellStyle(key, {
								sticky: col.sticky,
								stickyLeft: stickyLeftOffsets[key] ?? 0,
							})}
							aria-sort={
								col.sortable && isColSorted
									? sortDirection === 'asc' ? 'ascending' : 'descending'
									: col.sortable ? 'none' : undefined
							}
						>
							{col.sortable ? (
								<button
									type='button'
									className={cn(unstyled.control, styles.sortButton)}
									data-sort-key={key}
								>
									<span>
										{col.header}
									</span>
									{isColSorted && (
										<span aria-hidden>
											{sortDirection === 'asc' ? '▲' : '▼'}
										</span>
									)}
								</button>
							) : (
								<span className={styles.headerText}>
									{col.header}
								</span>
							)}
							{col.resizable && (
								<span
									className={styles.resizeHandle}
									role='separator'
									tabIndex={0}
									aria-orientation='vertical'
									aria-label={t('table.resizeColumn', {header: col.header})}
									data-resize-key={key}
									data-min-width={col.minWidth ?? 60}
									onPointerDown={handleResizePointerDown}
								/>
							)}
						</th>
					);
				})}
			</tr>
		</thead>
	);

	const tableClass = styles.table;
	const tableDataAttrs = {
		'data-density': density === 'compact' ? 'compact' as const : undefined,
		'data-sticky-header': stickyHeader ? '' : undefined,
	};

	if (virtualized) {
		return (
			<div
				ref={frameRef}
				className={cn(scroll.area, styles.frame, className)}
			>
				<table
					ref={composedTableRef}
					className={tableClass}
					aria-label={ariaLabel}
					{...tableDataAttrs}
					{...rest}
				>
					{renderColGroup()}
					{head}
					<VirtualTableBody
						items={sortedData}
						estimateSize={estimateRowSize}
						frameRef={frameRef}
						colCount={colCount}
						renderRow={renderRow}
						onClick={onBodyClick}
						onChange={onBodyChange}
					/>
				</table>
			</div>
		);
	}

	return (
		<div className={cn(scroll.area, styles.frame, className)}>
			<table
				ref={composedTableRef}
				className={tableClass}
				aria-label={ariaLabel}
				{...tableDataAttrs}
				{...rest}
			>
				{renderColGroup()}
				{head}
				<tbody
					onClick={onBodyClick}
					onChange={onBodyChange}
				>
					{sortedData.map((row) => renderRow(row))}
				</tbody>
			</table>
		</div>
	);
}
