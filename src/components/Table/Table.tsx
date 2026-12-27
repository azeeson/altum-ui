import type {TableEmptyConfig, TableProps} from './Table.types';
export type {
	TableSortDirection,
	TableVariant,
	Column,
	TablePagination,
	TableEmptyConfig,
	TableProps,
	TableRowActionsProps,
} from './Table.types';

import {isValidElement, useState} from 'react';
import styles from './Table.module.css';
import scroll from '../../styles/scrollable.module.css';
import focusRing from '../../styles/focusRing.module.css';
import {cn} from '../../core/utils/cn';
import {Pagination} from '../Pagination/Pagination';
import {EmptyState} from '../EmptyState/EmptyState';
import {Skeleton} from '../Skeleton/Skeleton';
import {VisuallyHidden} from '../VisuallyHidden/VisuallyHidden';
import {useLocale} from '../../locales/localeContext';
import {TableView} from './TableView';
import {TableRowActions} from './TableRowActions';
import {tableRu as ru_table} from '../../locales/domains/data';

const localeFallback = {
	table: ru_table,
};

function isEmptyConfig(value: TableProps<object>['empty']): value is TableEmptyConfig {
	return value != null && typeof value === 'object' && !isValidElement(value);
}

/**
 * Таблица: `columns`, `data`, опционально `toolbar`, `loading`, `empty`, `footer`.
 * `loading` задаёт корню `aria-busy`; постоянный скрытый status сообщает о загрузке
 * и одном завершении с числом строк, но не объявляет recovery при первом монтировании.
 * `useVirtualizer` — окно строк в общем `<tbody>` (sticky thead сохраняется).
 *
 * @component
 * @example
 * <Table
 *   aria-label="Пользователи"
 *   columns={columns}
 *   data={rows}
 *   rowKey={(row) => row.id}
 *   empty={{title: 'Пользователей нет'}}
 * />
 */
export function Table<T extends object>({
	columns,
	data,
	rowKey,
	rowActions,
	rowActionsLabel,
	toolbar,
	loading = false,
	loadingRows = 5,
	empty,
	footer,
	variant = 'bordered',
	className,
	'aria-label': ariaLabel,
	stickyHeader,
	selectedKeys,
	onSelectionChange,
	density,
	sortKey,
	sortDirection,
	onSortChange,
	expandedKeys,
	onExpandedChange,
	renderExpandedRow,
	useVirtualizer,
	estimateRowSize,
	rootRef,
	...rest
}: TableProps<T>) {
	const {t} = useLocale(localeFallback);
	const isEmpty = data.length === 0;
	const [status, setStatus] = useState(() => ({
		loading,
		recovery: '',
	}));
	const completed = status.loading && !loading;
	if (status.loading !== loading) {
		setStatus({
			loading,
			recovery: completed ? t('table.recovery', {count: data.length}) : status.recovery,
		});
	}
	const statusMessage = loading ? t('table.loading') : status.recovery;
	const actionsLabel = rowActionsLabel ?? t('table.rowActions');
	const effectiveColumns = rowActions
		? [
			...columns,
			{
				key: '__actions',
				header: '',
				sticky: 'right' as const,
				render: (row: T) => (
					<TableRowActions
						items={rowActions(row)}
						aria-label={actionsLabel}
					/>
				),
			},
		]
		: columns;

	const emptyNode = empty == null
		? (
			<EmptyState
				size='sm'
				title={t('table.emptyTitle')}
			/>
		)
		: isEmptyConfig(empty)
			? (
				<EmptyState
					size='sm'
					title={empty.title ?? t('table.emptyTitle')}
					description={empty.description}
					action={empty.action}
				/>
			)
			: empty;

	const showFooter = !loading && !isEmpty && footer != null && (
		footer.totalPages > 1
		|| footer.pageSize != null
		|| footer.totalItems != null
	);

	const frame = cn(scroll.area, focusRing.outerDouble, styles.frame);
	const frameVariant = variant === 'flush' ? 'flush' : undefined;

	return (
		<div
			ref={rootRef}
			className={cn(styles.root, className)}
			aria-label={ariaLabel}
			{...rest}
			aria-busy={loading || undefined}
		>
			<VisuallyHidden
				as='div'
				role='status'
				aria-live='polite'
				aria-atomic
			>
				{statusMessage}
			</VisuallyHidden>
			{toolbar != null ? (
				<div className={styles.toolbar}>
					{toolbar}
				</div>
			) : null}
			{loading ? (
				<div className={frame} data-variant={frameVariant}>
					<Skeleton
						variant='table'
						rows={loadingRows}
						columns={isEmpty ? 2 : 5}
					/>
				</div>
			) : isEmpty ? (
				<div className={frame} data-variant={frameVariant}>
					{emptyNode}
				</div>
			) : (
				<TableView
					data={data}
					rowKey={rowKey}
					stickyHeader={stickyHeader}
					selectedKeys={selectedKeys}
					onSelectionChange={onSelectionChange}
					density={density}
					sortKey={sortKey}
					sortDirection={sortDirection}
					onSortChange={onSortChange}
					expandedKeys={expandedKeys}
					onExpandedChange={onExpandedChange}
					renderExpandedRow={renderExpandedRow}
					useVirtualizer={useVirtualizer}
					estimateRowSize={estimateRowSize}
					aria-label={ariaLabel}
					effectiveColumns={effectiveColumns}
				/>
			)}
			{showFooter && footer ? (
				<div className={styles.footer}>
					<Pagination
						page={footer.page}
						totalPages={Math.max(1, footer.totalPages)}
						onPageChange={footer.onPageChange}
						totalItems={footer.totalItems}
						pageSize={footer.pageSize}
						onPageSizeChange={footer.onPageSizeChange}
						pageSizeOptions={footer.pageSizeOptions}
					/>
				</div>
			) : null}
		</div>
	);
}
