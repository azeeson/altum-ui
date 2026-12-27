import type {Meta} from '@storybook/react';
import React, {useMemo, useState} from 'react';
import {Table, type TableProps, type TableSortDirection, type Column} from './Table';
import {Badge} from '../Badge/Badge';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {TextField} from '../TextField/TextField';
import {Card} from '../Card/Card';
import {componentParameters, story, Story} from '../../storybook/meta';
import {useVirtualizer} from '../../hooks/useVirtualizer';
import {Flex} from '../Flex';

interface UserRow {
	id: string;
	name: string;
	email: string;
	role: string;
	department: string;
	notes: string;
}

type OrderRow = {
	id: string;
	name: string;
	status: string;
	amount: number;
};

const COLUMNS = [
	{
		key: 'name',
		header: 'Имя пользователя',
		sortable: true,
		sticky: 'left' as const,
		width: 180,
	},
	{
		key: 'email',
		header: 'Электронная почта',
		sortable: true,
		width: 220,
	},
	{
		key: 'department',
		header: 'Отдел',
		sortable: true,
		width: 140,
	},
	{
		key: 'role',
		header: 'Роль',
		render: (row: UserRow) => (
			<Badge
				position='standalone'
				tone={row.role === 'Админ' ? 'brand' : 'neutral'}
				label={row.role}
			/>
		),
		width: 120,
	},
	{
		key: 'notes',
		header: 'Заметки',
		width: 280,
	},
];

const DATA: UserRow[] = [
	{
		id: '1',
		name: 'Алексей Иванов',
		email: 'alex@example.com',
		role: 'Админ',
		department: 'Инженерия',
		notes: 'Ответственный за инфраструктуру',
	},
	{
		id: '2',
		name: 'Мария Сидорова',
		email: 'maria@example.com',
		role: 'Менеджер',
		department: 'Продажи',
		notes: 'Ведёт ключевых клиентов B2B',
	},
	{
		id: '3',
		name: 'Петр Петров',
		email: 'peter@example.com',
		role: 'Пользователь',
		department: 'Поддержка',
		notes: 'Первая линия поддержки',
	},
	{
		id: '4',
		name: 'Елена Козлова',
		email: 'elena@example.com',
		role: 'Менеджер',
		department: 'Маркетинг',
		notes: 'Кампании и аналитика',
	},
	{
		id: '5',
		name: 'Дмитрий Смирнов',
		email: 'dmitry@example.com',
		role: 'Пользователь',
		department: 'Инженерия',
		notes: 'Frontend-разработчик',
	},
];

const ORDER_ROWS: OrderRow[] = Array.from({length: 23}, (_, index) => ({
	id: String(index + 1),
	name: `Заказ #${1000 + index}`,
	status: index % 3 === 0 ? 'Новый' : index % 3 === 1 ? 'В работе' : 'Закрыт',
	amount: 1200 + index * 37,
}));

const VIRTUAL_ORDER_ROWS: OrderRow[] = Array.from({length: 1_000}, (_, index) => ({
	id: `virtual-${index}`,
	name: `Заказ #${2000 + index}`,
	status: index % 3 === 0 ? 'Новый' : index % 3 === 1 ? 'В работе' : 'Закрыт',
	amount: 1200 + index * 37,
}));

const ORDER_COLUMNS: Column<OrderRow>[] = [
	{
		key: 'name',
		header: 'Заказ',
		sortable: true
	},
	{
		key: 'status',
		header: 'Статус',
		sortable: true,
		render: (row) => (
			<Badge
				position='standalone'
				tone={row.status === 'Закрыт' ? 'success' : row.status === 'В работе' ? 'warning' : 'info'}
				label={row.status}
			/>
		),
	},
	{
		key: 'amount',
		header: 'Сумма',
		sortable: true,
		render: (row) => `${row.amount} ₽`,
	},
];

interface RunRow {
	id: string;
	name: string;
	workflow: string;
	status: string;
	trigger: string;
	actor: string;
	commit: string;
	started: string;
	duration: string;
}

interface WorkflowRow {
	id: string;
	name: string;
	status: string;
	description: string;
	owner: string;
	repository: string;
	schedule: string;
	lastRun: string;
}

const RUN_ROWS: RunRow[] = [
	{
		id: 'run-4821',
		name: '#4821 · Production deploy',
		workflow: 'Release · API and worker',
		status: 'Running',
		trigger: 'Push · main',
		actor: 'Alexandra Smirnova',
		commit: 'fix: preserve retry metadata across nested workflow runs',
		started: 'Today, 14:32:18',
		duration: '12m 41s',
	},
	{
		id: 'run-4820',
		name: '#4820 · Nightly regression',
		workflow: 'Full browser regression suite',
		status: 'Failed',
		trigger: 'Schedule · nightly',
		actor: 'Automation service',
		commit: 'chore: update fixtures for activity and workflow runs',
		started: 'Today, 03:00:00',
		duration: '48m 09s',
	},
	{
		id: 'run-4819',
		name: '#4819 · Production deploy',
		workflow: 'Release · API and worker',
		status: 'Completed',
		trigger: 'Manual dispatch',
		actor: 'Mikhail Petrov',
		commit: 'feat: expose workflow execution timeline in activity',
		started: 'Yesterday, 18:14:52',
		duration: '9m 27s',
	},
];

const RUN_COLUMNS: Column<RunRow>[] = [
	{
		key: 'name',
		header: 'Run',
		width: 220,
		sticky: 'left',
	},
	{
		key: 'status',
		header: 'Status',
		width: 130,
		render: (row) => (
			<Badge
				position='standalone'
				tone={row.status === 'Failed' ? 'danger' : row.status === 'Running' ? 'warning' : 'success'}
				label={row.status}
			/>
		),
	},
	{
		key: 'workflow',
		header: 'Workflow',
		width: 240,
	},
	{
		key: 'trigger',
		header: 'Trigger',
		width: 170,
	},
	{
		key: 'actor',
		header: 'Started by',
		width: 180,
	},
	{
		key: 'commit',
		header: 'Commit message',
		width: 320,
	},
	{
		key: 'started',
		header: 'Started at',
		width: 180,
	},
	{
		key: 'duration',
		header: 'Duration',
		width: 130,
	},
];

const WORKFLOW_ROWS: WorkflowRow[] = [
	{
		id: 'workflow-release',
		name: 'Release · API and worker',
		status: 'Active',
		description: 'Build, test and deploy every production service after required checks complete',
		owner: 'Platform engineering',
		repository: 'uptik/platform-monorepository',
		schedule: 'On push to main',
		lastRun: 'Running for 12m 41s',
	},
	{
		id: 'workflow-regression',
		name: 'Full browser regression suite',
		status: 'Attention',
		description: 'Cross-browser checks for activity, workflows, billing and account management',
		owner: 'Quality engineering',
		repository: 'uptik/web-application',
		schedule: 'Every day at 03:00',
		lastRun: 'Failed 11 hours ago',
	},
	{
		id: 'workflow-sync',
		name: 'Synchronize connected repositories',
		status: 'Active',
		description: 'Refresh repository metadata and workflow definitions for every connected workspace',
		owner: 'Integrations team',
		repository: 'uptik/integrations-service',
		schedule: 'Every 15 minutes',
		lastRun: 'Completed 4 minutes ago',
	},
];

const WORKFLOW_COLUMNS: Column<WorkflowRow>[] = [
	{
		key: 'name',
		header: 'Workflow',
		width: 220,
		sticky: 'left',
	},
	{
		key: 'status',
		header: 'Status',
		width: 130,
		render: (row) => (
			<Badge
				position='standalone'
				tone={row.status === 'Attention' ? 'warning' : 'success'}
				label={row.status}
			/>
		),
	},
	{
		key: 'description',
		header: 'Description',
		width: 340,
	},
	{
		key: 'owner',
		header: 'Owner',
		width: 180,
	},
	{
		key: 'repository',
		header: 'Repository',
		width: 240,
	},
	{
		key: 'schedule',
		header: 'Schedule',
		width: 200,
	},
	{
		key: 'lastRun',
		header: 'Last run',
		width: 170,
	},
];

export default {
	title: 'altum/Components/Table',
	component: Table,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Таблица: sort, selection, loading / empty / pagination / toolbar / row actions, expandable rows, sticky columns.',
	),
	argTypes: {
		loading: {
			control: 'boolean',
			description: 'Скелетон вместо строк',
		},
		density: {
			control: {
				type: 'select',
				options: ['default', 'compact'],
			},
			description: 'Плотность строк',
		},
		stickyHeader: {
			control: 'boolean',
		},
		onSelectionChange: {
			action: 'selectionChange',
		},
		onSortChange: {
			action: 'sortChange',
		},
	},
} satisfies Meta<typeof Table>;

export const Playground: Story<TableProps<UserRow>> = {
	name: 'Playground',
	render: function PlaygroundRender() {
		const [selected, setSelected] = useState<Set<string | number>>(new Set());
		return (
			<div style={{maxWidth: '800px'}}>
				<Table
					aria-label='Пользователи'
					columns={COLUMNS.slice(0, 3)}
					data={DATA}
					rowKey={(row) => row.id}
					selectedKeys={selected}
					onSelectionChange={setSelected}
				/>
			</div>
		);
	},
	parameters: story('Интерактивная таблица с выбором строк и сортировкой.'),
};

export const WithToolbar: Story<Record<string, never>> = {
	name: 'Compositions: With toolbar',
	render: function Render() {
		const [page, setPage] = useState(1);
		const [query, setQuery] = useState('');
		const [loading, setLoading] = useState(false);
		const pageSize = 5;

		const filtered = useMemo(
			() => ORDER_ROWS.filter((row) => row.name.toLowerCase().includes(query.toLowerCase())),
			[query],
		);
		const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
		const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

		return (
			<Table
				aria-label='Заказы'
				columns={ORDER_COLUMNS}
				data={pageRows}
				rowKey={(row) => row.id}
				loading={loading}
				toolbar={(
					<>
						<TextField
							aria-label='Поиск'
							placeholder='Поиск'
							width='md'
							value={query}
							onChange={(event) => {
								setQuery(event.target.value);
								setPage(1);
							}}
						/>
						<Button
							tone='neutral'
							appearance='outline'
							size='sm'
							onClick={() => {
								setLoading(true);
								window.setTimeout(() => setLoading(false), 900);
							}}
						>
							Обновить
						</Button>
					</>
				)}
				rowActions={(row) => [
					{
						id: 'open',
						label: `Открыть ${row.name}`
					},
					{
						id: 'delete',
						label: 'Удалить',
						tone: 'danger',
					},
				]}
				empty={{
					title: 'Заказы не найдены',
					description: 'Измените фильтр или создайте заказ',
					action: (
						<Button size='sm'>
							Создать
						</Button>
					),
				}}
				footer={{
					page: Math.min(page, totalPages),
					totalPages,
					onPageChange: setPage,
				}}
			/>
		);
	},
	parameters: story('Поиск, loading, pagination, ⋯ меню (`toolbar`).'),
};

export const ClientSort: Story<TableProps<UserRow>> = {
	name: 'Variants: Client sort',
	render: () => (
		<div style={{maxWidth: 720}}>
			<Table
				columns={COLUMNS.slice(0, 3)}
				data={DATA}
				rowKey={(row) => row.id}
			/>
		</div>
	),
	parameters: story('Клиентская сортировка — клик по заголовку без `onSortChange`.'),
};

export const ServerSort: Story<TableProps<UserRow>> = {
	name: 'Compositions: Server sort',
	render: function ServerSortRender() {
		const [sortKey, setSortKey] = useState<string | null>('name');
		const [sortDirection, setSortDirection] = useState<TableSortDirection>('asc');

		return (
			<Flex
				direction='column'
				gap='sm'
				style={{maxWidth: 720}}
			>
				<Text size='sm'>
					Сортировка: 
					{' '}
					{sortKey ?? '—'}
					{' '}
					(
					{sortDirection}
					)
				</Text>
				<Table
					columns={COLUMNS.slice(0, 3)}
					data={DATA}
					rowKey={(row) => row.id}
					sortKey={sortKey}
					sortDirection={sortDirection}
					onSortChange={(key, direction) => {
						setSortKey(key);
						setSortDirection(direction);
					}}
				/>
			</Flex>
		);
	},
	parameters: story('Контролируемая сортировка — данные сортируются на сервере, таблица только отображает состояние.'),
};

export const Loading: Story<Record<string, never>> = {
	name: 'Edge cases: Loading',
	render: () => (
		<Table
			columns={ORDER_COLUMNS}
			data={[]}
			rowKey={(row) => row.id}
			loading
			loadingRows={6}
		/>
	),
	parameters: story('Скелетон-таблица при `loading`.'),
};

export const Empty: Story<Record<string, never>> = {
	name: 'Edge cases: Empty',
	render: () => (
		<Table
			columns={ORDER_COLUMNS}
			data={[]}
			rowKey={(row) => row.id}
			empty={{
				title: 'Заказов пока нет',
				description: 'Создайте первый заказ, чтобы начать работу',
				action: (
					<Button size='sm'>
						Создать заказ
					</Button>
				),
			}}
		/>
	),
	parameters: story('EmptyState при пустом `data`.'),
};

export const WithPagination: Story<Record<string, never>> = {
	name: 'Compositions: With pagination',
	render: function Render() {
		const [page, setPage] = useState(1);
		const [pageSize, setPageSize] = useState(5);
		const totalPages = Math.max(1, Math.ceil(ORDER_ROWS.length / pageSize));
		const pageRows = ORDER_ROWS.slice((page - 1) * pageSize, page * pageSize);

		return (
			<Table
				columns={ORDER_COLUMNS}
				data={pageRows}
				rowKey={(row) => row.id}
				footer={{
					page: Math.min(page, totalPages),
					totalPages,
					totalItems: ORDER_ROWS.length,
					pageSize,
					pageSizeOptions: [5, 10, 20],
					onPageChange: setPage,
					onPageSizeChange: (size) => {
						setPageSize(size);
						setPage(1);
					},
				}}
			/>
		);
	},
	parameters: story('Пагинация с выбором размера страницы и счётчиком записей.'),
};

export const RowActions: Story<Record<string, never>> = {
	name: 'Compositions: Row actions',
	render: () => (
		<Table
			columns={ORDER_COLUMNS}
			data={ORDER_ROWS.slice(0, 5)}
			rowKey={(row) => row.id}
			rowActions={(row) => [
				{
					id: 'view',
					label: `Открыть ${row.name}`
				},
				{
					id: 'duplicate',
					label: 'Дублировать'
				},
				{
					id: 'archive',
					label: 'В архив'
				},
			]}
		/>
	),
	parameters: story('Колонка ⋯ с `rowActions` (sticky справа).'),
};

export const Compact: Story<TableProps<UserRow>> = {
	name: 'Variants: Compact',
	render: () => (
		<div style={{maxWidth: 720}}>
			<Table
				columns={COLUMNS.slice(0, 4)}
				data={DATA}
				rowKey={(row) => row.id}
				density='compact'
			/>
		</div>
	),
	parameters: story('Плотные строки через `density="compact"`.'),
};

export const ExpandableRows: Story<Record<string, never>> = {
	name: 'Variants: Expandable rows',
	render: function Render() {
		const [expandedKeys, setExpandedKeys] = useState<Set<string | number>>(new Set(['1']));
		return (
			<Table
				columns={ORDER_COLUMNS}
				data={ORDER_ROWS.slice(0, 6)}
				rowKey={(row) => row.id}
				expandedKeys={expandedKeys}
				onExpandedChange={setExpandedKeys}
				renderExpandedRow={(row) => (
					<Flex direction='column' gap='sm'>
						<Text size='sm' weight='medium'>
							Детали 
							{' '}
							{row.name}
						</Text>
						<Text size='sm'>
							Статус: 
							{' '}
							{row.status}
							{' '}
							· Сумма: 
							{' '}
							{row.amount}
							{' '}
							₽
						</Text>
					</Flex>
				)}
			/>
		);
	},
	parameters: story('Раскрываемые строки через `renderExpandedRow`.'),
};

export const StickyColumns: Story<TableProps<UserRow>> = {
	name: 'Variants: Sticky columns',
	render: () => (
		<div style={{
			maxWidth: 480,
			overflow: 'auto'
		}}
		>
			<Table
				columns={COLUMNS}
				data={DATA}
				rowKey={(row) => row.id}
				stickyHeader
				density='compact'
			/>
		</div>
	),
	parameters: story('Липкий заголовок и закреплённая колонка `name` слева при горизонтальной прокрутке.'),
};

export const StickyHeader: Story<Record<string, never>> = {
	name: 'Variants: Sticky header',
	render: () => (
		<div style={{
			maxHeight: 240,
			overflow: 'auto'
		}}
		>
			<Table
				columns={ORDER_COLUMNS}
				data={ORDER_ROWS}
				rowKey={(row) => row.id}
				stickyHeader
				density='compact'
			/>
		</div>
	),
	parameters: story('Липкий заголовок при прокрутке длинного списка.'),
};

export const OverflowText: Story<TableProps<UserRow>> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 420}}>
			<Table
				aria-label='Длинные ячейки'
				columns={[
					{
						key: 'name',
						header: 'Имя',
						width: 140,
					},
					{
						key: 'notes',
						header: 'Комментарий',
						render: (row) => (
							<Text size='sm'>
								{row.notes}
								{' '}
								— дополнительное очень длинное пояснение, которое не помещается в узкую колонку
							</Text>
						),
					},
				]}
				data={DATA.slice(0, 3)}
				rowKey={(row) => row.id}
			/>
		</div>
	),
	parameters: story('Длинный текст в ячейках при ограниченной ширине таблицы.'),
};

export const ActivityRuns: Story<TableProps<RunRow>> = {
	name: 'Compositions: Activity runs',
	render: () => (
		<div style={{maxWidth: 960}}>
			<Table
				aria-label='Workflow runs'
				columns={RUN_COLUMNS}
				data={RUN_ROWS}
				rowKey={(row) => row.id}
				rowActions={(row) => [
					{
						id: 'open',
						label: `Open ${row.name}`,
					},
					{
						id: 'retry',
						label: 'Retry run',
					},
					{
						id: 'copy',
						label: 'Copy run URL',
					},
				]}
			/>
		</div>
	),
	parameters: story('Uptik-подобный `/activity?tab=runs`: длинные рабочие процессы, коммиты и sticky actions внутри реального horizontal scrollport.'),
};

export const Workflows: Story<TableProps<WorkflowRow>> = {
	name: 'Compositions: Workflows',
	render: () => (
		<div style={{maxWidth: 960}}>
			<Table
				aria-label='Workflows'
				columns={WORKFLOW_COLUMNS}
				data={WORKFLOW_ROWS}
				rowKey={(row) => row.id}
				rowActions={(row) => [
					{
						id: 'open',
						label: `Open ${row.name}`,
					},
					{
						id: 'run',
						label: 'Run workflow',
					},
					{
						id: 'disable',
						label: 'Disable workflow',
					},
				]}
			/>
		</div>
	),
	parameters: story('Uptik-подобный `/workflows`: широкие описания, репозитории и расписания без сжатия колонок или page overflow.'),
};

export const Virtualized: Story<Record<string, never>> = {
	name: 'Variants: Virtualized',
	render: () => (
		<Table
			aria-label='Большая таблица заказов'
			columns={ORDER_COLUMNS}
			data={VIRTUAL_ORDER_ROWS}
			rowKey={(row) => row.id}
			stickyHeader
			useVirtualizer={useVirtualizer}
			style={{
				display: 'grid',
				gridTemplateRows: 'minmax(0, 1fr)',
				height: 360,
			}}
		/>
	),
	parameters: story('1 000 строк в scroll-frame высотой 360px; хук передан из altum/hooks.'),
};

export const Interaction: Story<TableProps<UserRow>> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [selected, setSelected] = useState<Set<string | number>>(new Set());
		return (
			<div style={{maxWidth: 640}}>
				<Table
					aria-label='Выбор строк'
					columns={COLUMNS.slice(0, 3)}
					data={DATA.slice(0, 3)}
					rowKey={(row) => row.id}
					selectedKeys={selected}
					onSelectionChange={setSelected}
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		const checkbox = canvasElement.querySelector('tbody input[type="checkbox"]') as HTMLInputElement | null;
		checkbox?.click();
		const sort = Array.from(canvasElement.querySelectorAll('th button, th [role="button"], thead th'))
			.find((cell) => cell.textContent?.includes('Имя')) as HTMLElement | undefined;
		sort?.click();
	},
	parameters: story('Play отмечает первую строку и кликает сортировку по имени.'),
};

export const UsageExample: Story<Record<string, never>> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [page, setPage] = useState(1);
		const [query, setQuery] = useState('');
		const pageSize = 4;
		const filtered = useMemo(
			() => ORDER_ROWS.filter((row) => row.name.toLowerCase().includes(query.toLowerCase())),
			[query],
		);
		const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
		const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

		return (
			<Card>
				<Flex direction='column' gap='md'>
					<Text weight='bold'>
						Заказы
					</Text>
					<Table
						aria-label='Заказы'
						columns={ORDER_COLUMNS}
						data={pageRows}
						rowKey={(row) => row.id}
						toolbar={(
							<>
								<TextField
									aria-label='Поиск'
									placeholder='Поиск'
									width='md'
									value={query}
									onChange={(event) => {
										setQuery(event.target.value);
										setPage(1);
									}}
								/>
								<Button
									tone='neutral'
									appearance='outline'
									size='sm'
								>
									Экспорт
								</Button>
							</>
						)}
						empty={{
							title: 'Ничего не найдено',
							description: 'Измените запрос',
						}}
						footer={{
							page: Math.min(page, totalPages),
							totalPages,
							onPageChange: setPage,
							totalItems: filtered.length,
						}}
					/>
				</Flex>
			</Card>
		);
	},
	parameters: story('Таблица в карточке: поиск, пагинация и пустое состояние.'),
};
