import {
	useCallback,
	useMemo,
	useRef,
	type FormEvent,
	type MouseEvent,
	type ReactNode,
	type RefObject,
} from 'react';
import styles from './Table.module.css';
import scroll from '../../styles/scrollable.module.css';
import visuallyHidden from '../../styles/visuallyHidden.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import focusRing from '../../styles/focusRing.module.css';
import {cn} from '../../core/utils/cn';
import {mapVirtualRange} from '../../core/utils/virtualRange';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {toggleSet} from '../../core/utils/toggleSet';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {useScrollEdges} from '../../hooks/useScrollEdges';
import type {UseVirtualizerHook} from '../../hooks/useVirtualizer';
import {useLocale} from '../../locales/localeContext';
import {Checkbox} from '../Checkbox/Checkbox';
import {TableRow} from './TableRow';
import {
	syncResizeHandleWidth,
	useTableColumnResize,
	useTableSelection,
	useTableSort,
} from './Table.hooks';
import type {TableViewProps} from './Table.types';
import {
	columnColStyle,
	declaredColWidth,
	stickyAttrs,
	TABLE_CONTROL_COL_PX,
	tableColCellStyle,
	tableColLeftVar,
	tableControlStickyStyle,
	tableGeometry,
	tableMinWidth,
} from './Table.utils';
import {commonRu as ru_common} from '../../locales/domains/common';
import {tableRu as ru_table} from '../../locales/domains/data';

const localeFallback = {
	common: ru_common,
	table: ru_table,
};

const DEFAULT_ESTIMATE_ROW = 49;
const CONTROL_COL_STYLE = {
	width: TABLE_CONTROL_COL_PX,
	minWidth: TABLE_CONTROL_COL_PX,
};

/**
 * Разметка `<table>`: сортировка, выбор, expand, sticky columns, density и resize.
 */
type VirtualRowRef = (node: HTMLTableRowElement | null) => void;

interface VirtualRowRefs {
	rowRef: VirtualRowRef;
	expandedRowRef: VirtualRowRef;
}

interface VirtualTableBodyProps<T> {
	useVirtualizer: UseVirtualizerHook;
	items: T[];
	estimateSize: number;
	frameRef: RefObject<HTMLDivElement | null>;
	colCount: number;
	renderRow: (row: T, refs: VirtualRowRefs) => ReactNode;
	onClick: (event: MouseEvent<HTMLElement>) => void;
	onChange: (event: FormEvent<HTMLElement>) => void;
}

function VirtualTableBody<T extends object>({
	useVirtualizer,
	items,
	estimateSize,
	frameRef,
	colCount,
	renderRow,
	onClick,
	onChange,
}: VirtualTableBodyProps<T>) {
	const bodyRef = useRef<HTMLTableSectionElement>(null);
	const {range, startOffset, endOffset, getItemRef} = useVirtualizer({
		count: items.length,
		estimateSize,
		scrollElement: frameRef,
		listElement: bodyRef,
	});
	const rows: ReactNode[] = mapVirtualRange(range, items, (item, index) => renderRow(item, {
		rowRef: getItemRef(index),
		expandedRowRef: getItemRef(index, 'expanded'),
	}));

	return (
		<tbody
			ref={bodyRef}
			onClick={onClick}
			onChange={onChange}
		>
			<tr
				aria-hidden
				className={styles.virtualSpacer}
				style={{height: startOffset}}
			>
				<td colSpan={colCount} />
			</tr>
			{rows}
			<tr
				aria-hidden
				className={styles.virtualSpacer}
				style={{height: endOffset}}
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
	useVirtualizer,
	estimateRowSize = DEFAULT_ESTIMATE_ROW,
	className,
	style,
	'aria-label': ariaLabel,
	tableRef,
	...rest
}: TableViewProps<T>) {
	const {t} = useLocale(localeFallback);
	const scrollHintId = useFallbackId(undefined, 'scroll-hint');
	const frameRef = useRef<HTMLDivElement>(null);
	const [innerTableRef, composedTableRef] = useJoinedRef(tableRef);
	const {sortKey, sortDirection, handleSort, sortedData} = useTableSort({
		data,
		sortKey: controlledSortKey,
		sortDirection: controlledSortDirection,
		onSortChange,
	});
	const [expandedKeys, setExpandedKeys] = useControlledStateWithCallback(
		controlledExpanded,
		new Set<string | number>(),
		onExpandedChange,
	);
	const canExpand = !!renderExpandedRow;
	const {isAllSelected, isSomeSelected, handleSelectAll, handleSelectRow} = useTableSelection({
		data,
		rowKey,
		selectedKeys,
		onSelectionChange,
	});

	const toggleExpand = (key: string | number) => {
		setExpandedKeys(toggleSet(expandedKeys, key));
	};

	const {stickyStyle, stickyLeftEdgeKeyId} = useMemo(
		() => tableGeometry(columns, canExpand, onSelectionChange != null),
		[canExpand, columns, onSelectionChange],
	);
	const alignedColumns = useMemo(() => columns.map((col) => {
		if (col.align) return col;
		const key = String(col.key);
		let seen = false;
		for (const row of data) {
			const value = (row as Record<string, unknown>)[key];
			if (value == null) continue;
			if (typeof value !== 'number') return col;
			seen = true;
		}
		return seen ? {
			...col,
			align: 'end' as const
		} : col;
	}), [columns, data]);
	const controlSticky = stickyLeftEdgeKeyId != null;

	const syncStickyLeft = useCallback((host: HTMLElement) => {
		let left = 0;
		const setOffset = (name: string, value: number) => {
			const next = `${value}px`;
			if (host.style.getPropertyValue(name) !== next) host.style.setProperty(name, next);
		};
		host.querySelectorAll<HTMLElement>(`thead th.${CSS.escape(styles.controlCol)}`).forEach((cell, index) => {
			const width = cell.getBoundingClientRect().width;
			const measured = width > 0 ? width : TABLE_CONTROL_COL_PX;
			if (canExpand && index === 0) {
				setOffset('--altum-table-control-select-left', measured);
			}
			left += measured;
		});
		if (!canExpand) host.style.removeProperty('--altum-table-control-select-left');
		columns.forEach((col, index) => {
			if (col.sticky !== 'left') return;
			const key = String(col.key);
			const selector = `[data-col="${CSS.escape(key)}"]`;
			setOffset(tableColLeftVar(index), left);
			const column = host.querySelector<HTMLTableColElement>(`col${selector}`);
			const cell = host.querySelector<HTMLElement>(`th${selector}`);
			const measured = column?.getBoundingClientRect().width || cell?.getBoundingClientRect().width;
			left += measured != null && measured > 0
				? measured
				: declaredColWidth(col.width, col.minWidth);
		});
	}, [canExpand, columns]);

	const syncTableLayout = useCallback(() => {
		const host = innerTableRef.current;
		if (!host) return;
		if (controlSticky) syncStickyLeft(host);
		host.querySelectorAll<HTMLElement>('[data-resize-key]').forEach(syncResizeHandleWidth);
	}, [controlSticky, innerTableRef, syncStickyLeft]);
	const scrollEdges = useScrollEdges(frameRef, innerTableRef, syncTableLayout);

	const {resizedColWidthsRef, handleResizePointerDown, onResizeKeyDown} = useTableColumnResize({
		columns,
		innerTableRef,
		controlSticky,
		syncStickyLeft,
	});

	const onHeadClick = (event: MouseEvent<HTMLTableSectionElement>) => {
		const button = (event.target as HTMLElement).closest<HTMLElement>('button[data-sort-key]');
		if (!button || !event.currentTarget.contains(button)) return;
		const key = button.getAttribute('data-sort-key');
		if (key) handleSort(key);
	};

	const colCount = columns.length
		+ (onSelectionChange ? 1 : 0)
		+ (canExpand ? 1 : 0);

	const renderColGroup = () => (
		<colgroup>
			{canExpand && <col style={CONTROL_COL_STYLE} />}
			{onSelectionChange && <col style={CONTROL_COL_STYLE} />}
			{columns.map((col) => {
				const key = String(col.key);
				return (
					<col
						key={key}
						data-col={key}
						style={columnColStyle(
							col.width,
							col.minWidth,
							resizedColWidthsRef.current.get(key),
						)}
					/>
				);
			})}
		</colgroup>
	);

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

	const renderRow = (
		row: T,
		virtualRefs?: VirtualRowRefs,
	) => {
		const rKey = rowKey(row);
		return (
			<TableRow
				key={rKey}
				row={row}
				rowKey={rKey}
				columns={alignedColumns}
				canExpand={canExpand}
				isExpanded={expandedKeys.has(rKey)}
				isRowSelected={selectedKeys?.has(rKey) ?? false}
				onSelectionChange={onSelectionChange}
				controlSticky={controlSticky}
				selectSticky={canExpand && controlSticky}
				stickyLeftEdgeKeyId={stickyLeftEdgeKeyId}
				colCount={colCount}
				renderExpandedRow={renderExpandedRow}
				rowRef={virtualRefs?.rowRef}
				expandedRowRef={virtualRefs?.expandedRowRef}
				t={t}
			/>
		);
	};

	const head = (
		<thead onClick={onHeadClick} onKeyDown={onResizeKeyDown}>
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
						style={controlSticky && canExpand ? tableControlStickyStyle() : undefined}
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
				{alignedColumns.map((col, index) => {
					const key = String(col.key);
					const isColSorted = sortKey === key;
					const isLeftEdge = key === stickyLeftEdgeKeyId;

					return (
						<th
							key={key}
							data-col={key}
							data-align={col.align}
							scope='col'
							data-sortable={col.sortable ? '' : undefined}
							{...stickyAttrs(
								col.sticky,
								col.sticky === 'left' ? isLeftEdge : col.sticky === 'right',
							)}
							style={tableColCellStyle(index, col.sticky)}
							aria-sort={
								col.sortable && isColSorted
									? sortDirection === 'asc' ? 'ascending' : 'descending'
									: col.sortable ? 'none' : undefined
							}
						>
							{col.sortable ? (
								<button
									type='button'
									className={cn(unstyled.control, focusRing.inset, styles.sortButton)}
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
									aria-valuemin={col.minWidth ?? 60}
									aria-valuenow={Math.round(declaredColWidth(col.width, col.minWidth))}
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
	const minTableWidth = tableMinWidth(
		columns,
		canExpand,
		onSelectionChange != null,
		resizedColWidthsRef.current,
	);
	const tableDataAttrs = {
		'data-density': density === 'compact' ? 'compact' as const : undefined,
		'data-sticky-header': stickyHeader ? '' : undefined,
	};

	return (
		<div className={styles.view}>
			{scrollEdges.overflow && (
				<span
					id={scrollHintId}
					className={cn(visuallyHidden.root, styles.scrollHint)}
				>
					<span aria-hidden>
						↔
					</span>
					{t('table.scrollHint')}
				</span>
			)}
			<div
				ref={frameRef}
				className={cn(scroll.area, focusRing.outerDouble, styles.frame, className)}
				data-overflow={scrollEdges.overflow ? '' : undefined}
				data-scrolled-left={scrollEdges.start ? '' : undefined}
				data-scrolled-right={scrollEdges.end ? '' : undefined}
				role={scrollEdges.overflow ? 'region' : undefined}
				aria-label={scrollEdges.overflow ? ariaLabel || t('table.scrollRegion') : undefined}
				aria-describedby={scrollEdges.overflow ? scrollHintId : undefined}
				tabIndex={scrollEdges.overflow ? 0 : undefined}
			>
				<table
					ref={composedTableRef}
					className={tableClass}
					aria-label={ariaLabel}
					{...tableDataAttrs}
					{...rest}
					style={{
						...stickyStyle,
						...style,
						minWidth: style?.minWidth ?? minTableWidth,
					}}
				>
					{renderColGroup()}
					{head}
					{useVirtualizer ? (
						<VirtualTableBody
							useVirtualizer={useVirtualizer}
							items={sortedData}
							estimateSize={estimateRowSize}
							frameRef={frameRef}
							colCount={colCount}
							renderRow={renderRow}
							onClick={onBodyClick}
							onChange={onBodyChange}
						/>
					) : (
						<tbody
							onClick={onBodyClick}
							onChange={onBodyChange}
						>
							{sortedData.map((row) => renderRow(row))}
						</tbody>
					)}
				</table>
			</div>
		</div>
	);
}
