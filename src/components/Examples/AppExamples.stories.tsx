/* eslint-disable @stylistic/indent -- Существующий отступ фикстуры Storybook сохранён для читаемого вложенного JSX. */
import type {Meta} from '@storybook/react';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {Alert} from '../Alert/Alert';
import {Avatar} from '../Avatar/Avatar';
import {Badge} from '../Badge/Badge';
import {BarChart} from '../BarChart/BarChart';
import {Button} from '../Button/Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Box} from '../Box/Box';
import {Chip} from '../Chip/Chip';
import {Card} from '../Card/Card';
import {Checkbox} from '../Checkbox/Checkbox';
import {CommandPalette} from '../CommandPalette/CommandPalette';
import {ConfirmDialog} from '../ConfirmDialog/ConfirmDialog';
import {LineChart} from '../LineChart/LineChart';
import {Menu} from '../Menu/Menu';
import {Kbd} from '../Kbd/Kbd';
import {Table} from '../Table/Table';
import type {Column} from '../Table/Table';
import {DescriptionList} from '../DescriptionList/DescriptionList';
import {DonutChart} from '../DonutChart/DonutChart';
import {Sheet} from '../Sheet/Sheet';
import {EmptyState} from '../EmptyState/EmptyState';
import {Fieldset} from '../Fieldset/Fieldset';
import {FileList} from '../FileList/FileList';
import type {FileListItemProps} from '../FileList/FileList';
import {FormMessage} from '../FormMessage/FormMessage';
import {ImageGallery} from '../ImageGallery/ImageGallery';
import {Modal} from '../Modal/Modal';
import {NotificationContainer} from '../Notification/Notification';
import type {NotificationItem} from '../Notification/Notification';
import {Progress} from '../Progress/Progress';
import {SearchField} from '../SearchField/SearchField';
import {NumberField} from '../NumberField/NumberField';
import {DateField} from '../DateField/DateField';
import {TimeField} from '../TimeField/TimeField';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {Select} from '../Select/Select';
import {Sidebar} from '../Sidebar/Sidebar';
import {Skeleton} from '../Skeleton/Skeleton';
import {Spinner} from '../Spinner/Spinner';
import {Steps} from '../Steps/Steps';
import {Switch} from '../Switch/Switch';
import {Tabs} from '../Tabs/Tabs';
import {Text} from '../Text/Text';
import {TextField} from '../TextField/TextField';
import {TextareaField} from '../TextareaField/TextareaField';
import {Timeline} from '../Timeline/Timeline';
import {Title} from '../Title/Title';
import {UploadZone} from '../UploadZone/UploadZone';
import type {ActionListGroup, ActionListItem} from '../ActionList/ActionList.types';
import {IconBell} from '../../icons/icons/IconBell';
import {IconBox} from '../../icons/icons/IconBox';
import {IconBriefcase} from '../../icons/icons/IconBriefcase';
import {IconArrowRight} from '../../icons/icons/IconArrowRight';
import {IconBrightnessMedium} from '../../icons/icons/IconBrightnessMedium';
import {IconCalendar} from '../../icons/icons/IconCalendar';
import {IconCart} from '../../icons/icons/IconCart';
import {IconChecklist} from '../../icons/icons/IconChecklist';
import {IconClockwise} from '../../icons/icons/IconClockwise';
import {IconChevronRight} from '../../icons/icons/IconChevronRight';
import {IconCutlery} from '../../icons/icons/IconCutlery';
import {IconDocument} from '../../icons/icons/IconDocument';
import {IconDownload} from '../../icons/icons/IconDownload';
import {IconFlag} from '../../icons/icons/IconFlag';
import {IconFolder} from '../../icons/icons/IconFolder';
import {IconGear} from '../../icons/icons/IconGear';
import {IconGraphBar} from '../../icons/icons/IconGraphBar';
import {IconGraphLine} from '../../icons/icons/IconGraphLine';
import {IconGraduation} from '../../icons/icons/IconGraduation';
import {IconHelp} from '../../icons/icons/IconHelp';
import {IconHome} from '../../icons/icons/IconHome';
import {IconInformation} from '../../icons/icons/IconInformation';
import {IconLocation} from '../../icons/icons/IconLocation';
import {IconLock} from '../../icons/icons/IconLock';
import {IconMail} from '../../icons/icons/IconMail';
import {IconMedical} from '../../icons/icons/IconMedical';
import {IconMonitor} from '../../icons/icons/IconMonitor';
import {IconMusic} from '../../icons/icons/IconMusic';
import {IconPhoto} from '../../icons/icons/IconPhoto';
import {IconPlus} from '../../icons/icons/IconPlus';
import {IconPreview} from '../../icons/icons/IconPreview';
import {IconPreviewOff} from '../../icons/icons/IconPreviewOff';
import {IconRetweet} from '../../icons/icons/IconRetweet';
import {IconSearch} from '../../icons/icons/IconSearch';
import {IconStar} from '../../icons/icons/IconStar';
import {IconTag} from '../../icons/icons/IconTag';
import {IconUpload} from '../../icons/icons/IconUpload';
import {IconUserGroup} from '../../icons/icons/IconUserGroup';
import {IconViewApps} from '../../icons/icons/IconViewApps';
import {IconViewList} from '../../icons/icons/IconViewList';
import {IconWallet} from '../../icons/icons/IconWallet';
import {IconArrowDown} from '../../icons/icons/IconArrowDown';
import {IconArrowLeft} from '../../icons/icons/IconArrowLeft';
import {IconBrightnessLow} from '../../icons/icons/IconBrightnessLow';
import {IconBrightnessMax} from '../../icons/icons/IconBrightnessMax';
import {IconCamera} from '../../icons/icons/IconCamera';
import {IconCheckmark} from '../../icons/icons/IconCheckmark';
import {IconChevronDown} from '../../icons/icons/IconChevronDown';
import {IconClock} from '../../icons/icons/IconClock';
import {IconCloud} from '../../icons/icons/IconCloud';
import {IconDeviceMobile} from '../../icons/icons/IconDeviceMobile';
import {IconLightbulb} from '../../icons/icons/IconLightbulb';
import {IconMediaPlay} from '../../icons/icons/IconMediaPlay';
import {IconMeter} from '../../icons/icons/IconMeter';
import {IconPencil} from '../../icons/icons/IconPencil';
import {IconPower} from '../../icons/icons/IconPower';
import {IconPulse} from '../../icons/icons/IconPulse';
import {IconWifi} from '../../icons/icons/IconWifi';
import {IconExport} from '../../icons/icons/IconExport';
import {IconReturn} from '../../icons/icons/IconReturn';
import {IconStack} from '../../icons/icons/IconStack';
import {IconSwap} from '../../icons/icons/IconSwap';
import {IconToggles} from '../../icons/icons/IconToggles';
import {IconViewListLarge} from '../../icons/icons/IconViewListLarge';
import {IconWarning} from '../../icons/icons/IconWarning';
import {IconArrowUp} from '../../icons/icons/IconArrowUp';
import {IconChevronUpDown} from '../../icons/icons/IconChevronUpDown';
import {demoImage} from '../../storybook/demoImages';
import {Story} from '../../storybook/meta';
import styles from './AppExamples.stories.module.css';
import {Flex} from '../Flex';
import {Link} from '../Link/Link';

/**
 * Без autodocs: сложные JSX-closures (таблица, Tabs content) вешают source serializer.
 */
export default {
	title: 'altum/Examples/App Examples',
	parameters: {
		layout: 'padded',
		controls: {disable: true},
		actions: {disable: true},
		docs: {
			disable: true,
			description: {
				component:
					'Полноценные демо-приложения на компонентах библиотеки: CRM-консоль, support desk, медиатека, приватные финансы и умный дом «Уют».',
			},
		},
	},
} satisfies Meta;

function DemoHeader({
	crumbs,
	title,
	description,
	actions,
	level = 3,
}: {
	crumbs?: string;
	title: React.ReactNode;
	description?: React.ReactNode;
	actions?: React.ReactNode;
	level?: 1 | 2 | 3 | 4;
}) {
	const heading = (
		<Flex direction='column' gap='sm'>
			{crumbs ? (
				<Text size='xs' color='muted'>
					{crumbs}
				</Text>
			) : null}
			<Title level={level}>
				{title}
			</Title>
			{description ? (
				<Text size='sm' color='muted'>
					{description}
				</Text>
			) : null}
		</Flex>
	);

	if (!actions) {
		return heading;
	}

	return (
		<Flex
			justify='between'
			align='start'
			gap='md'
		>
			{heading}
			{actions}
		</Flex>
	);
}

/* ---------- хелперы ---------- */

function useToasts() {
	const [toasts, setToasts] = useState<NotificationItem[]>([]);
	const push = useCallback((title: string, variant: NotificationItem['variant'] = 'info') => {
		const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
		setToasts((prev) => [
			...prev,
			{
				id,
				title,
				variant,
				duration: 2600
			}
		]);
	}, []);
	const dismiss = useCallback((id: string) => {
		setToasts((prev) => prev.filter((item) => item.id !== id));
	}, []);
	return {
		toasts,
		push,
		dismiss
	};
}

interface DemoFilterChip {
	id: string;
	label: React.ReactNode;
	active?: boolean;
}

function DemoKpiCard({
	label,
	value,
	delta,
	deltaColor = 'success',
	description,
}: {
	label: React.ReactNode;
	value: React.ReactNode;
	delta?: React.ReactNode;
	deltaColor?: 'success' | 'error' | 'muted';
	description?: React.ReactNode;
}) {
	return (
		<Card>
			<Flex direction='column' gap='sm'>
				<Text size='xs' color='muted'>
					{label}
				</Text>
				<Title level={3}>
					{value}
				</Title>
				{delta != null && (
					<Text size='sm' color={deltaColor}>
						{delta}
					</Text>
				)}
				{description != null && (
					<Text size='xs' color='muted'>
						{description}
					</Text>
				)}
			</Flex>
		</Card>
	);
}

function DemoFilterBar({
	query,
	onQueryChange,
	searchPlaceholder,
	filters = [],
	onFilterChange,
	onClear,
	end,
}: {
	query?: string;
	onQueryChange?: (query: string) => void;
	searchPlaceholder?: string;
	filters?: DemoFilterChip[];
	onFilterChange?: (id: string, active: boolean) => void;
	onClear?: () => void;
	end?: React.ReactNode;
}) {
	const hasActiveFilters = filters.some((item) => item.active);
	const canClear = onClear && (Boolean(query?.length) || hasActiveFilters);

	return (
		<Flex direction='column' gap='sm'>
			<SearchField
				label='Поиск'
				placeholder={searchPlaceholder}
				value={query ?? ''}
				width='full'
				size='sm'
				onChange={(event) => onQueryChange?.(event.target.value)}
				onClear={query ? () => onQueryChange?.('') : undefined}
			/>
			{(filters.length > 0 || canClear || end != null) && (
				<Flex justify='between' align='center'>
					{filters.length > 0 && (
						<Flex
							align='center'
							width='auto'
							gap='sm'
							wrap
						>
							{filters.map((item) => (
								<Chip
									key={item.id}
									tone={item.active ? 'brand' : 'neutral'}
									size='sm'
									selected={item.active}
									onClick={onFilterChange
										? () => onFilterChange(item.id, !item.active)
										: undefined}
								>
									{item.label}
								</Chip>
							))}
						</Flex>
					)}
					<Flex
						width='auto'
						gap='sm'
						align='center'
					>
						{canClear && (
							<Button
								type='button'
								tone='neutral'
								appearance='ghost'
								size='sm'
								onClick={onClear}
							>
								Сбросить
							</Button>
						)}
						{end}
					</Flex>
				</Flex>
			)}
		</Flex>
	);
}

type DealStatus = 'new' | 'negotiation' | 'won' | 'lost';

interface Deal {
	id: string;
	company: string;
	owner: string;
	amount: number;
	status: DealStatus;
	stage: string;
	updated: string;
}

const INITIAL_DEALS: Deal[] = [
	{
		id: 'd1',
		company: 'Nord Logistics',
		owner: 'Анна К.',
		amount: 420000,
		status: 'negotiation',
		stage: 'КП',
		updated: 'сегодня'
	},
	{
		id: 'd2',
		company: 'Atlas Soft',
		owner: 'Игорь М.',
		amount: 180000,
		status: 'new',
		stage: 'Лид',
		updated: 'вчера'
	},
	{
		id: 'd3',
		company: 'Green Farms',
		owner: 'Мария П.',
		amount: 960000,
		status: 'won',
		stage: 'Договор',
		updated: '2 дн.'
	},
	{
		id: 'd4',
		company: 'Pulse Media',
		owner: 'Анна К.',
		amount: 75000,
		status: 'lost',
		stage: 'Отказ',
		updated: '3 дн.'
	},
	{
		id: 'd5',
		company: 'Orbit Bank',
		owner: 'Олег В.',
		amount: 1250000,
		status: 'negotiation',
		stage: 'Пилот',
		updated: 'сегодня'
	},
	{
		id: 'd6',
		company: 'City Clinic',
		owner: 'Игорь М.',
		amount: 310000,
		status: 'new',
		stage: 'Демо',
		updated: '4 дн.'
	},
];

const STATUS_TAG: Record<DealStatus, {
	label: string;
	tone: 'neutral' | 'brand' | 'success' | 'warning' | 'danger'
}> = {
	new: {
		label: 'Новая',
		tone: 'neutral'
	},
	negotiation: {
		label: 'Переговоры',
		tone: 'warning'
	},
	won: {
		label: 'Выиграна',
		tone: 'success'
	},
	lost: {
		label: 'Проиграна',
		tone: 'danger'
	},
};

function formatRub(value: number) {
	return new Intl.NumberFormat('ru-RU', {
		style: 'currency',
		currency: 'RUB',
		maximumFractionDigits: 0,
	}).format(value);
}

/* ---------- 1. CRM продаж ---------- */

export const SalesCrmConsole: Story<Record<string, never>> = {
	name: 'Консоль Sales CRM',
	render: function SalesCrmConsoleRender() {
		const {toasts, push, dismiss} = useToasts();
		const [nav, setNav] = useState('dashboard');
		const [deals, setDeals] = useState(INITIAL_DEALS);
		const [query, setQuery] = useState('');
		const [filters, setFilters] = useState([
			{
				id: 'open',
				label: 'Открытые',
				active: true
			},
			{
				id: 'mine',
				label: 'Мои',
				active: false
			},
			{
				id: 'won',
				label: 'Выигранные',
				active: false
			},
		]);
		const [page, setPage] = useState(1);
		const [selected, setSelected] = useState<Deal | null>(null);
		const [createOpen, setCreateOpen] = useState(false);
		const [paletteOpen, setPaletteOpen] = useState(false);
		const [deleteOpen, setDeleteOpen] = useState(false);
		const [draft, setDraft] = useState({
			company: '',
			amount: '',
			owner: 'Анна К.'
		});

		const filtered = useMemo(() => {
			const q = query.trim().toLowerCase();
			const openOnly = filters.find((f) => f.id === 'open')?.active;
			const mineOnly = filters.find((f) => f.id === 'mine')?.active;
			const wonOnly = filters.find((f) => f.id === 'won')?.active;
			return deals.filter((deal) => {
				if (openOnly && (deal.status === 'won' || deal.status === 'lost')) return false;
				if (mineOnly && deal.owner !== 'Анна К.') return false;
				if (wonOnly && deal.status !== 'won') return false;
				if (!q) return true;
				return deal.company.toLowerCase().includes(q) || deal.owner.toLowerCase().includes(q);
			});
		}, [deals, filters, query]);

		const pageSize = 5;
		const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
		const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

		const columns: Column<Deal>[] = [
			{
				key: 'company',
				header: 'Компания',
				render: (row) => (
					<button
						type='button'
						className={styles.cellButton}
						onClick={() => setSelected(row)}
					>
						<Flex direction='column' gap='sm'>
							<strong>
								{row.company}
							</strong>
							<Text size='xs' color='muted'>
								{row.stage}
							</Text>
						</Flex>
					</button>
				),
			},
			{
				key: 'owner',
				header: 'Владелец',
				render: (row) => row.owner
			},
			{
				key: 'amount',
				header: 'Сумма',
				render: (row) => formatRub(row.amount),
			},
			{
				key: 'status',
				header: 'Статус',
				render: (row) => (
					<Badge
						position='standalone'
						size='sm'
						tone={STATUS_TAG[row.status].tone}
						label={STATUS_TAG[row.status].label}
					/>
				),
			},
			{
				key: 'updated',
				header: 'Обновлено',
				render: (row) => row.updated
			},
		];

		const pipelineSum = deals
			.filter((d) => d.status === 'new' || d.status === 'negotiation')
			.reduce((sum, d) => sum + d.amount, 0);

		const commandGroups: ActionListGroup[] = [
			{
				id: 'nav',
				label: 'Навигация'
			},
			{
				id: 'actions',
				label: 'Действия'
			},
		];
		const commandItems: ActionListItem[] = [
			{
				id: 'go-dash',
				groupId: 'nav',
				label: 'Дашборд',
				onSelect: () => { setNav('dashboard'); setPaletteOpen(false); }
			},
			{
				id: 'go-deals',
				groupId: 'nav',
				label: 'Сделки',
				onSelect: () => { setNav('deals'); setPaletteOpen(false); }
			},
			{
				id: 'go-clients',
				groupId: 'nav',
				label: 'Клиенты',
				onSelect: () => { setNav('clients'); setPaletteOpen(false); }
			},
			{
				id: 'new-deal',
				groupId: 'actions',
				label: 'Новая сделка',
				onSelect: () => { setCreateOpen(true); setPaletteOpen(false); }
			},
		];

		return (
			<div className={styles.appShell}>
				<div className={styles.sidebarSlot}>
					<Sidebar
						value={nav}
						onChangeValue={setNav}
					>
						<Sidebar.Header>
							<Sidebar.Title>
								Altum CRM
							</Sidebar.Title>
						</Sidebar.Header>
						<Sidebar.Content>
							<Sidebar.Group>
								<Sidebar.GroupLabel>
									Продажи
								</Sidebar.GroupLabel>
								<Sidebar.Item value='dashboard' icon={<IconHome size={16} />}>
									Дашборд
								</Sidebar.Item>
								<Sidebar.Item
									value='deals'
									icon={<IconBriefcase size={16} />}
									badge={deals.length}
								>
									Сделки
								</Sidebar.Item>
								<Sidebar.Item value='clients' icon={<IconUserGroup size={16} />}>
									Клиенты
								</Sidebar.Item>
							</Sidebar.Group>
							<Sidebar.Group>
								<Sidebar.GroupLabel>
									Операции
								</Sidebar.GroupLabel>
								<Sidebar.Item
									value='reports'
									icon={<IconGraphLine size={16} />}
									disabled
								>
									Отчёты
								</Sidebar.Item>
								<Sidebar.Item value='settings' icon={<IconGear size={16} />}>
									Настройки
								</Sidebar.Item>
							</Sidebar.Group>
						</Sidebar.Content>
						<Sidebar.Footer>
							<div className={styles.footerSlot}>
								<Flex
									width='auto'
									gap='sm'
									align='center'
								>
									<Avatar name='Анна К.' size={28} />
									<Flex direction='column' gap='none'>
										<Text size='sm'>
											Анна К.
										</Text>
										<Text size='xs' color='muted'>
											Лид продаж
										</Text>
									</Flex>
								</Flex>
							</div>
						</Sidebar.Footer>
					</Sidebar>
				</div>

				<div className={styles.main}>
					<div className={styles.pageChrome}>
						<DemoHeader
							crumbs={`CRM / ${nav === 'dashboard' ? 'Дашборд' : nav === 'deals' ? 'Сделки' : 'Раздел'}`}
							title={nav === 'dashboard' ? 'Дашборд продаж' : nav === 'deals' ? 'Сделки' : nav === 'clients' ? 'Клиенты' : 'Настройки'}
							description='Sidebar + карточки KPI + Table + SearchField/Chip + Modal/Sheet + CommandPalette'
							actions={(
								<Flex
									align='center'
									width='auto'
									gap='sm'
								>
									<ButtonIcon
										tone='neutral'
										appearance='ghost'
										aria-label='Команды'
										icon={<IconSearch size={18} />}
										onClick={() => setPaletteOpen(true)}
									/>
									<ButtonIcon
										tone='neutral'
										appearance='ghost'
										aria-label='Уведомления'
										icon={<IconBell size={18} />}
									/>
									<Button
										
										size='sm'
										prefix={<IconPlus size={16} />}
										onClick={() => setCreateOpen(true)}
									>
										Сделка
									</Button>
								</Flex>
							)}
						/>
					</div>

					<div className={styles.content}>
						{nav === 'dashboard' && (
							<>
								<Alert
									
									size='sm'
									title='Квартал Q3'
								>
									Воронка
									{' '}
									{formatRub(pipelineSum)}
									{' '}
									· цели обновлены по региону «Центр».
								</Alert>
								<div className={styles.metrics}>
									<DemoKpiCard
										label='Выручка'
										value='₽2.4M'
										delta='+12%'
										description='30 дней'
									/>
									<DemoKpiCard
										label='Доля побед'
										value='34%'
										delta='+3 п.п.'
									/>
									<DemoKpiCard
										label='Сделок в работе'
										value={String(deals.filter((d) => d.status === 'negotiation').length)}
										delta='−1'
										deltaColor='error'
									/>
									<DemoKpiCard
										label='Средний чек'
										value='₽410K'
										delta='+8%'
									/>
								</div>
								<div className={styles.charts}>
									<div className={styles.panel}>
										<p className={styles.panelTitle}>
											Динамика сделок
										</p>
										<BarChart
											height={200}
											categories={[
												'Янв',
												'Фев',
												'Мар',
												'Апр',
												'Май',
												'Июн'
											]}
											datasets={[
												{
													name: 'Новые',
													data: [
														8,
														12,
														9,
														14,
														11,
														16
													]
												},
												{
													name: 'Выигранные',
													data: [
														3,
														5,
														4,
														7,
														6,
														8
													]
												},
											]}
										/>
									</div>
									<div className={styles.panel}>
										<p className={styles.panelTitle}>
											Статусы
										</p>
										<DonutChart
											size={140}
											centerValue={deals.length}
											centerLabel='всего'
											segments={[
												{
													label: 'Новые',
													value: deals.filter((d) => d.status === 'new').length
												},
												{
													label: 'Переговоры',
													value: deals.filter((d) => d.status === 'negotiation').length
												},
												{
													label: 'Выигранные',
													value: deals.filter((d) => d.status === 'won').length
												},
												{
													label: 'Проигранные',
													value: deals.filter((d) => d.status === 'lost').length
												},
											]}
										/>
									</div>
								</div>
								<div className={styles.panel}>
									<Flex justify='between' align='center'>
										<p className={styles.panelTitle}>
											Недавние сделки
										</p>
										<Button
											tone='neutral'
											appearance='ghost'
											size='sm'
											onClick={() => setNav('deals')}
										>
											Все
										</Button>
									</Flex>
									<Table
										columns={columns}
										data={deals.slice(0, 4)}
										rowKey={(row) => row.id}
										density='compact'
									/>
								</div>
							</>
						)}

						{nav === 'deals' && (
							<>
								<DemoFilterBar
									query={query}
									onQueryChange={(value) => { setQuery(value); setPage(1); }}
									searchPlaceholder='Компания или владелец…'
									filters={filters}
									onFilterChange={(id, active) => {
										setFilters((prev) => prev.map((item) => (item.id === id ? {
											...item,
											active
										} : item)));
										setPage(1);
									}}
									onClear={() => {
										setQuery('');
										setFilters((prev) => prev.map((item) => ({
											...item,
											active: item.id === 'open'
										})));
										setPage(1);
									}}
									end={(
										<Select
											options={[
												{
													label: 'По сумме',
													value: 'amount'
												},
												{
													label: 'По дате',
													value: 'date'
												},
											]}
											value='amount'
											onChangeValue={() => undefined}
											label='Сортировка'
											size='sm'
											width='md'
										/>
									)}
								/>
								<Table
									columns={columns}
									data={pageRows}
									rowKey={(row) => row.id}
									density='compact'
									rowActions={(row) => [
										{
											id: 'open',
											label: 'Открыть',
											onSelect: () => setSelected(row)
										},
										{
											id: 'won',
											label: 'Отметить выигранной',
											onSelect: () => {
												setDeals((prev) => prev.map((d) => (d.id === row.id ? {
													...d,
													status: 'won' as const
												} : d)));
												push('Сделка выиграна', 'success');
											}
										},
										{
											id: 'del',
											label: 'Удалить',
											onSelect: () => {
												setSelected(row);
												setDeleteOpen(true);
											}
										},
									]}
									empty={{
										title: 'Нет сделок',
										description: 'Снимите фильтры или создайте новую сделку.',
										action: (
											<Button size='sm' onClick={() => setCreateOpen(true)}>
												Создать
											</Button>
										),
									}}
									footer={{
										page,
										totalPages,
										totalItems: filtered.length,
										pageSize,
										onPageChange: setPage,
									}}
								/>
							</>
						)}

						{nav === 'clients' && (
							<div className={styles.panel}>
								<Alert
									tone='warning'
									size='sm'
									title='Черновик раздела'
								>
									Здесь обычно карточки аккаунтов: DescriptionList + Tabs + Timeline.
								</Alert>
								<DescriptionList
									items={[
										{
											label: 'Аккаунтов',
											value: '128'
										},
										{
											label: 'Совпадение ICP',
											value: '62%'
										},
										{
											label: 'Ответы SLA',
											value: '4.2 ч'
										},
									]}
								/>
							</div>
						)}

						{(nav === 'settings' || nav === 'reports') && (
							<div className={styles.panel}>
								<Text size='sm' color='muted'>
									Раздел-заглушка для навигации Sidebar.
								</Text>
							</div>
						)}
					</div>
				</div>

				<Sheet
					open={!!selected && !deleteOpen}
					onOpenChange={(open) => { if (!open) setSelected(null); }}
					mode='sidebar'
					direction='end'
				>
					{selected?.company ? (
						<Sheet.Header showClose>
							<Title level={3}>
								{selected.company}
							</Title>
						</Sheet.Header>
					) : null}
					{selected && (
						<Sheet.Body>
							<div className={styles.detailStack}>
								<Flex
									align='center'
									width='auto'
									gap='sm'
								>
									<Badge
										position='standalone'
										size='sm'
										tone={STATUS_TAG[selected.status].tone}
										label={STATUS_TAG[selected.status].label}
									/>
									<Chip size='sm'>
										{selected.stage}
									</Chip>
								</Flex>
								<DescriptionList
									items={[
										{
											label: 'Сумма',
											value: formatRub(selected.amount)
										},
										{
											label: 'Владелец',
											value: selected.owner
										},
										{
											label: 'Обновлено',
											value: selected.updated
										},
									]}
								/>
								<Fieldset variant='plain' legend='История'>
									<Timeline
										items={[
											{
												id: '1',
												title: 'Сделка создана',
												time: '10:00',
												status: 'success'
											},
											{
												id: '2',
												title: 'Отправлено КП',
												time: '12:40',
												status: 'info'
											},
											{
												id: '3',
												title: 'Созвон с ЛПР',
												time: 'вчера'
											},
										]}
									/>
								</Fieldset>
								<Flex
									align='center'
									width='auto'
									gap='sm'
								>
									<Button
										
										size='sm'
										onClick={() => push('Напоминание запланировано', 'success')}
									>
										Напоминание
									</Button>
									<Button
										tone='neutral'
										appearance='outline'
										size='sm'
										onClick={() => setSelected(null)}
									>
										Закрыть
									</Button>
								</Flex>
							</div>
						</Sheet.Body>
					)}
				</Sheet>

				<Modal open={createOpen} onOpenChange={setCreateOpen}>
					<Modal.Header>
						<Modal.Header.Title level={3}>
							Новая сделка
						</Modal.Header.Title>
					</Modal.Header>
					<Modal.Body>
						<Flex direction='column' gap='md'>
							<TextField
								label='Компания'
								value={draft.company}
								onChange={(e) => setDraft((prev) => ({
									...prev,
									company: e.target.value
								}))}
								width='full'
							/>
							<TextField
								label='Сумма, ₽'
								value={draft.amount}
								onChange={(e) => setDraft((prev) => ({
									...prev,
									amount: e.target.value
								}))}
								width='full'
							/>
							<Select
								value={draft.owner}
								onChangeValue={(value) => setDraft((prev) => ({
									...prev,
									owner: String(value)
								}))}
								options={[
									{
										label: 'Анна К.',
										value: 'Анна К.'
									},
									{
										label: 'Игорь М.',
										value: 'Игорь М.'
									},
									{
										label: 'Мария П.',
										value: 'Мария П.'
									},
								]}
								label='Владелец'
							/>
						</Flex>
					</Modal.Body>
					<Modal.Footer>
						<Button
							tone='neutral'
							appearance='outline'
							onClick={() => setCreateOpen(false)}
						>
							Отмена
						</Button>
						<Button
							
							onClick={() => {
								if (!draft.company.trim()) {
									push('Укажите компанию', 'warning');
									return;
								}
								const amount = Number(draft.amount) || 0;
								setDeals((prev) => [
									{
										id: `d-${Date.now()}`,
										company: draft.company.trim(),
										owner: draft.owner,
										amount,
										status: 'new',
										stage: 'Лид',
										updated: 'сейчас',
									},
									...prev,
								]);
								setDraft({
									company: '',
									amount: '',
									owner: 'Анна К.'
								});
								setCreateOpen(false);
								setNav('deals');
								push('Сделка создана', 'success');
							}}
						>
							Создать
						</Button>
					</Modal.Footer>
				</Modal>

				<ConfirmDialog
					open={deleteOpen}
					title='Удалить сделку?'
					message={selected ? `«${selected.company}» будет удалена из воронки.` : ''}
					confirmLabel='Удалить'
					status='danger'
					onOpenChange={setDeleteOpen}
					onConfirm={() => {
						if (selected) {
							setDeals((prev) => prev.filter((d) => d.id !== selected.id));
							push('Сделка удалена', 'success');
						}
						setDeleteOpen(false);
						setSelected(null);
					}}
				/>

				<CommandPalette
					open={paletteOpen}
					onOpenChange={setPaletteOpen}
					placeholder='Перейти или создать…'
					items={commandItems}
					groups={commandGroups}
				/>

				<NotificationContainer notifications={toasts} onClose={dismiss} />
			</div>
		);
	},
};

/* ---------- 2. Служба поддержки ---------- */

interface Ticket {
	id: string;
	subject: string;
	customer: string;
	priority: 'low' | 'normal' | 'high';
	status: 'open' | 'pending' | 'resolved';
	preview: string;
	when: string;
}

interface ChatMessage {
	id: string;
	author: string;
	body: string;
	agent?: boolean;
}

const TICKET_STATUS_LABEL: Record<Ticket['status'], string> = {
	open: 'Открыт',
	pending: 'В ожидании',
	resolved: 'Решён',
};

const TICKET_PRIORITY_LABEL: Record<Ticket['priority'], string> = {
	low: 'Низкий',
	normal: 'Обычный',
	high: 'Высокий',
};

const TICKETS: Ticket[] = [
	{
		id: 't1',
		subject: 'Не приходит OTP',
		customer: 'Елена С.',
		priority: 'high',
		status: 'open',
		preview: 'Код не доходит на +7…',
		when: '2 мин'
	},
	{
		id: 't2',
		subject: 'Смена тарифа',
		customer: 'ООО Вектор',
		priority: 'normal',
		status: 'pending',
		preview: 'Нужен Pro с июля…',
		when: '18 мин'
	},
	{
		id: 't3',
		subject: 'Экспорт CSV',
		customer: 'Павел Р.',
		priority: 'low',
		status: 'open',
		preview: 'В отчёте ломается кодировка…',
		when: '1 ч'
	},
	{
		id: 't4',
		subject: 'API 429',
		customer: 'DevOps Atlas',
		priority: 'high',
		status: 'open',
		preview: 'Лимит rate на /v2/events',
		when: '3 ч'
	},
	{
		id: 't5',
		subject: 'Счёт повторно',
		customer: 'Finance Green',
		priority: 'normal',
		status: 'resolved',
		preview: 'Дубль инвойса #9041',
		when: 'вчера'
	},
];

const INITIAL_THREAD: Record<string, ChatMessage[]> = {
	t1: [
		{
			id: 'm1',
			author: 'Елена С.',
			body: 'Здравствуйте! Не приходит код из SMS уже час.'
		},
		{
			id: 'm2',
			author: 'Вы',
			body: 'Проверяю доставку OTP по номеру. Уточните оператора?',
			agent: true
		},
		{
			id: 'm3',
			author: 'Елена С.',
			body: 'МТС, Москва. Пробовала перезапрос — тоже тишина.'
		},
	],
	t2: [
		{
			id: 'm1',
			author: 'ООО Вектор',
			body: 'Хотим перейти на Pro с 1 июля, нужна смета.'
		},
	],
	t3: [
		{
			id: 'm1',
			author: 'Павел Р.',
			body: 'CSV открывается кракозябрами в Excel.'
		},
	],
	t4: [
		{
			id: 'm1',
			author: 'DevOps Atlas',
			body: 'Ловим 429 на /v2/events после релиза.'
		},
		{
			id: 'm2',
			author: 'Вы',
			body: 'Смотрю квоту и ключи идемпотентности.',
			agent: true
		},
	],
	t5: [
		{
			id: 'm1',
			author: 'Finance Green',
			body: 'Пришёл повторный счёт.'
		},
		{
			id: 'm2',
			author: 'Вы',
			body: 'Отменил дубль, актуальный — #9040.',
			agent: true
		},
	],
};

export const SupportDeskApp: Story<Record<string, never>> = {
	name: 'Служба поддержки',
	render: function SupportDeskAppRender() {
		const {toasts, push, dismiss} = useToasts();
		const [tickets] = useState(TICKETS);
		const [activeId, setActiveId] = useState('t1');
		const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'pending'>('all');
		const [threads, setThreads] = useState(INITIAL_THREAD);
		const [draft, setDraft] = useState('');
		const [typing, setTyping] = useState(false);
		const [detailOpen, setDetailOpen] = useState(false);

		const active = tickets.find((t) => t.id === activeId) ?? tickets[0]!;
		const messages = threads[active.id] ?? [];

		const visible = tickets.filter((t) => {
			if (statusFilter === 'all') return true;
			return t.status === statusFilter;
		});

		const send = () => {
			const text = draft.trim();
			if (!text) return;
			setThreads((prev) => ({
				...prev,
				[active.id]: [
					...(prev[active.id] ?? []),
					{
						id: `m-${Date.now()}`,
						author: 'Вы',
						body: text,
						agent: true
					},
				],
			}));
			setDraft('');
			setTyping(true);
			window.setTimeout(() => {
				setTyping(false);
				push('Клиент получил ответ', 'success');
			}, 1200);
		};

		return (
			<div className={styles.splitApp}>
				<Box variant='outlined' style={{padding: 'var(--altum-g-space-2)'}}>
					<Flex justify='between' align='center'>
						<Flex
							width='auto'
							gap='sm'
							align='center'
						>
							<Title
								level={1}
								size='sm'
							>
								Служба поддержки
							</Title>
							<Badge
								position='standalone'
								size='sm'
								tone='neutral'
								label={`${visible.length} тикетов`}
							/>
						</Flex>
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							<Chip
								tone={statusFilter === 'all' ? 'brand' : 'neutral'}
								size='sm'
								selected={statusFilter === 'all'}
								onClick={() => setStatusFilter('all')}
							>
								Все
							</Chip>
							<Chip
								tone={statusFilter === 'open' ? 'brand' : 'neutral'}
								size='sm'
								selected={statusFilter === 'open'}
								onClick={() => setStatusFilter('open')}
							>
								Открытые
							</Chip>
							<Chip
								tone={statusFilter === 'pending' ? 'brand' : 'neutral'}
								size='sm'
								selected={statusFilter === 'pending'}
								onClick={() => setStatusFilter('pending')}
							>
								В ожидании
							</Chip>
							<Button
								size='sm'
								tone='neutral'
								appearance='outline'
								onClick={() => setDetailOpen(true)}
							>
								Карточка
							</Button>
						</Flex>
					</Flex>
				</Box>

				<div className={styles.splitBody}>
					<div className={styles.ticketList}>
								<div className={styles.ticketListHeader}>
									<Text size='sm' color='muted'>
										Список тикетов + Sheet
									</Text>
								</div>
								<div className={styles.ticketScroll}>
									{visible.map((ticket) => (
										<button
											key={ticket.id}
											type='button'
											className={[styles.ticketRow, ticket.id === active.id ? styles.ticketRowActive : '',].filter(Boolean).join(' ')}
											onClick={() => setActiveId(ticket.id)}
										>
											<div className={styles.ticketTop}>
												<span className={styles.ticketSubject}>
													{ticket.subject}
												</span>
												<span className={styles.ticketMeta}>
													{ticket.when}
												</span>
											</div>
											<Flex
												width='auto'
												gap='sm'
												align='center'
											>
												<Avatar name={ticket.customer} size={22} />
												<Text size='xs' color='muted'>
													{ticket.customer}
												</Text>
												{ticket.priority === 'high' && (
													<Badge
														position='standalone'
														size='sm'
														tone='danger'
														label='!'
													/>
												)}
												<Badge
													position='standalone'
													size='sm'
													tone={ticket.status === 'resolved' ? 'success' : 'neutral'}
													label={TICKET_STATUS_LABEL[ticket.status]}
												/>
											</Flex>
											<Text size='xs' color='muted'>
												{ticket.preview}
											</Text>
										</button>
									))}
								</div>
							</div>
							<div className={styles.chatPane}>
								<div className={styles.chatHeader}>
									<Flex
										width='auto'
										gap='sm'
										align='center'
									>
										<Avatar name={active.customer} size={32} />
										<Flex direction='column' gap='none'>
											<Text size='sm'>
												{active.subject}
											</Text>
											<Text size='xs' color='muted'>
												{active.customer}
											</Text>
										</Flex>
									</Flex>
									<Flex
										align='center'
										width='auto'
										gap='sm'
									>
										<Badge
											position='standalone'
											size='sm'
											tone={active.priority === 'high' ? 'danger' : 'neutral'}
											label={TICKET_PRIORITY_LABEL[active.priority]}
										/>
										<ButtonIcon
											tone='neutral'
											appearance='ghost'
											size='sm'
											aria-label='Чеклист'
											icon={<IconChecklist size={16} />}
											onClick={() => push('Чеклист открыт', 'info')}
										/>
									</Flex>
								</div>

								<div className={styles.chatMessages}>
									{messages.map((msg) => (
										<div
											key={msg.id}
											className={[styles.message, msg.agent ? styles.messageAgent : ''].filter(Boolean).join(' ')}
										>
											<span className={styles.messageAuthor}>
												{msg.author}
											</span>
											<p className={styles.messageBody}>
												{msg.body}
											</p>
										</div>
									))}
									{typing && (
										<div className={styles.message}>
											<span className={styles.messageAuthor}>
												Клиент
											</span>
											<Spinner variant='dots' aria-label='Печатает' />
										</div>
									)}
								</div>

								<div className={styles.composerWrap}>
									<Flex direction='column' gap='sm'>
										<TextareaField
											label='Ответ'
											value={draft}
											onChange={(event) => setDraft(event.target.value)}
											placeholder='Ответить клиенту…'
											width='full'
											rows={3}
										/>
										<Button
											
											size='sm'
											onClick={send}
											disabled={!draft.trim()}
										>
											Отправить
										</Button>
									</Flex>
								</div>
							</div>
				</div>

				<Sheet
					open={detailOpen}
					onOpenChange={setDetailOpen}
					mode='sidebar'
					direction='end'
				>
					<Sheet.Header showClose>
						<Title level={3}>
							Тикет
						</Title>
					</Sheet.Header>
					<Sheet.Body>
						<div className={styles.detailStack}>
							<DescriptionList
								items={[
									{
										label: 'Тема',
										value: active.subject
									},
									{
										label: 'Клиент',
										value: active.customer
									},
									{
										label: 'Приоритет',
										value: TICKET_PRIORITY_LABEL[active.priority]
									},
									{
										label: 'Статус',
										value: TICKET_STATUS_LABEL[active.status]
									},
								]}
							/>
							<Fieldset variant='card' legend='Заметка агента'>
								<TextareaField
									label='Внутренняя заметка'
									defaultValue='Проверить SMS-провайдер и blacklist.'
									width='full'
								/>
							</Fieldset>
							<Timeline
								items={[
									{
										id: '1',
										title: 'Создан',
										time: '09:12',
										status: 'success'
									},
									{
										id: '2',
										title: 'Назначен на вас',
										time: '09:14',
										status: 'info'
									},
									{
										id: '3',
										title: 'Первый ответ',
										time: '09:20'
									},
								]}
							/>
						</div>
					</Sheet.Body>
				</Sheet>

				<NotificationContainer notifications={toasts} onClose={dismiss} />
			</div>
		);
	},
};

const FOLDER_OPTIONS = [
	{
value: 'brand',
label: 'Бренд'
},
	{
value: 'logos',
label: 'Логотипы',
parent: 'brand'
},
	{
value: 'photos',
label: 'Фото',
parent: 'brand'
},
	{
value: 'product',
label: 'Продукт'
},
	{
value: 'ui',
label: 'Скриншоты UI',
parent: 'product'
},
	{
value: 'video',
label: 'Кадры видео',
parent: 'product'
},
];

const DEMO_ASSETS = [
	{
id: 'a1',
name: 'hero-light.png',
folder: 'photos'
},
	{
id: 'a2',
name: 'mark.svg',
folder: 'logos'
},
	{
id: 'a3',
name: 'dashboard.png',
folder: 'ui'
},
	{
id: 'a4',
name: 'onboarding-1.png',
folder: 'ui'
},
	{
id: 'a5',
name: 'team.jpg',
folder: 'photos'
},
	{
id: 'a6',
name: 'wordmark.svg',
folder: 'logos'
},
];

export const MediaLibraryApp: Story<Record<string, never>> = {
	name: 'Медиатека',
	render: function MediaLibraryAppRender() {
		const {toasts, push, dismiss} = useToasts();
		const [folder, setFolder] = useState('photos');
		const [query, setQuery] = useState('');
		const [uploads, setUploads] = useState<FileListItemProps[]>([
			{
				id: 'u1',
				name: 'brief.pdf',
				size: '240 KB',
				status: 'done'
			},
			{
				id: 'u2',
				name: 'raw.zip',
				size: '12 MB',
				status: 'uploading',
				progress: 62
			},
		]);
		const [preview, setPreview] = useState(false);

		const assets = DEMO_ASSETS.filter((asset) => {
			if (folder === 'brand') return ['logos', 'photos'].includes(asset.folder);
			if (folder === 'product') return ['ui', 'video'].includes(asset.folder);
			if (!query.trim()) return asset.folder === folder;
			return asset.folder === folder && asset.name.toLowerCase().includes(query.toLowerCase());
		}).filter((asset) => {
			if (!query.trim()) return true;
			return asset.name.toLowerCase().includes(query.toLowerCase());
		});

		return (
			<div className={styles.mediaShell}>
				<div className={styles.pageChrome}>
					<DemoHeader
						title='Медиатека'
						description='Select + UploadZone/FileList + Menu + ImageGallery'
						actions={(
							<Button
								size='sm'
								tone='neutral'
								appearance='outline'
								onClick={() => setPreview(true)}
							>
								Галерея
							</Button>
						)}
					/>
				</div>

				<div className={styles.mediaSplit}>
							<div className={styles.folderPane}>
								<Select
									options={FOLDER_OPTIONS}
									value={folder}
									onChangeValue={(id) => {
										if (!Array.isArray(id)) setFolder(id);
									}}
									label='Папка'
									width='full'
								/>
								<UploadZone
									onChangeValue={(files) => {
										const next = Array.from(files).map((file, index) => ({
											id: `up-${Date.now()}-${index}`,
											name: file.name,
											size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
											status: 'uploading' as const,
											progress: 30,
										}));
										setUploads((prev) => [...next, ...prev]);
										push(`Загрузка: ${files.length}`, 'info');
									}}
								>
									Перетащите файлы или выберите
								</UploadZone>
								<FileList.Root>
									{uploads.map((item) => (<FileList.Item
										key={item.id}
										{...item}
										onRemove={(id) => setUploads((prev) => prev.filter((item) => item.id !== id))}
										onRetry={(id) => {
											setUploads((prev) => prev.map((item) => (
												item.id === id ? {
													...item,
													status: 'uploading',
													progress: 10,
													error: undefined
												} : item
											)));
											push('Повтор', 'info');
										}}
									                        />))}
								</FileList.Root>
							</div>
							<div className={styles.assetsPane}>
								<DemoFilterBar
									query={query}
									onQueryChange={setQuery}
									searchPlaceholder='Имя файла…'
									onClear={() => setQuery('')}
									end={(
										<Flex
											width='auto'
											gap='sm'
											align='center'
										>
											<IconFolder size={16} />
											<Badge
												position='standalone'
												size='sm'
												tone='neutral'
												label={
												FOLDER_OPTIONS.find((item) => item.value === folder)?.label ?? folder
											}
											/>
										</Flex>
									)}
								/>
								{assets.length === 0 ? (
									<EmptyState title='Пусто' description='Смените папку или загрузите файлы.' />
								) : (
									<div className={styles.assetGrid}>
										{assets.map((asset) => (
											<Menu
												trigger='context'
												key={asset.id}
												items={[
													{
														id: 'open',
														label: 'Открыть',
														onSelect: () => setPreview(true)
													},
													{
														id: 'rename',
														label: 'Переименовать',
														onSelect: () => push(asset.name, 'info')
													},
													{
														id: 'del',
														label: 'Удалить',
														onSelect: () => push('Удалено', 'warning')
													},
												]}
											>
												<div className={styles.assetTile}>
													<div className={styles.assetThumb}>
														<IconPhoto size={20} />
													</div>
													<Text size='xs'>
														{asset.name}
													</Text>
												</div>
											</Menu>
										))}
									</div>
								)}
							</div>
				</div>

				<Modal open={preview} onOpenChange={setPreview}>
					<Modal.Header>
						<Modal.Header.Title level={3}>
							Превью
						</Modal.Header.Title>
					</Modal.Header>
					<Modal.Body>
						<ImageGallery
							images={[demoImage(1), demoImage(2), demoImage(3)]}
							showThumbnails={false}
						/>
					</Modal.Body>
				</Modal>

				<NotificationContainer notifications={toasts} onClose={dismiss} />
			</div>
		);
	},
};

/* ---------- 4. Приватные финансы ---------- */

const FINANCE_NAV_LABELS: Record<string, string> = {
	overview: 'Обзор',
	operations: 'Операции',
	import: 'Импорт',
	calendar: 'Календарь',
	envelopes: 'Конверты',
	goals: 'Цели',
	reports: 'Отчёты',
	settings: 'Настройки',
};

const FINANCE_MONTH_KEY = '2026-12';
const FINANCE_TODAY = '2026-12-12';
const FINANCE_MONTHS_GEN = [
	'января',
	'февраля',
	'марта',
	'апреля',
	'мая',
	'июня',
	'июля',
	'августа',
	'сентября',
	'октября',
	'ноября',
	'декабря',
];
const FINANCE_MONTHS_SHORT = [
	'янв',
	'фев',
	'мар',
	'апр',
	'май',
	'июн',
	'июл',
	'авг',
	'сен',
	'окт',
	'ноя',
	'дек',
];
const FINANCE_WEEKDAYS = [
	'воскресенье',
	'понедельник',
	'вторник',
	'среда',
	'четверг',
	'пятница',
	'суббота',
];

function financeIso(day: number) {
	return `${FINANCE_MONTH_KEY}-${String(day).padStart(2, '0')}`;
}

function financeDate(iso: string) {
	return new Date(`${iso}T00:00:00`);
}

function financeDateShort(iso: string) {
	const date = financeDate(iso);
	return `${date.getDate()} ${FINANCE_MONTHS_SHORT[date.getMonth()]}`;
}

function financeDateFull(iso: string) {
	const date = financeDate(iso);
	return `${date.getDate()} ${FINANCE_MONTHS_GEN[date.getMonth()]}, ${FINANCE_WEEKDAYS[date.getDay()]}`;
}

function financeDayLabel(iso: string) {
	if (iso === FINANCE_TODAY) return 'Сегодня';
	if (iso === '2026-12-11') return 'Вчера';
	const date = financeDate(iso);
	return `${date.getDate()} ${FINANCE_MONTHS_GEN[date.getMonth()]}`;
}

function financePlural(value: number, forms: [string, string, string]) {
	const abs = Math.abs(value) % 100;
	const last = abs % 10;
	if (abs > 10 && abs < 20) return forms[2];
	if (last > 1 && last < 5) return forms[1];
	if (last === 1) return forms[0];
	return forms[2];
}

interface FinanceCategory {
	id: string;
	name: string;
	icon: React.ReactNode;
	type: 'expense' | 'income';
}

const FINANCE_CATEGORY_LIST: FinanceCategory[] = [
	{
		id: 'products',
		name: 'Продукты',
		icon: <IconCart size={16} />,
		type: 'expense'
	},
	{
		id: 'cafe',
		name: 'Кафе и рестораны',
		icon: <IconCutlery size={16} />,
		type: 'expense'
	},
	{
		id: 'transport',
		name: 'Транспорт',
		icon: <IconLocation size={16} />,
		type: 'expense'
	},
	{
		id: 'home',
		name: 'Дом',
		icon: <IconBox size={16} />,
		type: 'expense'
	},
	{
		id: 'health',
		name: 'Здоровье',
		icon: <IconMedical size={16} />,
		type: 'expense'
	},
	{
		id: 'fun',
		name: 'Развлечения',
		icon: <IconMusic size={16} />,
		type: 'expense'
	},
	{
		id: 'clothes',
		name: 'Одежда',
		icon: <IconTag size={16} />,
		type: 'expense'
	},
	{
		id: 'subs',
		name: 'Подписки',
		icon: <IconClockwise size={16} />,
		type: 'expense'
	},
	{
		id: 'utilities',
		name: 'Связь и интернет',
		icon: <IconWifi size={16} />,
		type: 'expense'
	},
	{
		id: 'housing',
		name: 'Жильё',
		icon: <IconHome size={16} />,
		type: 'expense'
	},
	{
		id: 'credit',
		name: 'Кредиты',
		icon: <IconBriefcase size={16} />,
		type: 'expense'
	},
	{
		id: 'education',
		name: 'Образование',
		icon: <IconGraduation size={16} />,
		type: 'expense'
	},
	{
		id: 'other',
		name: 'Другое',
		icon: <IconBox size={16} />,
		type: 'expense'
	},
	{
		id: 'salary',
		name: 'Зарплата',
		icon: <IconWallet size={16} />,
		type: 'income'
	},
	{
		id: 'freelance',
		name: 'Фриланс',
		icon: <IconBriefcase size={16} />,
		type: 'income'
	},
	{
		id: 'other-income',
		name: 'Прочие доходы',
		icon: <IconPlus size={16} />,
		type: 'income'
	},
];

const FINANCE_CATEGORIES: Record<string, FinanceCategory> = Object.fromEntries(
	FINANCE_CATEGORY_LIST.map((category) => [category.id, category]),
);

const FINANCE_TRANSFER_CATEGORY: FinanceCategory = {
	id: 'transfer',
	name: 'Перевод',
	icon: <IconRetweet size={16} />,
	type: 'expense'
};

function financeCategory(id: string) {
	if (id === 'transfer') return FINANCE_TRANSFER_CATEGORY;
	return FINANCE_CATEGORIES[id] ?? FINANCE_CATEGORIES.other;
}

const FINANCE_ACCOUNTS = [
	{
		id: 'main',
		name: 'Основной счёт'
	},
	{
		id: 'cash',
		name: 'Наличные'
	},
	{
		id: 'savings',
		name: 'Накопительный'
	},
];

function financeAccountName(id: string | undefined) {
	return FINANCE_ACCOUNTS.find((account) => account.id === id)?.name ?? '';
}

type FinanceTransactionType = 'expense' | 'income' | 'transfer';
type FinanceTransactionSource = 'import' | 'manual';

interface FinanceTransaction {
	id: string;
	date: string;
	merchant: string;
	amount: number;
	categoryId: string;
	accountId: string;
	toAccountId?: string;
	source: FinanceTransactionSource;
	type: FinanceTransactionType;
	order: number;
	recipient?: string;
	note?: string;
	tags?: string[];
	time?: string;
	externalId?: string;
}

const FINANCE_BASE_TRANSACTIONS: Array<[
	number,
	string,
	number,
	string,
	string,
	FinanceTransactionSource
]> = [
	[
1,
'Аренда квартиры',
45000,
'housing',
'main',
'import'
],
	[
2,
'Пятёрочка',
3460,
'products',
'main',
'import'
],
	[
2,
'Яндекс Такси',
1120,
'transport',
'main',
'import'
],
	[
3,
'Облако 2 ТБ',
199,
'subs',
'main',
'import'
],
	[
3,
'Кофейня «Сюжет»',
450,
'cafe',
'cash',
'import'
],
	[
4,
'ВкусВилл',
4120,
'products',
'main',
'import'
],
	[
5,
'Зарплата',
120000,
'salary',
'main',
'manual'
],
	[
5,
'Яндекс Музыка',
299,
'subs',
'main',
'import'
],
	[
5,
'Аптека',
2990,
'health',
'main',
'import'
],
	[
6,
'Перекрёсток',
3780,
'products',
'main',
'import'
],
	[
6,
'Кино «Синема»',
1200,
'fun',
'cash',
'import'
],
	[
6,
'Леруа Мерлен',
2900,
'home',
'main',
'import'
],
	[
7,
'Магнит',
2890,
'products',
'cash',
'import'
],
	[
7,
'Кафе «Место»',
3450,
'cafe',
'main',
'import'
],
	[
8,
'Мобильная связь',
650,
'utilities',
'main',
'import'
],
	[
8,
'Ozon',
1900,
'home',
'main',
'import'
],
	[
8,
'Такси',
750,
'transport',
'cash',
'import'
],
	[
9,
'Фриланс-проект',
32400,
'freelance',
'main',
'manual'
],
	[
9,
'Бензин',
1500,
'transport',
'main',
'import'
],
	[
10,
'Кафе «Ботаника»',
2300,
'cafe',
'cash',
'import'
],
	[
10,
'Книги',
1400,
'fun',
'main',
'import'
],
	[
10,
'ВкусВилл',
3230,
'products',
'main',
'import'
],
	[
11,
'Посуда',
1400,
'home',
'cash',
'import'
],
	[
11,
'Концерт',
4500,
'fun',
'main',
'import'
],
	[
11,
'Кофейня «Сюжет»',
890,
'cafe',
'cash',
'import'
],
	[
11,
'Такси',
980,
'transport',
'main',
'import'
],
	[
12,
'Футболка',
1800,
'clothes',
'main',
'import'
],
	[
12,
'Пятёрочка',
4000,
'products',
'main',
'import'
],
];

const FINANCE_INITIAL_TRANSACTIONS: FinanceTransaction[] = FINANCE_BASE_TRANSACTIONS.map((
	[
day,
merchant,
amount,
categoryId,
accountId,
source
],
	index,
) => ({
	id: `fin-${index + 1}`,
	date: financeIso(day),
	merchant,
	amount,
	categoryId,
	accountId,
	source,
	type: categoryId === 'salary' || categoryId === 'freelance' ? 'income' : 'expense',
	order: index,
}));

const FINANCE_UPCOMING = [
	{
		id: 'plus',
		day: '12',
		month: 'дек',
		title: 'Яндекс Плюс',
		meta: 'Сегодня · Подписки',
		amount: 399,
		today: true
	},
	{
		id: 'internet',
		day: '15',
		month: 'дек',
		title: 'Домашний интернет',
		meta: '15 дек · Связь и интернет',
		amount: 800
	},
	{
		id: 'fitness',
		day: '20',
		month: 'дек',
		title: 'Фитнес-клуб',
		meta: '20 дек · Здоровье',
		amount: 2400
	},
	{
		id: 'insurance',
		day: '25',
		month: 'дек',
		title: 'Страховка',
		meta: '25 дек · Здоровье',
		amount: 1900
	},
];

const FINANCE_ENVELOPES = [
	{
		id: 'products',
		categoryId: 'products',
		funded: 32000
	},
	{
		id: 'home',
		categoryId: 'home',
		funded: 15000
	},
	{
		id: 'cafe',
		categoryId: 'cafe',
		funded: 12000
	},
	{
		id: 'transport',
		categoryId: 'transport',
		funded: 9000
	},
	{
		id: 'fun',
		categoryId: 'fun',
		funded: 10000
	},
	{
		id: 'health',
		categoryId: 'health',
		funded: 8000
	},
	{
		id: 'clothes',
		categoryId: 'clothes',
		funded: 6000
	},
];

const FINANCE_GOALS = [
	{
		id: 'safety',
		title: 'Подушка безопасности',
		saved: 96000,
		target: 300000,
		icon: <IconLock size={16} />
	},
	{
		id: 'trip',
		title: 'Поездка в Грузию',
		saved: 52000,
		target: 180000,
		icon: <IconFlag size={16} />
	},
	{
		id: 'laptop',
		title: 'Новый ноутбук',
		saved: 20000,
		target: 150000,
		icon: <IconMonitor size={16} />
	},
];

const FINANCE_SPEND_COLORS = [
	'var(--altum-color-chart-1)',
	'var(--altum-color-chart-2)',
	'var(--altum-color-chart-3)',
	'var(--altum-color-chart-4)',
	'var(--altum-color-chart-5)',
	'var(--altum-color-chart-6)',
];

const FINANCE_IMPORT_DEMO = [
	{
		date: financeIso(12),
		merchant: 'ВкусВилл',
		amount: 2180,
		categoryId: 'products'
	},
	{
		date: financeIso(12),
		merchant: 'Метро',
		amount: 330,
		categoryId: 'transport'
	},
	{
		date: financeIso(11),
		merchant: 'Цветы',
		amount: 2400,
		categoryId: 'home'
	},
	{
		date: financeIso(10),
		merchant: 'Netflix',
		amount: 799,
		categoryId: 'subs'
	},
	{
		date: financeIso(9),
		merchant: 'Ozon',
		amount: 3460,
		categoryId: 'home'
	},
	{
		date: financeIso(8),
		merchant: 'Кафе «Место»',
		amount: 3450,
		categoryId: 'cafe'
	},
	{
		date: financeIso(8),
		merchant: 'Мобильная связь',
		amount: 650,
		categoryId: 'utilities'
	},
	{
		date: financeIso(7),
		merchant: 'Магнит',
		amount: 1870,
		categoryId: 'products'
	},
	{
		date: financeIso(12),
		merchant: 'Кофейня «Сюжет»',
		amount: 890,
		categoryId: 'cafe'
	},
	{
		date: financeIso(5),
		merchant: 'Аптека',
		amount: 1240,
		categoryId: 'health'
	},
	{
		date: financeIso(4),
		merchant: 'Неизвестный платёж',
		amount: 0,
		categoryId: 'other',
		error: 'Не удалось распознать сумму'
	},
];

interface FinanceImportRow {
	id: string;
	date: string;
	merchant: string;
	amount: number;
	categoryId: string;
	error?: string;
	exact: boolean;
	probable: boolean;
	resolution: 'duplicate' | 'separate' | null;
	selected: boolean;
}

function financeBuildImportRows(transactions: FinanceTransaction[]): FinanceImportRow[] {
	return FINANCE_IMPORT_DEMO.map((row, index) => {
		const same = transactions.filter((transaction) => (
			transaction.merchant.toLowerCase() === row.merchant.toLowerCase()
			&& Math.abs(transaction.amount - row.amount) < 0.01
		));
		const exact = !row.error && same.some((transaction) => transaction.date === row.date);
		const probable = !row.error && !exact && same.length > 0;
		return {
			...row,
			id: `imp-${index}`,
			exact,
			probable,
			resolution: null,
			selected: !exact && !probable && !row.error,
		};
	});
}

const FINANCE_REPORT_PREV = {
	income: 150800,
	expense: 104800,
	totals: {
		housing: 45000,
		products: 24780,
		cafe: 9640,
		transport: 4350,
		home: 5900,
		health: 3490,
		fun: 6800,
		clothes: 2400,
		subs: 498,
		utilities: 650,
		other: 1292
	}
};

const FINANCE_REPORT_BEFORE_PREV = {
	income: 156500,
	expense: 99300,
	totals: {
		housing: 45000,
		products: 23000,
		cafe: 9000,
		transport: 4600,
		home: 5000,
		health: 2800,
		fun: 5500,
		clothes: 2000,
		subs: 498,
		utilities: 650,
		other: 1252
	}
};

const FINANCE_SUBSCRIPTIONS = [
	{
		id: 'rent',
		title: 'Аренда квартиры',
		meta: 'Ежемесячно · 1-го',
		amount: 45000,
		icon: <IconHome size={16} />
	},
	{
		id: 'cloud',
		title: 'Облако 2 ТБ',
		meta: 'Ежемесячно · 3-го',
		amount: 199,
		icon: <IconBox size={16} />
	},
	{
		id: 'music',
		title: 'Яндекс Музыка',
		meta: 'Ежемесячно · 5-го',
		amount: 299,
		icon: <IconMusic size={16} />
	},
	{
		id: 'mobile',
		title: 'Мобильная связь',
		meta: 'Ежемесячно · 8-го',
		amount: 650,
		icon: <IconWifi size={16} />
	},
	{
		id: 'plus',
		title: 'Яндекс Плюс',
		meta: 'Ежемесячно · 12-го',
		amount: 399,
		icon: <IconStar size={16} />
	},
	{
		id: 'fitness',
		title: 'Фитнес-клуб',
		meta: 'Ежемесячно · 20-го',
		amount: 2400,
		icon: <IconMedical size={16} />
	},
];

function financeExpenseTotals(transactions: FinanceTransaction[]) {
	return transactions.reduce<Record<string, number>>((totals, transaction) => {
		if (transaction.type === 'expense') {
			totals[transaction.categoryId] = (totals[transaction.categoryId] ?? 0) + transaction.amount;
		}
		return totals;
	}, {});
}

function financeSpendGroups(totals: Record<string, number>) {
	const entries = Object.entries(totals)
		.filter(([, value]) => value > 0)
		.sort((a, b) => b[1] - a[1]);
	const top = entries.slice(0, 4);
	const rest = entries.slice(4).reduce((sum, [, value]) => sum + value, 0);
	const groups = top.map(([categoryId, value], index) => ({
		label: financeCategory(categoryId).name,
		value,
		color: FINANCE_SPEND_COLORS[index] ?? FINANCE_SPEND_COLORS[4],
	}));
	if (rest > 0) {
		groups.push({
			label: 'Остальное',
			value: rest,
			color: FINANCE_SPEND_COLORS[4],
		});
	}
	return groups;
}

function financeEnvelopeSpent(transactions: FinanceTransaction[], categoryId: string) {
	return transactions
		.filter((transaction) => transaction.type === 'expense' && transaction.categoryId === categoryId)
		.reduce((sum, transaction) => sum + transaction.amount, 0);
}

function financeSourceLabel(source: FinanceTransactionSource) {
	return source === 'import' ? 'Импорт выписки' : 'Добавлено вручную';
}

function financeTransactionMeta(transaction: FinanceTransaction) {
	return `${financeCategory(transaction.categoryId).name} · ${financeDateShort(transaction.date)}`;
}

function financeSignedMoney(value: number, money: (value: number) => string) {
	if (value === 0) return money(0);
	return `${value > 0 ? '+ ' : '− '}${money(Math.abs(value))}`;
}

function financeMergeTotals(...totals: Array<Record<string, number>>) {
	return totals.reduce<Record<string, number>>((merged, item) => {
		Object.entries(item).forEach(([categoryId, value]) => {
			merged[categoryId] = (merged[categoryId] ?? 0) + value;
		});
		return merged;
	}, {});
}

function financeDeltaPercent(current: number, previous: number) {
	if (!previous) return 0;
	return Math.round(((current - previous) / previous) * 100);
}

function financeGroupTransactionsByDate(transactions: FinanceTransaction[]) {
	const groups = new Map<string, FinanceTransaction[]>();
	transactions.forEach((transaction) => {
		const group = groups.get(transaction.date);
		if (group) {
			group.push(transaction);
		} else {
			groups.set(transaction.date, [transaction]);
		}
	});
	return [...groups.entries()].sort((a, b) => b[0].localeCompare(a[0]));
}

const FINANCE_HERO_NOTE =
	'Это деньги, которые не заняты конвертами, целями и обязательными платежами до конца месяца. '
	+ 'Распределите их или оставьте как запас.';

function financePercent(part: number, total: number) {
	return Math.round((part / total) * 100);
}

function FinanceCardHead({
	title,
	subtitle,
	action,
}: {
	title: React.ReactNode;
	subtitle?: React.ReactNode;
	action?: React.ReactNode;
}) {
	return (
		<Flex
			justify='between'
			align='start'
			gap='sm'
			className={styles.financeCardHead}
		>
			<Flex.Item grow>
				<Flex direction='column' gap='sm'>
					<Text size='md' weight='semibold'>
						{title}
					</Text>
					{subtitle ? (
						<Text size='xs' color='muted'>
							{subtitle}
						</Text>
					) : null}
				</Flex>
			</Flex.Item>
			{action ? (
				<Flex.Item shrink={false}>
					{action}
				</Flex.Item>
			) : null}
		</Flex>
	);
}

function FinanceLink({
	children,
	prefix,
	postfix,
	onClick,
}: {
	children: React.ReactNode;
	prefix?: React.ReactNode;
	postfix?: React.ReactNode;
	onClick?: () => void;
}) {
	return (
		<Link
			type='button'
			as='button'
			size='sm'
			
			
			onClick={onClick}
		>
{prefix}
			{children}
		{postfix}
</Link>
	);
}

function FinanceIconTile({children}: {children: React.ReactNode}) {
	return (
		<span className={styles.financeIconTile} aria-hidden>
			{children}
		</span>
	);
}

function FinanceSummaryStrip({
	items,
	note,
}: {
	items: Array<{
		label: React.ReactNode;
		value: React.ReactNode;
		tone?: 'success' | 'error';
	}>;
	note?: React.ReactNode;
}) {
	return (
		<Card className={`${styles.financeCard} ${styles.financeSummaryCard}`}>
			<Flex
				justify='between'
				align='center'
				gap='lg'
				wrap
			>
				<Flex
					width='auto'
					align='center'
					gap='xl'
					wrap
				>
					{items.map((item) => (
						<Flex
							key={String(item.label)}
							direction='column'
							gap='sm'
							width='auto'
						>
							<Text size='xs' color='muted'>
								{item.label}
							</Text>
							<Text
								size='xl'
								weight='semibold'
								color={item.tone}
							>
								{item.value}
							</Text>
						</Flex>
					))}
				</Flex>
				{note ? (
					<Text size='xs' color='muted'>
						{note}
					</Text>
				) : null}
			</Flex>
		</Card>
	);
}

function FinanceStatCard({
	label,
	icon,
	value,
	foot,
}: {
	label: React.ReactNode;
	icon: React.ReactNode;
	value: React.ReactNode;
	foot?: React.ReactNode;
}) {
	return (
		<Card className={`${styles.financeCard} ${styles.financeStatCard}`}>
			<Flex
				width='auto'
				align='center'
				gap='sm'
			>
				{icon}
				<Text size='xs' color='muted'>
					{label}
				</Text>
			</Flex>
			<Text
				className={styles.financeStatValue}
				size='xl'
				weight='bold'
			>
				{value}
			</Text>
			{foot ? (
				<div className={styles.financeStatFoot}>
					{foot}
				</div>
			) : null}
		</Card>
	);
}

type FinanceTransactionInput = Omit<FinanceTransaction, 'id' | 'order' | 'source'>;

function FinanceOperationModal({
	open,
	onOpenChange,
	onSubmit,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSubmit: (input: FinanceTransactionInput) => void;
}) {
	const [type, setType] = useState<FinanceTransactionType>('expense');
	const [amount, setAmount] = useState('');
	const [date, setDate] = useState(FINANCE_TODAY);
	const [accountId, setAccountId] = useState('main');
	const [toAccountId, setToAccountId] = useState('cash');
	const [categoryId, setCategoryId] = useState('products');
	const [envelopeId, setEnvelopeId] = useState('products');
	const [recipient, setRecipient] = useState('');
	const [merchant, setMerchant] = useState('');
	const [time, setTime] = useState('');
	const [externalId, setExternalId] = useState('');
	const [note, setNote] = useState('');
	const [tags, setTags] = useState('');
	const [error, setError] = useState<string | null>(null);

	const isTransfer = type === 'transfer';
	const accountOptions = FINANCE_ACCOUNTS.map((account) => ({
		label: account.name,
		value: account.id
	}));
	const envelopeOptions = FINANCE_ENVELOPES.map((envelope) => ({
		label: financeCategory(envelope.categoryId).name,
		value: envelope.id
	}));
	const categoryOptions = FINANCE_CATEGORY_LIST
		.filter((category) => category.type === (type === 'income' ? 'income' : 'expense'))
		.map((category) => ({
			label: category.name,
			value: category.id
		}));

	const syncEnvelope = (nextCategoryId: string) => {
		const match = FINANCE_ENVELOPES.find((envelope) => envelope.categoryId === nextCategoryId);
		setEnvelopeId(match?.id ?? '');
	};

	const handleTypeChange = (nextType: FinanceTransactionType) => {
		setType(nextType);
		if (nextType === 'income') {
			setCategoryId('salary');
			setEnvelopeId('');
			return;
		}
		if (nextType === 'expense') {
			setCategoryId('products');
			syncEnvelope('products');
			return;
		}
		setCategoryId('transfer');
		setEnvelopeId('');
	};

	const handleCategoryChange = (nextCategoryId: string) => {
		setCategoryId(nextCategoryId);
		syncEnvelope(nextCategoryId);
	};

	const submit = () => {
		const parsedAmount = Number(amount.replace(/\s/g, '').replace(',', '.'));
		if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
			setError('Введите сумму больше нуля.');
			return;
		}
		if (isTransfer && toAccountId === accountId) {
			setError('Счета перевода должны различаться.');
			return;
		}
		const category = isTransfer ? null : financeCategory(categoryId);
		onSubmit({
			date,
			merchant: merchant.trim() || category?.name || 'Перевод между счетами',
			amount: parsedAmount,
			categoryId: isTransfer ? 'transfer' : categoryId,
			accountId,
			toAccountId: isTransfer ? toAccountId : undefined,
			type,
			recipient: recipient.trim(),
			note: note.trim(),
			tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean),
			time,
			externalId: externalId.trim(),
		});
	};

	return (
		<Modal open={open} onOpenChange={onOpenChange}>
			<Modal.Header>
				<Flex
					direction='column'
					gap='sm'
					width='auto'
				>
					<Modal.Header.Title level={3}>
						Новая операция
					</Modal.Header.Title>
					<Modal.Header.Subtitle>
						Добавьте трату или доход вручную. Она сразу попадёт в бюджет.
					</Modal.Header.Subtitle>
				</Flex>
			</Modal.Header>
			<Modal.Body>
				<form
					id='finance-operation-form'
					className={styles.financeOperationForm}
					onSubmit={(event) => {
						event.preventDefault();
						submit();
					}}
				>
					<SegmentedControl
						width='full'
						aria-label='Тип операции'
						options={[
							{
								label: 'Расход',
								value: 'expense',
								icon: <IconUpload size={14} />
							},
							{
								label: 'Доход',
								value: 'income',
								icon: <IconDownload size={14} />
							},
							{
								label: 'Перевод',
								value: 'transfer',
								icon: <IconRetweet size={14} />
							},
						]}
						value={type}
						onChangeValue={(value) => handleTypeChange(value as FinanceTransactionType)}
					/>
					<NumberField
						label='Сумма'
						value={amount === '' ? undefined : Number(amount)}
						onChangeValue={(value) => setAmount(value === undefined ? '' : String(value))}
						postfix='₽'
						placeholder='0'
						width='full'
					/>
					<div className={styles.financeFormRow}>
						<DateField
							label='Дата'
							value={financeDate(date)}
							onChangeValue={(value) => {
								if (!value) return;
								const year = value.getFullYear();
								const month = String(value.getMonth() + 1).padStart(2, '0');
								const day = String(value.getDate()).padStart(2, '0');
								setDate(`${year}-${month}-${day}`);
							}}
							width='full'
						/>
						<Select
							label={isTransfer ? 'Со счёта' : 'Счёт'}
							options={accountOptions}
							value={accountId}
							onChangeValue={(value) => setAccountId(String(value))}
							width='full'
						/>
					</div>
					{isTransfer ? (
						<Select
							label='На счёт'
							options={accountOptions}
							value={toAccountId}
							onChangeValue={(value) => setToAccountId(String(value))}
							width='full'
						/>
					) : (
						<>
							<Select
								label='Категория'
								options={categoryOptions}
								value={categoryId}
								onChangeValue={(value) => handleCategoryChange(String(value))}
								width='full'
							/>
							{type === 'expense' ? (
								<Select
									label='Конверт'
									options={[
										{
											label: 'Без конверта',
											value: ''
										},
										...envelopeOptions,
									]}
									value={envelopeId}
									onChangeValue={(value) => setEnvelopeId(String(value))}
									width='full'
								/>
							) : null}
						</>
					)}
					<TextField
						label={type === 'income' ? 'Источник' : 'Получатель'}
						value={recipient}
						onChangeValue={setRecipient}
						placeholder={type === 'income' ? 'Например, работодатель' : 'Например, Пятёрочка'}
						width='full'
					/>
					<TextField
						label='Описание'
						value={merchant}
						onChangeValue={setMerchant}
						placeholder='Комментарий, например «Подарок»'
						width='full'
					/>
					<details className={styles.financeFormExtra}>
						<summary>
							Дополнительно: заметка, теги, время, внешний ID
						</summary>
						<div className={styles.financeFormExtraBody}>
							<div className={styles.financeFormRow}>
								<TimeField
									label='Время'
									value={time}
									onChangeValue={setTime}
									width='full'
								/>
								<TextField
									label='Внешний ID'
									value={externalId}
									onChangeValue={setExternalId}
									placeholder='ID из банка'
									width='full'
								/>
							</div>
							<TextField
								label='Заметка'
								value={note}
								onChangeValue={setNote}
								placeholder='Например, подарок'
								width='full'
							/>
							<TextField
								label='Теги через запятую'
								value={tags}
								onChangeValue={setTags}
								placeholder='работа, семья'
								width='full'
							/>
						</div>
					</details>
					{error ? (
						<FormMessage variant='error'>
							{error}
						</FormMessage>
					) : null}
				</form>
			</Modal.Body>
			<Modal.Footer>
				<Button
					type='button'
					tone='neutral'
					appearance='outline'
					size='lg'
					onClick={() => onOpenChange(false)}
				>
					Отмена
				</Button>
				<Button
					type='submit'
					form='finance-operation-form'
					
					size='lg'
				>
					Добавить
				</Button>
			</Modal.Footer>
		</Modal>
	);
}

export const PrivateFinanceApp: Story<Record<string, never>> = {
	name: 'Приватные финансы',
	render: function PrivateFinanceAppRender() {
		const [nav, setNav] = useState('overview');
		const [hideAmounts, setHideAmounts] = useState(false);
		const [transactions, setTransactions] = useState(FINANCE_INITIAL_TRANSACTIONS);
		const [addOpen, setAddOpen] = useState(false);
		const [opsQuery, setOpsQuery] = useState('');
		const [opsType, setOpsType] = useState<'all' | FinanceTransactionType>('all');
		const [opsCategory, setOpsCategory] = useState('all');
		const [opsAccount, setOpsAccount] = useState('all');
		const [opsSource, setOpsSource] = useState<'all' | FinanceTransactionSource>('all');
		const [opsPeriod, setOpsPeriod] = useState<'month' | '7d' | '30d' | 'all'>('month');
		const [opsEnvelope, setOpsEnvelope] = useState('all');
		const [reportPeriod, setReportPeriod] = useState<'month' | 'prev' | '3m'>('month');
		const [reportAccount, setReportAccount] = useState('all');
		const [importStep, setImportStep] = useState<'initial' | 'preview' | 'success'>('initial');
		const [importRows, setImportRows] = useState<FinanceImportRow[]>([]);
		const [importFileName, setImportFileName] = useState('sber_statement_dec.csv');
		const [importAccount, setImportAccount] = useState('main');
		const [importResult, setImportResult] = useState<{
			count: number;
			total: number;
			duplicates: number;
		} | null>(null);
		const {toasts, push, dismiss} = useToasts();
		const money = (value: number) => (hideAmounts ? '•••• ₽' : formatRub(value));
		const navTitle = FINANCE_NAV_LABELS[nav] ?? 'Обзор';

		const currentMonthTransactions = transactions.filter((transaction) => (
			transaction.date.startsWith(FINANCE_MONTH_KEY)
		));
		const recentTransactions = [...transactions]
			.sort((a, b) => b.date.localeCompare(a.date) || b.order - a.order)
			.slice(0, 5);
		const currentExpenseTotals = financeExpenseTotals(currentMonthTransactions);
		const spendGroups = financeSpendGroups(currentExpenseTotals);
		const spendTotal = Object.values(currentExpenseTotals).reduce((sum, value) => sum + value, 0);
		const monthOperationsLabel = `${currentMonthTransactions.length} ${financePlural(currentMonthTransactions.length, ['операция', 'операции', 'операций'])}`;
		const envelopeStats = FINANCE_ENVELOPES.map((envelope) => {
			const spent = financeEnvelopeSpent(currentMonthTransactions, envelope.categoryId);
			return {
				...envelope,
				category: financeCategory(envelope.categoryId),
				spent,
				remaining: envelope.funded - spent,
			};
		});
		const envelopesRemaining = envelopeStats.reduce((sum, envelope) => sum + envelope.remaining, 0);
		const envelopesSpent = envelopeStats.reduce((sum, envelope) => sum + envelope.spent, 0);
		const goalsSaved = FINANCE_GOALS.reduce((sum, goal) => sum + goal.saved, 0);
		const goalsTarget = FINANCE_GOALS.reduce((sum, goal) => sum + goal.target, 0);
		const goalsMonthly = FINANCE_GOALS.reduce((sum, goal) => {
			const left = Math.max(goal.target - goal.saved, 0);
			const months = goal.id === 'trip' ? 7 : goal.id === 'laptop' ? 10 : null;
			return sum + (months && left > 0 ? Math.ceil(left / months) : 0);
		}, 0);
		const goalStats = FINANCE_GOALS.map((goal) => ({
			...goal,
			percent: financePercent(goal.saved, goal.target),
		}));
		const filteredOperations = transactions
			.filter((transaction) => {
				if (opsType !== 'all' && transaction.type !== opsType) return false;
				if (opsCategory !== 'all' && transaction.categoryId !== opsCategory) return false;
				if (
					opsAccount !== 'all'
					&& transaction.accountId !== opsAccount
					&& transaction.toAccountId !== opsAccount
				) {
					return false;
				}
				if (opsSource !== 'all' && transaction.source !== opsSource) return false;
				if (opsEnvelope !== 'all') {
					const envelope = FINANCE_ENVELOPES.find((item) => item.id === opsEnvelope);
					if (!envelope || transaction.categoryId !== envelope.categoryId) return false;
				}
				if (opsPeriod !== 'all') {
					const diff = Math.round(
						(financeDate(FINANCE_TODAY).getTime() - financeDate(transaction.date).getTime()) / 86400000,
					);
					if (opsPeriod === '7d' && diff > 6) return false;
					if (opsPeriod === '30d' && diff > 29) return false;
					if (opsPeriod === 'month' && !transaction.date.startsWith(FINANCE_MONTH_KEY)) return false;
				}
				if (opsQuery.trim()) {
					const query = opsQuery.trim().toLowerCase();
					const haystack = [
						transaction.merchant,
						transaction.recipient ?? '',
						transaction.note ?? '',
						(transaction.tags ?? []).join(' '),
						financeCategory(transaction.categoryId).name,
						financeAccountName(transaction.accountId),
						String(transaction.amount),
					].join(' ').toLowerCase();
					if (!haystack.includes(query)) return false;
				}
				return true;
			})
			.sort((a, b) => b.date.localeCompare(a.date) || b.order - a.order);

		const renderOperations = () => {
			const expenses = filteredOperations
				.filter((transaction) => transaction.type === 'expense')
				.reduce((sum, transaction) => sum + transaction.amount, 0);
			const incomes = filteredOperations
				.filter((transaction) => transaction.type === 'income')
				.reduce((sum, transaction) => sum + transaction.amount, 0);
			const hasFilters = Boolean(
				opsQuery
				|| opsType !== 'all'
				|| opsCategory !== 'all'
				|| opsAccount !== 'all'
				|| opsSource !== 'all'
				|| opsPeriod !== 'month'
				|| opsEnvelope !== 'all',
			);
			const groups = financeGroupTransactionsByDate(filteredOperations);
			const resetFilters = () => {
				setOpsQuery('');
				setOpsType('all');
				setOpsCategory('all');
				setOpsAccount('all');
				setOpsSource('all');
				setOpsPeriod('month');
				setOpsEnvelope('all');
			};
			const categoryOptions = [
				{
					label: 'Все категории',
					value: 'all'
				},
				...FINANCE_CATEGORY_LIST.map((category) => ({
					label: category.name,
					value: category.id
				})),
				{
					label: 'Перевод',
					value: 'transfer'
				},
			];
			const accountOptions = [
				{
					label: 'Все счета',
					value: 'all'
				},
				...FINANCE_ACCOUNTS.map((account) => ({
					label: account.name,
					value: account.id
				})),
			];
			return (
				<>
					<DemoHeader
						crumbs='Декабрь 2026'
						title='Операции'
						description={`${transactions.length} ${financePlural(transactions.length, ['операция', 'операции', 'операций'])} за месяц. Импортированные и добавленные вручную — в одном списке.`}
						level={1}
						actions={(
							<Flex
								width='auto'
								align='center'
								gap='sm'
								wrap
							>
								<Button
									type='button'
									tone='neutral'
									appearance='outline'
									prefix={<IconUpload size={16} />}
									onClick={() => setNav('import')}
								>
									Импорт
								</Button>
								<Button
									type='button'
									
									prefix={<IconPlus size={16} />}
									onClick={() => setAddOpen(true)}
								>
									Добавить операцию
								</Button>
							</Flex>
						)}
					/>
					<Card className={`${styles.financeCard} ${styles.financeFilterCard}`}>
						<Flex
							align='end'
							gap='sm'
							wrap
						>
							<Flex.Item grow>
								<SearchField
									label='Поиск по операциям'
									placeholder='Поиск по операциям'
									value={opsQuery}
									onChange={(event) => setOpsQuery(event.target.value)}
									onClear={opsQuery ? () => setOpsQuery('') : undefined}
									width='full'
									size='sm'
								/>
							</Flex.Item>
							<SegmentedControl
								size='sm'
								aria-label='Тип операций'
								options={[
									{
										label: 'Все',
										value: 'all'
									},
									{
										label: 'Расходы',
										value: 'expense'
									},
									{
										label: 'Доходы',
										value: 'income'
									},
									{
										label: 'Переводы',
										value: 'transfer'
									},
								]}
								value={opsType}
								onChangeValue={(value) => setOpsType(value as 'all' | FinanceTransactionType)}
							/>
							<Select
								label='Категория'
								options={categoryOptions}
								value={opsCategory}
								onChangeValue={(value) => setOpsCategory(String(value))}
								size='sm'
								width='md'
							/>
							<Select
								label='Счёт'
								options={accountOptions}
								value={opsAccount}
								onChangeValue={(value) => setOpsAccount(String(value))}
								size='sm'
								width='md'
							/>
							<Select
								label='Источник'
								options={[
									{
										label: 'Все источники',
										value: 'all'
									},
									{
										label: 'Импорт',
										value: 'import'
									},
									{
										label: 'Вручную',
										value: 'manual'
									},
								]}
								value={opsSource}
								onChangeValue={(value) => setOpsSource(value as 'all' | FinanceTransactionSource)}
								size='sm'
								width='md'
							/>
							<Select
								label='Период'
								options={[
									{
										label: 'Этот месяц',
										value: 'month'
									},
									{
										label: '7 дней',
										value: '7d'
									},
									{
										label: '30 дней',
										value: '30d'
									},
									{
										label: 'Все время',
										value: 'all'
									},
								]}
								value={opsPeriod}
								onChangeValue={(value) => setOpsPeriod(value as 'month' | '7d' | '30d' | 'all')}
								size='sm'
								width='md'
							/>
							<Select
								label='Конверт'
								options={[
									{
										label: 'Все конверты',
										value: 'all'
									},
									...FINANCE_ENVELOPES.map((envelope) => ({
										label: financeCategory(envelope.categoryId).name,
										value: envelope.id
									})),
								]}
								value={opsEnvelope}
								onChangeValue={(value) => setOpsEnvelope(String(value))}
								size='sm'
								width='md'
							/>
							{hasFilters ? (
								<Link
									type='button'
									as='button'
									size='sm'
									onClick={resetFilters}
								>
									Сбросить
								</Link>
							) : null}
						</Flex>
					</Card>
					<FinanceSummaryStrip
						items={[
							{
								label: 'Расходы',
								value: `− ${money(expenses)}`
							},
							{
								label: 'Доходы',
								value: `+ ${money(incomes)}`,
								tone: 'success'
							},
							{
								label: 'Итог',
								value: financeSignedMoney(incomes - expenses, money),
								tone: incomes - expenses >= 0 ? 'success' : 'error'
							},
						]}
						note={`${filteredOperations.length} ${financePlural(filteredOperations.length, ['операция', 'операции', 'операций'])}`}
					/>
					<Card className={`${styles.financeCard} ${styles.financeOpsCard}`}>
						<div className={styles.financeOpsHead}>
							<Text
								size='xs'
								weight='semibold'
								color='muted'
							>
								Операция
							</Text>
							<Text
								size='xs'
								weight='semibold'
								color='muted'
							>
								Категория
							</Text>
							<Text
								size='xs'
								weight='semibold'
								color='muted'
							>
								Счёт
							</Text>
							<Text
								size='xs'
								weight='semibold'
								color='muted'
								className={styles.financeOpsHeadAmount}
							>
								Сумма
							</Text>
						</div>
						{filteredOperations.length === 0 ? (
							<EmptyState
								title='Ничего не найдено'
								description='Попробуйте изменить поиск или сбросить фильтры.'
								action={(
									<Button
										type='button'
										tone='neutral'
										appearance='outline'
										size='sm'
										onClick={resetFilters}
									>
										Сбросить фильтры
									</Button>
								)}
							/>
						) : groups.map(([date, dayTransactions]) => {
							const net = dayTransactions.reduce((sum, transaction) => {
								if (transaction.type === 'transfer') return sum;
								return sum + (transaction.type === 'income' ? transaction.amount : -transaction.amount);
							}, 0);
							return (
								<div key={date} className={styles.financeOpsGroup}>
									<Flex
										justify='between'
										align='center'
										gap='sm'
										className={styles.financeOpsDay}
									>
										<Flex
											width='auto'
											align='baseline'
											gap='sm'
										>
											<Text size='sm' weight='semibold'>
												{financeDayLabel(date)}
											</Text>
											<Text size='xs' color='muted'>
												{financeDateFull(date)}
											</Text>
										</Flex>
										<Text
											size='xs'
											color='muted'
											className={styles.financeNowrap}
										>
											{financeSignedMoney(net, money)}
										</Text>
									</Flex>
									{dayTransactions.map((transaction) => {
										const category = financeCategory(transaction.categoryId);
										const isTransfer = transaction.type === 'transfer';
										const fromAccount = financeAccountName(transaction.accountId);
										const toAccount = financeAccountName(transaction.toAccountId);
										const accountLabel = isTransfer ? `${fromAccount} → ${toAccount}` : fromAccount;
										return (
											<div key={transaction.id} className={styles.financeOpsRow}>
												<div className={styles.financeOpsMain}>
													<FinanceIconTile>
														{isTransfer ? <IconRetweet size={16} /> : category.icon}
													</FinanceIconTile>
													<Flex
														direction='column'
														gap='none'
														className={styles.financeRowMain}
													>
														<Text
															size='sm'
															weight='medium'
															className={styles.financeEllipsis}
														>
															{transaction.merchant}
														</Text>
														<Flex
															width='auto'
															align='center'
															gap='sm'
														>
															{transaction.source === 'import'
																? <IconUpload size={11} aria-hidden />
																: <IconPencil size={11} aria-hidden />}
															<Text size='xs' color='muted'>
																{financeSourceLabel(transaction.source)}
															</Text>
														</Flex>
													</Flex>
												</div>
												<Text
													size='sm'
													color='muted'
													className={styles.financeOpsCell}
												>
													{isTransfer ? 'Перевод' : category.name}
												</Text>
												<Text
													size='sm'
													color='muted'
													className={styles.financeOpsCell}
												>
													{accountLabel}
												</Text>
												<Text
													size='sm'
													weight='semibold'
													color={transaction.type === 'income' ? 'success' : undefined}
													className={`${styles.financeNowrap} ${styles.financeOpsAmount}`}
												>
													{isTransfer
														? `⇄ ${money(transaction.amount)}`
														: financeSignedMoney(
															transaction.type === 'income' ? transaction.amount : -transaction.amount,
															money,
														)}
												</Text>
											</div>
										);
									})}
								</div>
							);
						})}
						<Flex
							justify='between'
							align='center'
							gap='sm'
							className={styles.financeOpsFoot}
						>
							<Text size='xs' color='muted'>
								Показаны все операции за декабрь 2026
							</Text>
							<Text size='xs' color='muted'>
								{`${money(expenses + incomes)} оборот`}
							</Text>
						</Flex>
					</Card>
				</>
			);
		};

		const renderEnvelopes = () => (
			<>
				<DemoHeader
					crumbs='Резервы'
					title='Конверты'
					description='Каждый конверт — деньги, отложенные на свою категорию. Потраченное вычитается из конверта автоматически.'
					level={1}
					actions={(
						<Button
							type='button'
							
							prefix={<IconMail size={16} />}
							onClick={() => push('Распределение свободных сумм', 'info')}
						>
							Распределить свободные
						</Button>
					)}
				/>
				<FinanceSummaryStrip
					items={[
						{
							label: 'Свободно к распределению',
							value: money(83411)
						},
						{
							label: 'Осталось в конвертах',
							value: money(envelopesRemaining)
						},
						{
							label: 'Потрачено в этом месяце',
							value: money(envelopesSpent)
						},
					]}
					note={`${FINANCE_ENVELOPES.length} ${financePlural(FINANCE_ENVELOPES.length, ['конверт', 'конверта', 'конвертов'])} · деньги не блокируются в банке`}
				/>
				<div className={styles.financeEnvGrid}>
					{envelopeStats.map((envelope) => {
						const count = currentMonthTransactions.filter((transaction) => (
							transaction.type === 'expense'
							&& transaction.categoryId === envelope.categoryId
						)).length;
						return (
							<Card
								key={envelope.id}
								className={`${styles.financeCard} ${styles.financeEnvCard}`}
							>
								<Flex
									width='auto'
									align='center'
									gap='sm'
								>
									<FinanceIconTile>
										{envelope.category.icon}
									</FinanceIconTile>
									<Text
										size='md'
										weight='semibold'
										className={styles.financeRowMain}
									>
										{envelope.category.name}
									</Text>
									<IconChevronRight size={14} aria-hidden />
								</Flex>
								<Flex
									width='auto'
									align='baseline'
									gap='sm'
									className={styles.financeEnvMoney}
								>
									<Text
										className={styles.financeEnvLeft}
										size='xl'
										weight='bold'
										color={envelope.remaining < 0 ? 'error' : undefined}
									>
										{envelope.remaining < 0
											? `− ${money(Math.abs(envelope.remaining))}`
											: money(envelope.remaining)}
									</Text>
									<Text size='xs' color='muted'>
										{`из ${money(envelope.funded)}`}
									</Text>
								</Flex>
								<Progress
									className={styles.financeEnvProgress}
									percentage={financePercent(envelope.spent, envelope.funded)}
									size='sm'
									showValueText={false}
									aria-label={`Потрачено по конверту ${envelope.category.name}`}
								/>
								<Flex
									justify='between'
									align='center'
									gap='sm'
								>
									<Text size='xs' color='muted'>
										{`Потрачено ${money(envelope.spent)}`}
									</Text>
									<Text size='xs' color='muted'>
										{`${count} ${financePlural(count, ['операция', 'операции', 'операций'])}`}
									</Text>
								</Flex>
								<Flex
									justify='between'
									align='center'
									gap='sm'
									className={styles.financeEnvFooter}
								>
									<Text size='xs' color='muted'>
										{envelope.remaining < 0
											? `Перерасход ${money(Math.abs(envelope.remaining))}`
											: `Зарезервировано ${money(envelope.funded)}`}
									</Text>
									<FinanceLink
										prefix={<IconPlus size={14} />}
										onClick={() => push('Пополнение конверта', 'info')}
									>
										Пополнить
									</FinanceLink>
								</Flex>
							</Card>
						);
					})}
					<Box
						as='button'
						type='button'
						variant='secondary'
						radius='lg'
						className={styles.financeEnvNew}
						onClick={() => push('Новый конверт', 'info')}
					>
						<IconPlus size={24} aria-hidden />
						<Text size='sm' weight='medium'>
							Новый конверт
						</Text>
						<Text size='xs' color='muted'>
							Например, для «Кредиты»
						</Text>
					</Box>
				</div>
			</>
		);

		const renderImport = () => {
			const importSteps = [
				{
					title: 'Файл'
				},
				{
					title: 'Проверка'
				},
				{
					title: 'Готово'
				},
			];
			const startPreview = (fileName: string) => {
				setImportFileName(fileName);
				setImportRows(financeBuildImportRows(transactions));
				setImportResult(null);
				setImportStep('preview');
			};
			const updateImportRow = (id: string, patch: Partial<FinanceImportRow>) => {
				setImportRows((prev) => prev.map((row) => (row.id === id ? {
					...row,
					...patch
				} : row)));
			};

			if (importStep === 'success') {
				const result = importResult ?? {
					count: 0,
					total: 0,
					duplicates: 0
				};
				return (
					<>
						<DemoHeader
							crumbs='Готово'
							title='Импорт завершён'
							description='Данные добавлены в бюджет только на этом устройстве.'
							level={1}
						/>
						<Card className={styles.financeCard}>
							<Steps value={2} items={importSteps} />
							<Flex
								direction='column'
								align='center'
								gap='sm'
								className={styles.financeImportSuccess}
							>
								<span className={styles.financeSuccessMark} aria-hidden>
									<IconCheckmark size={28} />
								</span>
								<Title level={2}>
									{`Добавлено ${result.count} ${financePlural(result.count, ['операция', 'операции', 'операций'])}`}
								</Title>
								<Text
									size='sm'
									color='muted'
									className={styles.financeSuccessText}
								>
									Дубликаты не задвоили бюджет, категории сохранены. Всё можно поправить
									в разделе «Операции».
								</Text>
								<Flex
									width='auto'
									align='center'
									gap='xl'
									wrap
									className={styles.financeSuccessStats}
								>
									<Flex
										direction='column'
										align='center'
										gap='sm'
										width='auto'
									>
										<Text size='xs' color='muted'>
											Сумма
										</Text>
										<Text size='xl' weight='semibold'>
											{money(result.total)}
										</Text>
									</Flex>
									<Flex
										direction='column'
										align='center'
										gap='sm'
										width='auto'
									>
										<Text size='xs' color='muted'>
											Пропущено дубликатов
										</Text>
										<Text size='xl' weight='semibold'>
											{result.duplicates}
										</Text>
									</Flex>
									<Flex
										direction='column'
										align='center'
										gap='sm'
										width='auto'
									>
										<Text size='xs' color='muted'>
											Счёт
										</Text>
										<Text size='sm' weight='medium'>
											{financeAccountName(importAccount)}
										</Text>
									</Flex>
								</Flex>
								<Flex
									width='auto'
									align='center'
									gap='sm'
									wrap
								>
									<Button
										type='button'
										
										prefix={<IconViewList size={16} />}
										onClick={() => setNav('operations')}
									>
										Перейти к операциям
									</Button>
									<Button
										type='button'
										tone='neutral'
										appearance='outline'
										onClick={() => {
											setImportStep('initial');
											setImportRows([]);
											setImportResult(null);
										}}
									>
										Импортировать ещё
									</Button>
								</Flex>
								<Flex
									justify='between'
									align='center'
									gap='sm'
									className={styles.financeSuccessNext}
								>
									<Flex
										direction='column'
										gap='none'
										width='auto'
									>
										<Text size='sm' weight='medium'>
											Проверьте календарь
										</Text>
										<Text size='xs' color='muted'>
											Возможно, мы нашли новые регулярные платежи.
										</Text>
									</Flex>
									<FinanceLink
										postfix={<IconArrowRight size={14} />}
										onClick={() => setNav('calendar')}
									>
										Календарь
									</FinanceLink>
								</Flex>
							</Flex>
						</Card>
					</>
				);
			}

			if (importStep === 'preview') {
				const duplicates = importRows.filter((row) => row.exact).length;
				const probableRows = importRows.filter((row) => row.probable);
				const unresolved = probableRows.filter((row) => !row.resolution);
				const errors = importRows.filter((row) => row.error);
				const fresh = importRows.filter((row) => (
					!row.exact
					&& !row.error
					&& !(row.probable && row.resolution !== 'separate')
				));
				const selected = importRows.filter((row) => (
					row.selected && !row.exact && !row.error && row.resolution !== 'duplicate'
				));
				const selectedTotal = selected.reduce((sum, row) => sum + row.amount, 0);
				const allSelected = fresh.length > 0 && fresh.every((row) => row.selected);
				const freshIds = new Set(fresh.map((row) => row.id));
				const toggleAll = (checked: boolean) => {
					setImportRows((prev) => prev.map((row) => (
						freshIds.has(row.id) ? {
							...row,
							selected: checked
						} : row
					)));
				};
				const categoryOptions = FINANCE_CATEGORY_LIST
					.filter((category) => category.type === 'expense')
					.map((category) => ({
						label: category.name,
						value: category.id
					}));
				const confirmImport = () => {
					if (selected.length === 0 || unresolved.length > 0) return;
					const total = selected.reduce((sum, row) => sum + row.amount, 0);
					setTransactions((prev) => {
						const startOrder = prev.reduce(
							(max, transaction) => Math.max(max, transaction.order),
							-1,
						) + 1;
						const added = selected.map((row, index) => ({
							id: `imp-tx-${Date.now()}-${index}`,
							date: row.date,
							merchant: row.merchant,
							amount: row.amount,
							categoryId: row.categoryId,
							accountId: importAccount,
							source: 'import' as const,
							type: 'expense' as const,
							order: startOrder + index,
						}));
						return [...prev, ...added];
					});
					setImportResult({
						count: selected.length,
						total,
						duplicates: duplicates + probableRows.filter((row) => row.resolution === 'duplicate').length,
					});
					setImportStep('success');
					push(
						`Добавлено ${selected.length} ${financePlural(selected.length, ['операция', 'операции', 'операций'])}`,
						'success',
					);
				};
				return (
					<>
						<DemoHeader
							crumbs='Локальная обработка'
							title='Проверьте операции'
							description='Всё можно поправить до импорта: снимите галочку или измените категорию.'
							level={1}
							actions={(
								<Button
									type='button'
									tone='neutral'
									appearance='outline'
									prefix={<IconUpload size={16} />}
									onClick={() => setImportStep('initial')}
								>
									Другой файл
								</Button>
							)}
						/>
						<Steps value={1} items={importSteps} />
						<Card className={`${styles.financeCard} ${styles.financeImportPreview}`}>
							<Flex
								width='auto'
								align='center'
								gap='sm'
								className={styles.financeFileBanner}
							>
								<span className={styles.financeFileIcon} aria-hidden>
									<IconDocument size={19} />
								</span>
								<Flex
									direction='column'
									gap='none'
									className={styles.financeRowMain}
								>
									<Text
										size='sm'
										weight='semibold'
										className={styles.financeEllipsis}
									>
										{importFileName}
									</Text>
									<Flex
										width='auto'
										align='center'
										gap='sm'
									>
										<IconCheckmark size={12} aria-hidden />
										<Text size='xs' color='muted'>
											24 КБ · обработан на устройстве
										</Text>
									</Flex>
								</Flex>
								<FinanceLink onClick={() => setImportStep('initial')}>
									Отменить
								</FinanceLink>
							</Flex>
							<Flex
								align='center'
								gap='lg'
								wrap
								className={styles.financeImportStatRow}
							>
								<Flex
									direction='column'
									gap='sm'
									width='auto'
								>
									<Text size='xs' color='muted'>
										Найдено
									</Text>
									<Text size='xl' weight='semibold'>
										{importRows.length}
									</Text>
								</Flex>
								<Flex
									direction='column'
									gap='sm'
									width='auto'
								>
									<Text size='xs' color='muted'>
										Новых
									</Text>
									<Text size='xl' weight='semibold'>
										{fresh.length}
									</Text>
								</Flex>
								<Flex
									direction='column'
									gap='sm'
									width='auto'
								>
									<Text size='xs' color='muted'>
										Точных дублей
									</Text>
									<Text size='xl' weight='semibold'>
										{duplicates}
									</Text>
								</Flex>
								<Flex
									direction='column'
									gap='sm'
									width='auto'
								>
									<Text size='xs' color='muted'>
										Вероятных
									</Text>
									<Text
										size='xl'
										weight='semibold'
										color={probableRows.length ? 'warning' : undefined}
									>
										{probableRows.length}
									</Text>
								</Flex>
								<Flex
									direction='column'
									gap='sm'
									width='auto'
								>
									<Text size='xs' color='muted'>
										Ошибок
									</Text>
									<Text
										size='xl'
										weight='semibold'
										color={errors.length ? 'error' : undefined}
									>
										{errors.length}
									</Text>
								</Flex>
								<Flex
									direction='column'
									gap='sm'
									width='auto'
								>
									<Text size='xs' color='muted'>
										Сумма выбранных
									</Text>
									<Text size='xl' weight='semibold'>
										{money(selectedTotal)}
									</Text>
								</Flex>
								<Flex
									width='auto'
									align='center'
									gap='sm'
									className={styles.financeImportAccount}
								>
									<Text size='xs' color='muted'>
										Зачислить на счёт
									</Text>
									<Select
										aria-label='Счёт для импорта'
										options={FINANCE_ACCOUNTS.map((account) => ({
											label: account.name,
											value: account.id
										}))}
										value={importAccount}
										onChangeValue={(value) => setImportAccount(String(value))}
										size='sm'
										width='md'
									/>
								</Flex>
							</Flex>
							<div className={styles.financeImportTableWrap}>
								<div className={styles.financeImportTable}>
									<div className={styles.financeImportHead}>
										<Checkbox
											labelVisibility='hidden'
											aria-label='Выбрать все новые операции'
											checked={allSelected}
											onChangeValue={toggleAll}
										/>
										<Text
											size='xs'
											weight='semibold'
											color='muted'
										>
											Дата
										</Text>
										<Text
											size='xs'
											weight='semibold'
											color='muted'
										>
											Операция
										</Text>
										<Text
											size='xs'
											weight='semibold'
											color='muted'
										>
											Категория
										</Text>
										<Text
											size='xs'
											weight='semibold'
											color='muted'
											className={styles.financeOpsHeadAmount}
										>
											Сумма
										</Text>
									</div>
									{importRows.map((row) => {
										const rowDisabled = row.exact
											|| Boolean(row.error)
											|| (row.probable && row.resolution !== 'separate');
										return (
											<div key={row.id} className={styles.financeImportRow}>
												<Checkbox
													labelVisibility='hidden'
													aria-label={`Импортировать ${row.merchant}`}
													checked={row.selected}
													disabled={rowDisabled}
													onChangeValue={(checked) => updateImportRow(row.id, {
														selected: checked
													})}
												/>
												<Text size='xs' color='muted'>
													{financeDateShort(row.date)}
												</Text>
												<Flex
													direction='column'
													gap='none'
													className={styles.financeRowMain}
												>
													<Text
														size='sm'
														weight='medium'
														className={styles.financeEllipsis}
													>
														{row.merchant}
													</Text>
													{row.error ? (
														<Text size='xs' color='error'>
															{row.error}
														</Text>
													) : null}
													{row.exact ? (
														<Text size='xs' color='warning'>
															точный дубликат
														</Text>
													) : null}
													{row.probable ? (
														<Text size='xs' color='warning'>
															{row.resolution === 'duplicate'
																? 'вероятный дубликат · пропущен'
																: row.resolution === 'separate'
																	? 'вероятный дубликат · отдельная'
																	: 'вероятный дубликат'}
														</Text>
													) : null}
													{row.probable && !row.resolution ? (
														<Flex
															width='auto'
															align='center'
															gap='sm'
															wrap
															className={styles.financeImportResolve}
														>
															<Button
																type='button'
																tone='brand'
																appearance='soft'
																size='sm'
																onClick={() => updateImportRow(row.id, {
																	resolution: 'duplicate',
																	selected: false
																})}
															>
																Это дубликат
															</Button>
															<Button
																type='button'
																tone='neutral'
																appearance='outline'
																size='sm'
																onClick={() => updateImportRow(row.id, {
																	resolution: 'separate',
																	selected: true
																})}
															>
																Отдельная
															</Button>
														</Flex>
													) : null}
												</Flex>
												<Select
													aria-label={`Категория для ${row.merchant}`}
													options={categoryOptions}
													value={row.categoryId}
													onChangeValue={(value) => updateImportRow(row.id, {
														categoryId: String(value)
													})}
													disabled={Boolean(row.error) || row.exact}
													size='sm'
													width='full'
												/>
												<Flex
													direction='column'
													gap='none'
													align='end'
												>
													<Text
														size='sm'
														weight='semibold'
														className={styles.financeNowrap}
													>
														{row.error ? '—' : `− ${money(row.amount)}`}
													</Text>
													<Text size='xs' color='muted'>
														{row.error
															? 'ошибка'
															: row.exact
																? 'точный дубль'
																: row.probable
																	? (row.resolution === 'separate'
																		? 'отдельная'
																		: row.resolution === 'duplicate' ? 'дубль' : 'решение')
																	: 'новая'}
													</Text>
												</Flex>
											</div>
										);
									})}
								</div>
							</div>
							<Flex
								width='auto'
								align='center'
								gap='sm'
								className={styles.financeImportNoteLine}
							>
								<IconLock size={12} aria-hidden />
								<Text size='xs' color='muted'>
									Файл обрабатывается на устройстве. Прототип показывает демонстрационный разбор.
								</Text>
							</Flex>
							<Flex
								justify='between'
								align='center'
								gap='md'
								wrap
								className={styles.financeImportFooter}
							>
								<Text size='sm' color='muted'>
									{`Выбрано ${selected.length} из ${fresh.length} новых · ${duplicates} ${financePlural(duplicates, ['точный дубликат', 'точных дубликата', 'точных дубликатов'])} · ${probableRows.length} ${financePlural(probableRows.length, ['вероятный', 'вероятных', 'вероятных'])} · ${errors.length} ${financePlural(errors.length, ['ошибка', 'ошибки', 'ошибок'])}${unresolved.length ? ` · решите по ${unresolved.length}` : ''}`}
								</Text>
								<Flex
									width='auto'
									align='center'
									gap='sm'
									wrap
								>
									<Button
										type='button'
										tone='neutral'
										appearance='outline'
										size='sm'
										onClick={() => setImportStep('initial')}
									>
										Отмена
									</Button>
									<Button
										type='button'
										
										size='sm'
										prefix={<IconCheckmark size={14} />}
										disabled={selected.length === 0 || unresolved.length > 0}
										onClick={confirmImport}
									>
										{`Импортировать ${selected.length} ${financePlural(selected.length, ['операцию', 'операции', 'операций'])}`}
									</Button>
								</Flex>
							</Flex>
						</Card>
					</>
				);
			}

			return (
				<>
					<DemoHeader
						crumbs='Локальная обработка'
						title='Импорт выписки'
						description='Загрузите CSV или PDF — приложение найдёт операции, дубликаты и регулярные платежи. Без пароля от банка.'
						level={1}
						actions={(
							<Button
								type='button'
								tone='neutral'
								appearance='outline'
								prefix={<IconHelp size={16} />}
								onClick={() => push('Импорт работает локально', 'info')}
							>
								Как это работает
							</Button>
						)}
					/>
					<Steps value={0} items={importSteps} />
					<div className={styles.financeImportGrid}>
						<Card className={`${styles.financeCard} ${styles.financeImportMain}`}>
							<UploadZone
								multiple={false}
								accept='.csv,.pdf,text/csv,application/pdf'
								className={styles.financeDropzone}
								onChangeValue={(files) => startPreview(files[0]?.name ?? 'statement.csv')}
							>
								{(openFileDialog) => (
									<Flex
										direction='column'
										align='center'
										gap='sm'
										className={styles.financeDropzoneInner}
									>
										<span className={styles.financeDropzoneIcon} aria-hidden>
											<IconUpload size={26} />
										</span>
										<Title level={3}>
											Перетащите выписку сюда
										</Title>
										<Text
											size='sm'
											color='muted'
											className={styles.financeDropzoneText}
										>
											CSV или PDF, до 10 МБ. Файл обрабатывается на этом устройстве
											и никуда не отправляется.
										</Text>
										<Flex
											width='auto'
											align='center'
											gap='sm'
											wrap
											className={styles.financeDropzoneActions}
										>
											<Button
												type='button'
												
												prefix={<IconDocument size={16} />}
												onClick={openFileDialog}
											>
												Выбрать файл
											</Button>
											<Button
												type='button'
												tone='neutral'
												appearance='outline'
												onClick={() => startPreview('sber_statement_dec.csv')}
											>
												Попробовать на примере
											</Button>
										</Flex>
										<Text size='xs' color='muted'>
											Сбер · Т-Банк · Альфа-Банк · ВТБ · универсальный CSV
										</Text>
									</Flex>
								)}
							</UploadZone>
						</Card>
						<aside className={styles.financeImportAside}>
							<Card className={styles.financeCard}>
								<Flex
									width='auto'
									align='center'
									gap='sm'
								>
									<span className={styles.financePrivacyIcon} aria-hidden>
										<IconLock size={16} />
									</span>
									<Flex
										direction='column'
										gap='none'
										width='auto'
									>
										<Text size='sm' weight='semibold'>
											Файл не покидает устройство
										</Text>
										<Text size='xs' color='muted'>
											Без загрузки на сервер
										</Text>
									</Flex>
								</Flex>
								<Flex
									direction='column'
									gap='sm'
									className={styles.financeCheckList}
								>
									{['Выписка разбирается локально', 'Дубликаты не добавляются', 'Категории можно проверить и изменить',].map((item) => (
										<Flex
											key={item}
											width='auto'
											align='start'
											gap='sm'
										>
											<IconCheckmark size={14} aria-hidden />
											<Text size='xs' color='muted'>
												{item}
											</Text>
										</Flex>
									))}
								</Flex>
							</Card>
							<Card className={styles.financeCard}>
								<FinanceCardHead title='Что будет дальше' />
								{[
									{
										num: 1,
										title: 'Проверим операции',
										text: 'Найдём повторы и предложим категории'
									},
									{
										num: 2,
										title: 'Добавим в бюджет',
										text: 'Расходы попадут в конверты и отчёты'
									},
									{
										num: 3,
										title: 'Найдём подписки',
										text: 'Регулярные платежи появятся в календаре'
									},
								].map((step) => (
									<Flex
										key={step.num}
										width='auto'
										align='start'
										gap='sm'
										className={styles.financeAsideStep}
									>
										<span className={styles.financeAsideStepNum}>
											{step.num}
										</span>
										<Flex
											direction='column'
											gap='none'
											width='auto'
										>
											<Text size='sm' weight='medium'>
												{step.title}
											</Text>
											<Text size='xs' color='muted'>
												{step.text}
											</Text>
										</Flex>
									</Flex>
								))}
							</Card>
							<Card className={styles.financeCard}>
								<FinanceCardHead
									title='Какие файлы подойдут'
									subtitle='CSV из интернет-банка или PDF-выписка с текстовым слоем. Ограничение — 10 МБ.'
								/>
								<Flex
									width='auto'
									align='center'
									gap='sm'
									wrap
									className={styles.financeBankChips}
								>
									{[
'Сбер',
'Т-Банк',
'Альфа',
'ВТБ',
'PDF · бета'
].map((label) => (
										<Chip
											key={label}
											mode='tag'
											size='sm'
											
										>
											{label}
										</Chip>
									))}
								</Flex>
								<FinanceLink onClick={() => push('PDF без текстового слоя', 'info')}>
									PDF без текстового слоя?
								</FinanceLink>
							</Card>
							<Card className={styles.financeCard}>
								<FinanceCardHead title='Сохранённые профили' />
								<Flex
									width='auto'
									align='center'
									gap='sm'
									wrap
								>
									{['Сбер', 'Т-Банк', 'Универсальный CSV'].map((label) => (
										<Chip
											key={label}
											mode='tag'
											size='sm'
											
										>
											{label}
										</Chip>
									))}
								</Flex>
								<Flex
									width='auto'
									align='start'
									gap='sm'
									className={styles.financeImportHint}
								>
									<IconInformation size={14} aria-hidden />
									<Text size='xs' color='muted'>
										Профиль хранит сопоставление колонок выбранного банка.
									</Text>
								</Flex>
							</Card>
						</aside>
					</div>
				</>
			);
		};

		const renderReports = () => {
			const reportMonthTransactions = reportAccount === 'all'
				? currentMonthTransactions
				: currentMonthTransactions.filter((transaction) => (
					transaction.accountId === reportAccount || transaction.toAccountId === reportAccount
				));
			const reportMonthIncome = reportMonthTransactions
				.filter((transaction) => transaction.type === 'income')
				.reduce((sum, transaction) => sum + transaction.amount, 0);
			const reportMonthExpense = reportMonthTransactions
				.filter((transaction) => transaction.type === 'expense')
				.reduce((sum, transaction) => sum + transaction.amount, 0);
			const reportMonthTotals = financeExpenseTotals(reportMonthTransactions);
			const reportLabel = reportPeriod === 'month'
				? 'этот месяц'
				: reportPeriod === 'prev' ? 'прошлый месяц' : '3 месяца';
			let income = reportMonthIncome;
			let expense = reportMonthExpense;
			let totals = reportMonthTotals;
			let previous: {
				income: number;
				expense: number;
			} | null = {
				income: FINANCE_REPORT_PREV.income,
				expense: FINANCE_REPORT_PREV.expense
			};
			if (reportPeriod === 'prev') {
				income = FINANCE_REPORT_PREV.income;
				expense = FINANCE_REPORT_PREV.expense;
				totals = FINANCE_REPORT_PREV.totals;
				previous = {
					income: FINANCE_REPORT_BEFORE_PREV.income,
					expense: FINANCE_REPORT_BEFORE_PREV.expense
				};
			} else if (reportPeriod === '3m') {
				income = reportMonthIncome + FINANCE_REPORT_PREV.income + FINANCE_REPORT_BEFORE_PREV.income;
				expense = reportMonthExpense + FINANCE_REPORT_PREV.expense + FINANCE_REPORT_BEFORE_PREV.expense;
				totals = financeMergeTotals(
					reportMonthTotals,
					FINANCE_REPORT_PREV.totals,
					FINANCE_REPORT_BEFORE_PREV.totals,
				);
				previous = null;
			}
			const saved = income - expense;
			const savingsRate = income > 0 ? Math.round((saved / income) * 100) : 0;
			const incomeDelta = previous ? financeDeltaPercent(income, previous.income) : 0;
			const expenseDelta = previous ? financeDeltaPercent(expense, previous.expense) : 0;
			const previousSaved = previous ? previous.income - previous.expense : 0;
			const savedDelta = previous ? financeDeltaPercent(saved, previousSaved) : 0;
			const groups = financeSpendGroups(totals);
			const topGroup = groups[0];
			const topShare = topGroup && expense > 0
				? Math.round((topGroup.value / expense) * 100)
				: 0;
			const payeesMap = new Map<string, {
				name: string;
				amount: number;
				count: number;
			}>();
			currentMonthTransactions
				.filter((transaction) => transaction.type === 'expense')
				.forEach((transaction) => {
					const item = payeesMap.get(transaction.merchant) ?? {
						name: transaction.merchant,
						amount: 0,
						count: 0
					};
					item.amount += transaction.amount;
					item.count += 1;
					payeesMap.set(transaction.merchant, item);
				});
			const payees = [...payeesMap.values()]
				.sort((a, b) => b.amount - a.amount)
				.slice(0, 5);
			const reportEyebrow = reportPeriod === 'month'
				? 'Декабрь 2026'
				: reportPeriod === 'prev' ? 'Ноябрь 2026' : '3 месяца';
			const reportDescription = `Доходы, расходы и категории · ${reportLabel}. `
				+ 'Без оценок или осуждения — только факты.';
			const accountNote = reportAccount !== 'all' && reportPeriod !== 'month'
				? 'Выбранный счёт влияет только на текущий месяц; прошлые суммы — агрегат.'
				: '';
			const deltaNode = (value: number, invert = false, suffix = '') => {
				if (value === 0) {
					return (
						<Text size='xs' color='muted'>
							без изменений
						</Text>
					);
				}
				const good = invert ? value < 0 : value > 0;
				return (
					<Flex
						width='auto'
						align='center'
						gap='sm'
						wrap
					>
						<Text
							size='xs'
							weight='medium'
							color={good ? 'success' : 'error'}
						>
							{`${value > 0 ? '↑' : '↓'} ${value > 0 ? '+' : '−'}${Math.abs(value)}%`}
						</Text>
						{suffix ? (
							<Text size='xs' color='muted'>
								{suffix}
							</Text>
						) : null}
					</Flex>
				);
			};
			const statFoot = (
				delta: number,
				invert: boolean,
				suffix: string,
				absolute: number,
			) => (
				<Flex
					width='auto'
					align='center'
					gap='sm'
					wrap
				>
					{previous
						? deltaNode(delta, invert, suffix)
						: (
							<Text size='xs' color='muted'>
								{suffix || 'за выбранный период'}
							</Text>
						)}
					{previous ? (
						<Text size='xs' color='muted'>
							{financeSignedMoney(absolute, money)}
						</Text>
					) : null}
				</Flex>
			);
			const topGroupInsight = topGroup
				? `Больше всего ушло на ${topGroup.label.toLowerCase()} — ${topShare}% расходов.`
				: 'Пока нет расходов для анализа.';
			const expenseInsight = previous
				? (
					expenseDelta === 0
						? 'Расходы остались на уровне прошлого месяца.'
						: `Расходы ${expenseDelta < 0 ? 'ниже' : 'выше'} прошлого месяца на ${Math.abs(expenseDelta)}%.`
				)
				: 'Расходы показаны за выбранный период.';
			const savingsInsight = `Вы отложили ${savingsRate}% дохода за выбранный период. `
				+ 'Спокойный темп — тоже результат.';
			const recurringInsight = `Регулярные платежи занимают ${money(60147)} в месяц. `
				+ 'Они уже учтены в календаре.';
			return (
				<>
					<DemoHeader
						crumbs={reportEyebrow}
						title='Отчёты'
						description={reportDescription}
						level={1}
						actions={(
							<Button
								type='button'
								tone='neutral'
								appearance='outline'
								prefix={<IconDownload size={16} />}
								onClick={() => push('CSV отчёта подготовлен', 'success')}
							>
								Скачать CSV
							</Button>
						)}
					/>
					<Card className={`${styles.financeCard} ${styles.financeReportFilters}`}>
						<Flex
							width='auto'
							align='center'
							gap='sm'
							wrap
						>
							<SegmentedControl
								size='sm'
								aria-label='Период отчёта'
								options={[
									{
										label: 'Этот месяц',
										value: 'month'
									},
									{
										label: 'Прошлый месяц',
										value: 'prev'
									},
									{
										label: '3 месяца',
										value: '3m'
									},
								]}
								value={reportPeriod}
								onChangeValue={(value) => setReportPeriod(value as 'month' | 'prev' | '3m')}
							/>
							<Select
								label='Счёт'
								options={[
									{
										label: 'Все счета',
										value: 'all'
									},
									...FINANCE_ACCOUNTS.map((account) => ({
										label: account.name,
										value: account.id
									})),
								]}
								value={reportAccount}
								onChangeValue={(value) => setReportAccount(String(value))}
								size='sm'
								width='md'
							/>
							<Text
								size='xs'
								color='muted'
								className={styles.financeReportMeta}
							>
								{reportAccount === 'all' ? '₽ · все счета учтены' : '₽ · выбран один счёт'}
							</Text>
						</Flex>
					</Card>
					{accountNote ? (
						<Flex
							width='auto'
							align='start'
							gap='sm'
							className={styles.financeImportHint}
						>
							<IconInformation size={14} aria-hidden />
							<Text size='xs' color='muted'>
								{accountNote}
							</Text>
						</Flex>
					) : null}
					<div className={styles.financeReportStats}>
						<FinanceStatCard
							label='Доходы'
							icon={<IconDownload size={14} aria-hidden />}
							value={money(income)}
							foot={statFoot(incomeDelta, false, 'к прошлому месяцу', income - (previous?.income ?? income))}
						/>
						<FinanceStatCard
							label='Расходы'
							icon={<IconUpload size={14} aria-hidden />}
							value={money(expense)}
							foot={statFoot(expenseDelta, true, 'к прошлому месяцу', expense - (previous?.expense ?? expense))}
						/>
						<FinanceStatCard
							label='Отложено'
							icon={<IconLock size={14} aria-hidden />}
							value={money(saved)}
							foot={statFoot(savedDelta, false, `· ${savingsRate}% дохода`, saved - previousSaved)}
						/>
					</div>
					<Card className={`${styles.financeCard} ${styles.financeChartCard}`}>
						<FinanceCardHead
							title='Доходы и расходы'
							subtitle='Последние 6 месяцев · в тысячах ₽'
						/>
						<BarChart
							height={240}
							categories={[
'Июл',
'Авг',
'Сен',
'Окт',
'Ноя',
'Дек'
]}
							datasets={[
								{
									name: 'Доходы',
									data: [
148,
151.2,
149,
156.5,
150.8,
152.4
]
								},
								{
									name: 'Расходы',
									data: [
96.4,
102.1,
94.8,
99.3,
104.8,
97.158
]
								},
							]}
						/>
						<Flex
							width='auto'
							align='center'
							gap='sm'
							className={styles.financeChartNote}
						>
							<IconInformation size={12} aria-hidden />
							<Text size='xs' color='muted'>
								Наведите на столбик, чтобы увидеть точную сумму.
							</Text>
						</Flex>
					</Card>
					<div className={styles.financeReportBottom}>
						<Card className={styles.financeCard}>
							<FinanceCardHead
								title='Куда ушли деньги'
								subtitle={`${money(expense)} · ${reportLabel}`}
							/>
							<div className={styles.financeCategoryLayout}>
								<DonutChart
									className={styles.financeDonut}
									size={172}
									thickness={20}
									showLegend={false}
									centerValue={money(expense)}
									centerLabel={reportLabel}
									segments={groups}
								/>
								<div className={styles.financeCategoryLegend}>
									{groups.map((group) => (
										<Flex
											key={group.label}
											width='auto'
											align='center'
											gap='sm'
											className={styles.financeCategoryRow}
										>
											<span
												className={styles.financeLegendDot}
												style={{backgroundColor: group.color}}
												aria-hidden
											/>
											<Text
												size='xs'
												color='muted'
												className={styles.financeLegendName}
											>
												{group.label}
											</Text>
											<span
												className={styles.financeCategoryLine}
												aria-hidden
											>
												<span
													style={{
														width: `${financePercent(group.value, expense)}%`,
														backgroundColor: group.color,
													}}
												/>
											</span>
											<Text
												size='xs'
												weight='semibold'
												className={styles.financeNowrap}
											>
												{money(group.value)}
											</Text>
											<Text
												size='xs'
												color='muted'
												className={styles.financeLegendPercent}
											>
												{`${financePercent(group.value, expense)}%`}
											</Text>
										</Flex>
									))}
								</div>
							</div>
						</Card>
						<Card className={styles.financeCard}>
							<FinanceCardHead title='Коротко' subtitle='Что видно по цифрам' />
							{[
								{
									icon: <IconGraphBar size={16} />,
									text: topGroupInsight
								},
								{
									icon: <IconGraphLine size={16} />,
									text: expenseInsight
								},
								{
									icon: <IconLock size={16} />,
									text: savingsInsight
								},
								{
									icon: <IconRetweet size={16} />,
									text: recurringInsight
								},
							].map((insight, index) => (
								<Flex
									key={index}
									width='auto'
									align='start'
									gap='sm'
									className={styles.financeInsightRow}
								>
									<span className={styles.financeInsightIcon} aria-hidden>
										{insight.icon}
									</span>
									<Text size='xs' color='muted'>
										{insight.text}
									</Text>
								</Flex>
							))}
							<Flex
								justify='between'
								align='center'
								gap='sm'
								className={styles.financeInsightsFoot}
							>
								<FinanceLink
									postfix={<IconArrowRight size={14} />}
									onClick={() => setNav('calendar')}
								>
									Проверить платежи
								</FinanceLink>
							</Flex>
						</Card>
					</div>
					<div className={styles.financeReportExtra}>
						<Card className={styles.financeCard}>
							<FinanceCardHead
								title='Получатели'
								subtitle='Крупнейшие получатели за текущий месяц'
							/>
							<div className={styles.financeRows}>
								{payees.length ? payees.map((payee, index) => (
									<Flex
										key={payee.name}
										width='auto'
										align='center'
										gap='sm'
										className={styles.financePayeeRow}
									>
										<span className={styles.financePayeeRank}>
											{index + 1}
										</span>
										<Text size='sm' className={styles.financeRowMain}>
											{payee.name}
										</Text>
										<Text
											size='xs'
											color='muted'
											className={styles.financeNowrap}
										>
											{`${payee.count} ${financePlural(payee.count, ['операция', 'операции', 'операций'])}`}
										</Text>
										<Text
											size='sm'
											weight='semibold'
											className={styles.financeNowrap}
										>
											{money(payee.amount)}
										</Text>
									</Flex>
								)) : (
									<Text size='sm' color='muted'>
										Пока нет расходов.
									</Text>
								)}
							</div>
						</Card>
						<Card className={styles.financeCard}>
							<FinanceCardHead
								title='Подписки и регулярные платежи'
								subtitle='Только подтверждённые записи'
							/>
							<div className={styles.financeRows}>
								{FINANCE_SUBSCRIPTIONS.slice(0, 6).map((item) => (
									<div key={item.id} className={styles.financeListRow}>
										<FinanceIconTile>
											{item.icon}
										</FinanceIconTile>
										<Flex
											direction='column'
											gap='none'
											className={styles.financeRowMain}
										>
											<Text
												size='sm'
												weight='medium'
												className={styles.financeEllipsis}
											>
												{item.title}
											</Text>
											<Text size='xs' color='muted'>
												{item.meta}
											</Text>
										</Flex>
										<Text
											size='sm'
											weight='semibold'
											className={styles.financeNowrap}
										>
											{money(item.amount)}
										</Text>
									</div>
								))}
							</div>
						</Card>
					</div>
				</>
			);
		};

		const handleAddTransaction = (input: FinanceTransactionInput) => {
			setTransactions((prev) => {
				const nextOrder = prev.reduce(
					(max, transaction) => Math.max(max, transaction.order),
					-1,
				) + 1;
				return [
					...prev,
					{
						...input,
						id: `tx-${Date.now()}`,
						source: 'manual' as const,
						order: nextOrder,
					},
				];
			});
			setAddOpen(false);
			push('Операция добавлена', 'success');
		};

		return (
			<Sidebar.Provider
				value={nav}
				onChangeValue={setNav}
				mobileBreakpoint={1024}
				aria-label='Разделы приложения'
			>
				<div className={styles.financeShell}>
					<Sidebar className={styles.financeSidebar}>
						<Sidebar.Header>
							<Flex
								width='auto'
								align='center'
								gap='sm'
								className={styles.financeBrand}
							>
								<span className={styles.financeBrandMark} aria-hidden>
									<IconWallet size={18} />
								</span>
								<Flex
									direction='column'
									gap='none'
									width='auto'
									className={styles.financeBrandText}
								>
									<Text size='md' weight='bold'>
										тихо
									</Text>
									<Text
										size='xs'
										color='muted'
										className={styles.financeBrandCaption}
									>
										приватные финансы
									</Text>
								</Flex>
								<Badge
									position='standalone'
									size='sm'
									tone='neutral'
									label='демо'
								/>
							</Flex>
						</Sidebar.Header>
						<Sidebar.Content>
							<Sidebar.Group>
								<Sidebar.GroupLabel>
									Деньги
								</Sidebar.GroupLabel>
								<Sidebar.Item value='overview' icon={<IconViewApps size={18} />}>
									Обзор
								</Sidebar.Item>
								<Sidebar.Item value='operations' icon={<IconViewList size={18} />}>
									Операции
								</Sidebar.Item>
								<Sidebar.Item value='import' icon={<IconUpload size={18} />}>
									Импорт
								</Sidebar.Item>
							</Sidebar.Group>
							<Sidebar.Group>
								<Sidebar.GroupLabel>
									Планирование
								</Sidebar.GroupLabel>
								<Sidebar.Item
									value='calendar'
									icon={<IconCalendar size={18} />}
									badge='1'
								>
									Календарь
								</Sidebar.Item>
								<Sidebar.Item value='envelopes' icon={<IconMail size={18} />}>
									Конверты
								</Sidebar.Item>
								<Sidebar.Item value='goals' icon={<IconFlag size={18} />}>
									Цели
								</Sidebar.Item>
								<Sidebar.Item value='reports' icon={<IconGraphBar size={18} />}>
									Отчёты
								</Sidebar.Item>
							</Sidebar.Group>
							<Sidebar.Group className={styles.financeSettingsGroup}>
								<Sidebar.Item value='settings' icon={<IconGear size={18} />}>
									Настройки
								</Sidebar.Item>
							</Sidebar.Group>
						</Sidebar.Content>
						<Sidebar.Footer>
							<Box
								as='button'
								type='button'
								variant='secondary'
								radius='lg'
								className={styles.financePrivacyCard}
							>
								<Flex align='center' gap='sm'>
									<span className={styles.financePrivacyIcon} aria-hidden>
										<IconLock size={16} />
									</span>
									<Flex.Item grow>
										<Flex
											direction='column'
											gap='none'
											width='auto'
										>
											<Text size='sm' weight='medium'>
												Только на устройстве
											</Text>
											<Text size='xs' color='muted'>
												Без паролей от банка
											</Text>
										</Flex>
									</Flex.Item>
									<IconChevronRight size={14} aria-hidden />
								</Flex>
							</Box>
							<Text
								size='xs'
								color='muted'
								className={styles.financeSidebarMeta}
							>
								Прототип · вымышленные данные
							</Text>
						</Sidebar.Footer>
					</Sidebar>

					<div className={styles.financeMain}>
						<header className={styles.financeTopbar}>
							<Flex
								width='auto'
								align='center'
								gap='sm'
							>
								<Sidebar.MobileTrigger />
								<Flex
									width='auto'
									align='center'
									gap='sm'
								>
									<Text size='sm' color='muted'>
										тихо
									</Text>
									<Text size='sm' color='muted'>
										/
									</Text>
									<Text size='sm' weight='medium'>
										{navTitle}
									</Text>
								</Flex>
							</Flex>
							<Flex
								width='auto'
								align='center'
								gap='sm'
							>
								<ButtonIcon
									tone='neutral'
									appearance='ghost'
									aria-label='Как устроено приложение'
									icon={<IconHelp size={18} />}
								/>
								<ButtonIcon
									tone='neutral'
									appearance='ghost'
									aria-label={hideAmounts ? 'Показать суммы' : 'Скрыть суммы'}
									active={hideAmounts}
									icon={hideAmounts ? <IconPreviewOff size={18} /> : <IconPreview size={18} />}
									onClick={() => setHideAmounts((prev) => !prev)}
								/>
								<ButtonIcon
									tone='neutral'
									appearance='ghost'
									aria-label='Переключить тему'
									icon={<IconBrightnessMedium size={18} />}
								/>
								<Chip
									mode='tag'
									size='sm'
									
									icon={<IconLock size={14} />}
									className={styles.financePrivacyPill}
								>
									Данные на устройстве
								</Chip>
								<Flex
									width='auto'
									align='center'
									gap='sm'
									className={styles.financeUser}
								>
									<Avatar name='Алексей' size={30} />
									<Text
										size='sm'
										color='muted'
										className={styles.financeUserName}
									>
										Алексей
									</Text>
								</Flex>
							</Flex>
						</header>

						<div key={nav} className={styles.financeContent}>
							{nav === 'overview' ? (
								<>
									<DemoHeader
										title='Обзор'
										description='Спокойный взгляд на деньги · 12 декабря, суббота'
										level={1}
										actions={(
											<Flex
												width='auto'
												align='center'
												gap='sm'
												wrap
											>
												<Button
													type='button'
													tone='neutral'
													appearance='outline'
													prefix={<IconPlus size={16} />}
													onClick={() => setAddOpen(true)}
												>
													Добавить операцию
												</Button>
												<Button
													type='button'
													
													prefix={<IconUpload size={16} />}
													onClick={() => setNav('import')}
												>
													Импортировать выписку
												</Button>
											</Flex>
										)}
									/>

									<div className={styles.financeStack}>
										<div className={styles.financeGridHero}>
											<Card className={`${styles.financeCard} ${styles.financeHero}`}>
												<div className={styles.financeHeroMain}>
													<Flex direction='column' gap='sm'>
														<Flex
															width='auto'
															align='center'
															gap='sm'
														>
															<IconStar size={15} aria-hidden />
															<Text
																size='sm'
																weight='medium'
																color='success'
															>
																Свободно к распределению
															</Text>
														</Flex>
														<Text
															className={styles.financeHeroAmount}
															size='xl'
															weight='bold'
														>
															{money(83411)}
														</Text>
														<Text
															size='sm'
															color='muted'
															className={styles.financeHeroNote}
														>
															{FINANCE_HERO_NOTE}
														</Text>
														<Flex
															width='auto'
															align='center'
															gap='sm'
															wrap
															className={styles.financeHeroActions}
														>
															<Button
																type='button'
																tone='brand'
																appearance='soft'
																prefix={<IconMail size={16} />}
																onClick={() => setNav('envelopes')}
															>
																Распределить
															</Button>
															<Button
																type='button'
																tone='neutral'
																appearance='ghost'
																onClick={() => push('Свободная сумма считается из остатков и резервов', 'info')}
															>
																Как считается
															</Button>
														</Flex>
													</Flex>
												</div>
												<Box
													variant='glass'
													radius='lg'
													className={styles.financeBreakdown}
												>
													<Text
														size='xs'
														weight='semibold'
														color='muted'
														className={styles.financeBreakdownTitle}
													>
														Из чего складывается
													</Text>
													<div className={styles.financeBreakdownRows}>
														<div className={styles.financeBreakdownRow}>
															<Text size='sm' color='muted'>
																На счетах
															</Text>
															<Text size='sm' weight='medium'>
																{money(306400)}
															</Text>
														</div>
														<div className={styles.financeBreakdownRow}>
															<Text size='sm' color='muted'>
																− цели
															</Text>
															<Text size='sm'>
																{money(168000)}
															</Text>
														</div>
														<div className={styles.financeBreakdownRow}>
															<Text size='sm' color='muted'>
																− конверты
															</Text>
															<Text size='sm'>
																{money(40990)}
															</Text>
														</div>
														<div className={styles.financeBreakdownRow}>
															<Text size='sm' color='muted'>
																− платежи
															</Text>
															<Text size='sm'>
																{money(13999)}
															</Text>
														</div>
													</div>
													<div className={styles.financeBreakdownTotal}>
														<Text
															size='sm'
															weight='semibold'
															color='success'
														>
															Свободно
														</Text>
														<Text
															size='sm'
															weight='semibold'
															color='success'
														>
															{money(83411)}
														</Text>
													</div>
													<div className={styles.financeBreakdownNote}>
														<Text size='xs' color='muted'>
															{'Платежи — до конца месяца · '}
														</Text>
														<FinanceLink onClick={() => push('Учтено 3 счёта', 'info')}>
															{'3 счёта'}
														</FinanceLink>
													</div>
												</Box>
											</Card>

											<Card className={styles.financeCard}>
												<FinanceCardHead
													title='Ближайшие платежи'
													subtitle='до конца месяца'
													action={(
														<FinanceLink
															postfix={<IconArrowRight size={14} />}
															onClick={() => setNav('calendar')}
														>
															Календарь
														</FinanceLink>
													)}
												/>
												<div className={styles.financeRows}>
													{FINANCE_UPCOMING.map((item) => (
														<div key={item.id} className={styles.financeListRow}>
															<span
																className={[styles.financeDateTile, item.today ? styles.financeDateTileToday : '',].filter(Boolean).join(' ')}
															>
																<Text size='sm' weight='semibold'>
																	{item.day}
																</Text>
																<Text size='xs' color='muted'>
																	{item.month}
																</Text>
															</span>
															<Flex
																direction='column'
																gap='none'
																className={styles.financeRowMain}
															>
																<Text
																	size='sm'
																	weight='medium'
																	className={styles.financeEllipsis}
																>
																	{item.title}
																</Text>
																<Text size='xs' color='muted'>
																	{item.meta}
																</Text>
															</Flex>
															<Text
																size='sm'
																weight='semibold'
																className={styles.financeNowrap}
															>
																{money(item.amount)}
															</Text>
														</div>
													))}
												</div>
												<Flex
													justify='between'
													align='center'
													gap='sm'
													className={styles.financeUpcomingFooter}
												>
													<Flex
														width='auto'
														align='center'
														gap='sm'
													>
														<IconStar size={14} aria-hidden />
														<Text size='xs' color='success'>
															Нашли 2 новых платежа
														</Text>
													</Flex>
													<FinanceLink
														prefix={<IconPlus size={14} />}
														onClick={() => push('Новый платёж', 'info')}
													>
														Платёж
													</FinanceLink>
												</Flex>
											</Card>
										</div>

										<div className={styles.financeGridRow}>
											<Card className={styles.financeCard}>
												<FinanceCardHead
													title='Конверты'
													subtitle={`Осталось ${money(envelopesRemaining)}`}
													action={(
														<FinanceLink
															postfix={<IconArrowRight size={14} />}
															onClick={() => setNav('envelopes')}
														>
															{`Все ${FINANCE_ENVELOPES.length}`}
														</FinanceLink>
													)}
												/>
												<div className={styles.financeRows}>
													{envelopeStats.slice(0, 4).map((item) => (
														<button
															key={item.id}
															type='button'
															className={`${styles.financeRowButton} ${styles.financeEnvelopeRow}`}
														>
															<FinanceIconTile>
																{item.category.icon}
															</FinanceIconTile>
															<span className={styles.financeEnvelopeMain}>
																<span className={styles.financeRowTop}>
																	<Text size='sm' weight='medium'>
																		{item.category.name}
																	</Text>
																	<Text size='sm' weight='semibold'>
																		{money(item.remaining)}
																	</Text>
																</span>
																<Progress
																	className={styles.financeProgress}
																	percentage={financePercent(item.spent, item.funded)}
																	size='sm'
																	showValueText={false}
																	aria-label={item.category.name}
																/>
																<Text size='xs' color='muted'>
																	{`Потрачено ${money(item.spent)} `}
																	{`из ${money(item.funded)}`}
																</Text>
															</span>
															<IconChevronRight size={14} aria-hidden />
														</button>
													))}
												</div>
											</Card>

											<Card className={styles.financeCard}>
												<FinanceCardHead
													title='Цели'
													subtitle='Деньги отложены и не входят в свободные'
													action={(
														<FinanceLink
															postfix={<IconArrowRight size={14} />}
															onClick={() => setNav('goals')}
														>
															Все цели
														</FinanceLink>
													)}
												/>
												<Flex
													width='auto'
													align='baseline'
													gap='sm'
													className={styles.financeGoalsTotal}
												>
													<Text size='xl' weight='bold'>
														{money(goalsSaved)}
													</Text>
													<Text size='xs' color='muted'>
														{`из ${money(goalsTarget)}`}
													</Text>
												</Flex>
												<div className={styles.financeRows}>
													{goalStats.map((item) => (
														<div key={item.id} className={styles.financeGoalRow}>
															<FinanceIconTile>
																{item.icon}
															</FinanceIconTile>
															<span className={styles.financeGoalMain}>
																<span className={styles.financeRowTop}>
																	<Text size='sm'>
																		{item.title}
																	</Text>
																	<Text size='xs' color='muted'>
																		{`${item.percent}%`}
																	</Text>
																</span>
																<Progress
																	className={styles.financeProgress}
																	percentage={item.percent}
																	size='sm'
																	showValueText={false}
																	aria-label={`Прогресс цели ${item.title}`}
																/>
															</span>
														</div>
													))}
												</div>
												<div className={styles.financeHintLine}>
													<IconCalendar size={14} aria-hidden />
													<Text size='xs' color='muted'>
														{'Чтобы уложиться в сроки, откладывайте ~'}
														{money(goalsMonthly)}
														{' в месяц.'}
													</Text>
												</div>
											</Card>
										</div>

										<div className={styles.financeGridRow}>
											<Card className={styles.financeCard}>
												<FinanceCardHead
													title='Последние операции'
													subtitle={`${monthOperationsLabel} за декабрь`}
													action={(
														<FinanceLink
															postfix={<IconArrowRight size={14} />}
															onClick={() => setNav('operations')}
														>
															Все операции
														</FinanceLink>
													)}
												/>
												<div className={styles.financeRows}>
													{recentTransactions.map((item) => (
														<button
															key={item.id}
															type='button'
															className={`${styles.financeRowButton} ${styles.financeRecentRow}`}
														>
															<FinanceIconTile>
																{financeCategory(item.categoryId).icon}
															</FinanceIconTile>
															<span className={styles.financeRecentInfo}>
																<Text
																	size='sm'
																	weight='medium'
																	className={styles.financeEllipsis}
																>
																	{item.merchant}
																</Text>
																<Text size='xs' color='muted'>
																	{financeTransactionMeta(item)}
																</Text>
															</span>
															<Text
																size='sm'
																weight='semibold'
																className={styles.financeNowrap}
															>
																{item.type === 'transfer'
																	? `⇄ ${money(item.amount)}`
																	: financeSignedMoney(
																		item.type === 'income' ? item.amount : -item.amount,
																		money,
																	)}
															</Text>
														</button>
													))}
												</div>
											</Card>

											<Card className={styles.financeCard}>
												<FinanceCardHead
													title='Расходы в декабре'
													subtitle={`${money(spendTotal)} за ${monthOperationsLabel}`}
													action={(
														<FinanceLink
															postfix={<IconArrowRight size={14} />}
															onClick={() => setNav('reports')}
														>
															Отчёт
														</FinanceLink>
													)}
												/>
												<div className={styles.financeSpendBody}>
													<DonutChart
														className={styles.financeDonut}
														size={148}
														thickness={18}
														showLegend={false}
														centerValue={money(spendTotal)}
														centerLabel='декабря'
														segments={spendGroups}
													/>
													<div className={styles.financeLegend}>
														{spendGroups.map((item) => (
															<div key={item.label} className={styles.financeLegendRow}>
																<span
																	className={styles.financeLegendDot}
																	style={{backgroundColor: item.color}}
																	aria-hidden
																/>
																<Text
																	size='xs'
																	color='muted'
																	className={styles.financeLegendName}
																>
																	{item.label}
																</Text>
																<Text
																	size='xs'
																	weight='semibold'
																	className={styles.financeNowrap}
																>
																	{money(item.value)}
																</Text>
																<Text
																	size='xs'
																	color='muted'
																	className={styles.financeLegendPercent}
																>
																	{financePercent(item.value, spendTotal)}
																	{'%'}
																</Text>
															</div>
														))}
													</div>
												</div>
											</Card>
										</div>
									</div>
								</>
							) : nav === 'operations' ? (
								renderOperations()
							) : nav === 'import' ? (
								renderImport()
							) : nav === 'envelopes' ? (
								renderEnvelopes()
							) : nav === 'reports' ? (
								renderReports()
							) : (
								<>
									<DemoHeader
										title={navTitle}
										description='Раздел примера приложения «тихо».'
										level={1}
									/>
									<Card className={styles.financeCard}>
										<EmptyState
											title={navTitle}
											description='Этот раздел пока не собран в примере. Обзор, операции, импорт, конверты и отчёты доступны в боковом меню.'
										/>
									</Card>
								</>
							)}
						</div>
					</div>
				</div>
				<FinanceOperationModal
					key={addOpen ? 'finance-add-open' : 'finance-add-closed'}
					open={addOpen}
					onOpenChange={setAddOpen}
					onSubmit={handleAddTransaction}
				/>
				<NotificationContainer notifications={toasts} onClose={dismiss} />
			</Sidebar.Provider>
		);
	},
};

/* ---------- 5. Уют — умный дом ---------- */

type UyutHomeMode = 'home' | 'away' | 'night';

interface UyutScene {
	id: string;
	name: string;
	description: string;
	schedule: string;
	favorite: boolean;
	steps: string[];
	icon: React.ReactNode;
}

const UYUT_HERO_COPY: Record<UyutHomeMode, {
	pill: string;
	title: string;
	text: string;
}> = {
	home: {
		pill: 'Дом под защитой',
		title: 'В доме всё хорошо',
		text: '20 устройств на связи. Входная дверь заперта, протечек нет.'
	},
	away: {
		pill: 'Дом под присмотром',
		title: 'Можно спокойно уходить',
		text: 'Все двери заперты, свет выключен. Если что-то случится — мы сразу сообщим.'
	},
	night: {
		pill: 'Ночной режим',
		title: 'В доме тихо',
		text: 'Яркий свет выключен, входная дверь заперта. Датчики продолжают следить за домом.'
	},
};

const UYUT_SCENES: UyutScene[] = [
	{
		id: 'morning',
		name: 'Доброе утро',
		description: 'Мягкий свет, открытые шторы и кофе',
		schedule: 'Будни, 07:00',
		favorite: true,
		steps: ['Шторы в гостиной → 100%', 'Основной свет → 65%', 'Кофемашина — включить',],
		icon: <IconBrightnessMax size={18} />
	},
	{
		id: 'away',
		name: 'Уходим',
		description: 'Запереть двери и выключить всё лишнее',
		schedule: 'Вручную',
		favorite: true,
		steps: [
			'Основной свет — выключить',
			'Торшер — выключить',
			'Подсветка фартука — выключить',
			'Ночник — выключить',
			'Входной замок — запереть',
			'Термостат → 18°',
		],
		icon: <IconLock size={18} />
	},
	{
		id: 'cinema',
		name: 'Кино',
		description: 'Приглушить свет, закрыть шторы и включить звук',
		schedule: 'Вручную',
		favorite: true,
		steps: ['Основной свет → 15%', 'Шторы в гостиной — закрыть', 'HomePod mini — включить',],
		icon: <IconMediaPlay size={18} />
	},
	{
		id: 'night',
		name: 'Доброй ночи',
		description: 'Выключить свет, запереть дверь и включить камеру',
		schedule: 'Каждый день, 23:30',
		favorite: true,
		steps: [
			'Основной свет — выключить',
			'Торшер — выключить',
			'Подсветка фартука — выключить',
			'Входной замок — запереть',
			'Камера в прихожей — включить',
		],
		icon: <IconBrightnessLow size={18} />
	},
	{
		id: 'air',
		name: 'Проветривание',
		description: 'Открыть шторы и поставить климат на паузу',
		schedule: 'Вручную',
		favorite: false,
		steps: ['Термостат — выключить', 'Шторы в гостиной — открыть', 'Очиститель воздуха — включить',],
		icon: <IconCloud size={18} />
	},
];

interface UyutFavoriteDevice {
	id: string;
	name: string;
	protocol: string;
	room: string;
	icon: React.ReactNode;
	kind: 'switch' | 'pill';
	on: boolean;
	onState: string;
	offState: string;
	pill?: string;
}

const UYUT_FAVORITES: UyutFavoriteDevice[] = [
	{
		id: 'light-living',
		name: 'Основной свет',
		protocol: 'Matter',
		room: 'Гостиная',
		icon: <IconLightbulb size={22} />,
		kind: 'switch',
		on: true,
		onState: 'Включено · 72%',
		offState: 'Выключено'
	},
	{
		id: 'floor-lamp',
		name: 'Торшер',
		protocol: 'Zigbee',
		room: 'Гостиная',
		icon: <IconLightbulb size={22} />,
		kind: 'switch',
		on: false,
		onState: 'Включено · 40%',
		offState: 'Выключено'
	},
	{
		id: 'thermostat-living',
		name: 'Термостат',
		protocol: 'Matter',
		room: 'Гостиная',
		icon: <IconMeter size={22} />,
		kind: 'switch',
		on: true,
		onState: '21,9° · цель 22,5°',
		offState: 'Выключен · 21,9°'
	},
	{
		id: 'curtain-living',
		name: 'Шторы в гостиной',
		protocol: 'Matter',
		room: 'Гостиная',
		icon: <IconViewList size={22} />,
		kind: 'pill',
		on: true,
		onState: 'Открыто на 68%',
		offState: 'Закрыто',
		pill: '68%'
	},
];

const UYUT_ACTIVITY = [
	{
		id: 'motion',
		title: 'Движение в прихожей',
		text: 'Свет включился на 30%',
		time: '5 мин назад',
		icon: <IconPulse size={15} />
	},
	{
		id: 'lock',
		title: 'Дверь заперта',
		text: 'Автоматизация «Уходим»',
		time: '38 мин назад',
		icon: <IconLock size={15} />
	},
	{
		id: 'air',
		title: 'Воздух на кухне очищен',
		text: 'Качество: отличное',
		time: '1 ч назад',
		icon: <IconCloud size={15} />
	},
];

const UYUT_ENERGY_BARS = [
	28,
	42,
	36,
	58,
	45,
	62,
	38,
	54,
	48,
	70,
	56,
	64,
];

const UYUT_NAV_TITLES: Record<string, string> = {
	overview: 'Обзор',
	devices: 'Устройства',
	scenes: 'Сценарии',
	apple: 'Apple Home',
	settings: 'Настройки',
};

interface UyutAutomation {
	id: string;
	name: string;
	enabled: boolean;
	icon: React.ReactNode;
	trigger: string;
	firstStep: string;
	stepsCount: number;
	conditionCount: number;
	lastRun: string;
}

const UYUT_AUTOMATIONS: UyutAutomation[] = [
	{
		id: 'away',
		name: 'Никого нет дома',
		enabled: true,
		icon: <IconUserGroup size={21} />,
		trigger: 'Все ушли',
		firstStep: 'Основной свет — выключить',
		stepsCount: 5,
		conditionCount: 0,
		lastRun: 'Сегодня, 08:42'
	},
	{
		id: 'leak',
		name: 'Защита от протечек',
		enabled: true,
		icon: <IconPulse size={21} />,
		trigger: 'Протечка',
		firstStep: 'Уведомление: протечка на кухне — проверьте воду',
		stepsCount: 3,
		conditionCount: 0,
		lastRun: 'Проверено сегодня'
	},
	{
		id: 'evening',
		name: 'Свет вечером',
		enabled: true,
		icon: <IconLightbulb size={21} />,
		trigger: 'Движение',
		firstStep: 'Подсветка фартука → 30%',
		stepsCount: 3,
		conditionCount: 4,
		lastRun: 'Сегодня, 19:14'
	},
	{
		id: 'coffee',
		name: 'Утренний кофе',
		enabled: true,
		icon: <IconPower size={21} />,
		trigger: 'В 07:00',
		firstStep: 'Подсветка фартука — включить',
		stepsCount: 4,
		conditionCount: 1,
		lastRun: 'Сегодня, 07:00'
	},
	{
		id: 'window',
		name: 'Открытое окно',
		enabled: false,
		icon: <IconCloud size={21} />,
		trigger: 'Окно открыто',
		firstStep: 'Термостат — выключить',
		stepsCount: 4,
		conditionCount: 1,
		lastRun: '3 дня назад'
	},
];

const UYUT_IDEA_TEMPLATES = [
	{
		id: 'leak',
		title: 'Если протечка',
		description: 'Включить свет и предупредить',
		icon: <IconPulse size={17} />
	},
	{
		id: 'away',
		title: 'Когда все уходят',
		description: 'Выключить свет и запереть',
		icon: <IconLock size={17} />
	},
	{
		id: 'window',
		title: 'Окно открыто',
		description: 'Поставить отопление на паузу',
		icon: <IconCloud size={17} />
	},
];

type UyutProtocolId = 'matter' | 'zigbee' | 'aqara' | 'wifi';

const UYUT_PROTOCOLS: Record<UyutProtocolId, {
	name: string;
	short: string;
	description: string;
}> = {
	matter: {
		name: 'Matter',
		short: 'M',
		description: 'Единый стандарт. Работает с Apple Home и другими экосистемами.'
	},
	zigbee: {
		name: 'Zigbee',
		short: 'Z',
		description: 'Надёжная связь и долгая работа от батареек.'
	},
	aqara: {
		name: 'Aqara',
		short: 'A',
		description: 'Датчики, замки и шторы Aqara подключаются в пару шагов.'
	},
	wifi: {
		name: 'Wi-Fi',
		short: 'W',
		description: 'Подключается напрямую к домашней сети.'
	},
};

interface UyutFoundDevice {
	id: string;
	name: string;
	type: string;
	manufacturer: string;
	model: string;
	signal: number;
}

const UYUT_ADDABLE_DEVICES: Record<UyutProtocolId, UyutFoundDevice[]> = {
	matter: [
		{
			id: 'matter-light',
			name: 'Умная лампа Nanoleaf',
			type: 'light',
			manufacturer: 'Nanoleaf',
			model: 'Essentials',
			signal: -48
		},
		{
			id: 'matter-plug',
			name: 'Розетка Meross',
			type: 'outlet',
			manufacturer: 'Meross',
			model: 'Matter Plug',
			signal: -57
		},
		{
			id: 'matter-thermo',
			name: 'Термостат Eve',
			type: 'climate',
			manufacturer: 'Eve',
			model: 'Thermo',
			signal: -64
		},
	],
	zigbee: [
		{
			id: 'zigbee-light',
			name: 'Лампа Philips Hue',
			type: 'light',
			manufacturer: 'Philips',
			model: 'Hue White',
			signal: -55
		},
		{
			id: 'zigbee-sensor',
			name: 'Датчик температуры Sonoff',
			type: 'sensor',
			manufacturer: 'Sonoff',
			model: 'SNZB-02',
			signal: -68
		},
		{
			id: 'zigbee-contact',
			name: 'Датчик двери Sonoff',
			type: 'contact',
			manufacturer: 'Sonoff',
			model: 'SNZB-04',
			signal: -62
		},
	],
	aqara: [
		{
			id: 'aqara-leak',
			name: 'Датчик протечки Aqara T1',
			type: 'leak',
			manufacturer: 'Aqara',
			model: 'Leak T1',
			signal: -66
		},
		{
			id: 'aqara-lock',
			name: 'Умный замок Aqara A100',
			type: 'lock',
			manufacturer: 'Aqara',
			model: 'Smart Lock A100',
			signal: -58
		},
		{
			id: 'aqara-curtain',
			name: 'Шторы Aqara C3',
			type: 'curtain',
			manufacturer: 'Aqara',
			model: 'Curtain C3',
			signal: -69
		},
	],
	wifi: [
		{
			id: 'wifi-vacuum',
			name: 'Робот-пылесос Roborock',
			type: 'vacuum',
			manufacturer: 'Roborock',
			model: 'Q7',
			signal: -60
		},
		{
			id: 'wifi-camera',
			name: 'Камера Aqara G3',
			type: 'camera',
			manufacturer: 'Aqara',
			model: 'Camera G3',
			signal: -54
		},
		{
			id: 'wifi-purifier',
			name: 'Очиститель Xiaomi',
			type: 'purifier',
			manufacturer: 'Xiaomi',
			model: 'Air 4',
			signal: -59
		},
	],
};

const UYUT_DEVICE_TYPE_ICONS: Record<string, React.ReactNode> = {
	light: <IconLightbulb size={18} />,
	outlet: <IconPower size={18} />,
	motion: <IconPulse size={18} />,
	climate: <IconMeter size={18} />,
	sensor: <IconMeter size={18} />,
	contact: <IconViewApps size={18} />,
	curtain: <IconViewList size={18} />,
	leak: <IconCloud size={18} />,
	lock: <IconLock size={18} />,
	vacuum: <IconViewApps size={18} />,
	camera: <IconCamera size={18} />,
	purifier: <IconPulse size={18} />,
};

const UYUT_ROOMS = [
	'Гостиная',
	'Спальня',
	'Кухня',
	'Прихожая',
	'Ванная',
];

const UYUT_PROTOCOL_LIST: UyutProtocolId[] = [
'matter',
'zigbee',
'aqara',
'wifi'
];
const UYUT_SCENE_PLURAL_FORMS: [string, string, string] = ['сцена', 'сцены', 'сцен'];
const UYUT_RULE_PLURAL_FORMS: [string, string, string] = ['активное правило', 'активных правила', 'активных правил'];

function uyutPlural(
	count: number,
	forms: [one: string, few: string, many: string],
) {
	const mod10 = count % 10;
	const mod100 = count % 100;
	if (mod10 === 1 && mod100 !== 11) return `${count} ${forms[0]}`;
	if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} ${forms[1]}`;
	return `${count} ${forms[2]}`;
}

function UyutOrbitChip({
	className,
	icon,
	value,
	label,
}: {
	className: string;
	icon: React.ReactNode;
	value: string;
	label: string;
}) {
	return (
		<span className={`${styles.uyutOrbitChip} ${className}`}>
			<span className={styles.uyutOrbitChipIcon} aria-hidden>
				{icon}
			</span>
			<span className={styles.uyutOrbitChipText}>
				<Text
					size='sm'
					weight='semibold'
					className={styles.uyutOrbitChipValue}
				>
					{value}
				</Text>
				<Text size='xs' className={styles.uyutOrbitChipLabel}>
					{label}
				</Text>
			</span>
		</span>
	);
}

export const SmartHomeApp: Story<Record<string, never>> = {
	name: 'Уют — умный дом',
	render: function SmartHomeAppRender() {
		const {toasts, push, dismiss} = useToasts();
		const [nav, setNav] = useState('overview');
		const [mode, setMode] = useState<UyutHomeMode>('home');
		const [devices, setDevices] = useState(UYUT_FAVORITES);
		const [scenesTab, setScenesTab] = useState('scenes');
		const [automations, setAutomations] = useState(UYUT_AUTOMATIONS);
		const [addOpen, setAddOpen] = useState(false);
		const [addStep, setAddStep] = useState<1 | 2 | 3>(1);
		const [addProtocol, setAddProtocol] = useState<UyutProtocolId | null>(null);
		const [addScanDone, setAddScanDone] = useState(false);
		const [addFound, setAddFound] = useState<UyutFoundDevice[]>([]);
		const [addSelected, setAddSelected] = useState<number | null>(null);
		const [addName, setAddName] = useState('');
		const [addRoom, setAddRoom] = useState(UYUT_ROOMS[0] ?? 'Гостиная');
		const [addFavorite, setAddFavorite] = useState(false);
		const [addSyncHomekit, setAddSyncHomekit] = useState(true);
		const hero = UYUT_HERO_COPY[mode];
		const navTitle = UYUT_NAV_TITLES[nav] ?? 'Обзор';
		const enabledAutomations = automations.filter((item) => item.enabled).length;
		const scenesCrumb = 'Автоматизация'
			+ ` · ${uyutPlural(UYUT_SCENES.length, UYUT_SCENE_PLURAL_FORMS)}`
			+ ` · ${uyutPlural(enabledAutomations, UYUT_RULE_PLURAL_FORMS)}`;
		const scenesLede = 'Собирайте сцены и автоматизации из действий, пауз и условий — без программирования.';

		useEffect(() => {
			if (!addOpen || addStep !== 2 || addScanDone) return undefined;
			const timer = window.setTimeout(() => setAddScanDone(true), 1400);
			return () => window.clearTimeout(timer);
		}, [addOpen, addStep, addScanDone]);

		const openAddDeviceModal = () => {
			setAddStep(1);
			setAddProtocol(null);
			setAddScanDone(false);
			setAddFound([]);
			setAddSelected(null);
			setAddName('');
			setAddRoom(UYUT_ROOMS[0] ?? 'Гостиная');
			setAddFavorite(false);
			setAddSyncHomekit(true);
			setAddOpen(true);
		};

		const handleAddOpenChange = (open: boolean) => {
			setAddOpen(open);
			if (!open) {
				setAddScanDone(false);
				setAddSelected(null);
			}
		};

		const toggleDevice = (id: string, checked: boolean) => {
			setDevices((prev) => prev.map((device) => (
				device.id === id ? {
					...device,
					on: checked
				} : device
			)));
		};

		return (
			<Sidebar.Provider
				value={nav}
				onChangeValue={setNav}
				mobileBreakpoint={1024}
				aria-label='Разделы приложения «Уют»'
			>
				<div className={styles.uyutShell}>
					<Sidebar className={styles.uyutSidebar}>
						<Sidebar.Header>
							<Flex
								width='auto'
								align='center'
								gap='sm'
							>
								<span className={styles.uyutBrandMark} aria-hidden>
									<IconHome size={22} />
								</span>
								<Flex
									direction='column'
									gap='none'
									width='auto'
								>
									<Text size='lg' weight='bold'>
										уют
									</Text>
									<Text
										size='xs'
										color='muted'
										className={styles.uyutBrandCaption}
									>
										умный дом
									</Text>
								</Flex>
							</Flex>
						</Sidebar.Header>
						<Sidebar.Content>
							<Sidebar.Group>
								<Sidebar.GroupLabel>
									Дом
								</Sidebar.GroupLabel>
								<Sidebar.Item value='overview' icon={<IconHome size={18} />}>
									Обзор
								</Sidebar.Item>
								<Sidebar.Item
									value='devices'
									icon={<IconViewApps size={18} />}
									badge={20}
								>
									Устройства
								</Sidebar.Item>
								<Sidebar.Item
									value='scenes'
									icon={<IconStar size={18} />}
									badge={10}
								>
									Сценарии
								</Sidebar.Item>
							</Sidebar.Group>
							<Sidebar.Group>
								<Sidebar.GroupLabel>
									Интеграции
								</Sidebar.GroupLabel>
								<Sidebar.Item
									value='apple'
									icon={<IconDeviceMobile size={18} />}
									badgeDot
								>
									Apple Home
								</Sidebar.Item>
								<Sidebar.Item
									value='settings'
									icon={<IconGear size={18} />}
								>
									Настройки
								</Sidebar.Item>
							</Sidebar.Group>
						</Sidebar.Content>
						<Sidebar.Footer>
							<Box
								as='button'
								type='button'
								variant='secondary'
								radius='lg'
								className={styles.uyutHubCard}
								onClick={() => setNav('settings')}
							>
								<Flex
									width='auto'
									align='center'
									gap='sm'
								>
									<span className={styles.uyutHubIcon} aria-hidden>
										<IconWifi size={16} />
									</span>
									<Flex.Item grow>
										<Flex
											direction='column'
											gap='none'
											width='auto'
										>
											<Text size='sm' weight='medium'>
												Хаб «Уют»
											</Text>
											<Flex
												width='auto'
												align='center'
												gap='sm'
											>
												<span className={styles.uyutStatusDot} aria-hidden />
												<Text size='xs' color='muted'>
													Всё работает
												</Text>
											</Flex>
										</Flex>
									</Flex.Item>
									<IconChevronRight size={14} aria-hidden />
								</Flex>
							</Box>
							<Box
								as='button'
								type='button'
								variant='ghost'
								radius='lg'
								className={styles.uyutProfile}
								onClick={() => setNav('settings')}
							>
								<Flex
									width='auto'
									align='center'
									gap='sm'
								>
									<Avatar name='Алексей К.' size={32} />
									<Flex.Item grow>
										<Flex
											direction='column'
											gap='none'
											width='auto'
										>
											<Text size='sm' weight='medium'>
												Алексей К.
											</Text>
											<Text size='xs' color='muted'>
												Владелец дома
											</Text>
										</Flex>
									</Flex.Item>
									<IconChevronDown size={14} aria-hidden />
								</Flex>
							</Box>
						</Sidebar.Footer>
					</Sidebar>

					<div className={styles.uyutMain}>
						<header className={styles.uyutTopbar}>
							<Flex
								width='auto'
								align='center'
								gap='sm'
							>
								<Sidebar.MobileTrigger />
								<Flex
									width='auto'
									align='center'
									gap='sm'
								>
									<span className={styles.uyutStatusDot} aria-hidden />
									<Text
										size='sm'
										color='muted'
										className={styles.uyutStatusText}
									>
										Все системы работают
									</Text>
								</Flex>
								<span className={styles.uyutTopbarDivider} aria-hidden />
								<Flex
									width='auto'
									align='center'
									gap='sm'
									className={styles.uyutWeather}
								>
									<IconCloud size={16} aria-hidden />
									<Text size='sm' weight='medium'>
										+2°
									</Text>
									<Text
										size='sm'
										color='muted'
										className={styles.uyutWeatherPlace}
									>
										Саратов
									</Text>
								</Flex>
							</Flex>
							<Flex
								width='auto'
								align='center'
								gap='sm'
							>
								<ButtonIcon
									tone='neutral'
									appearance='ghost'
									aria-label='Переключить тему'
									icon={<IconBrightnessMedium size={18} />}
								/>
								<ButtonIcon
									tone='neutral'
									appearance='ghost'
									aria-label='Уведомления'
									icon={<IconBell size={18} />}
								/>
								<Button
									
									size='sm'
									prefix={<IconPlus size={16} />}
									onClick={openAddDeviceModal}
								>
									<span className={styles.uyutAddLabel}>
										Добавить устройство
									</span>
								</Button>
							</Flex>
						</header>

						<div className={styles.uyutContent}>
							{nav === 'overview' ? (
								<>
									<header className={styles.uyutIntro}>
										<Flex
											width='auto'
											align='center'
											gap='sm'
											wrap
										>
											<Text
												size='xs'
												weight='semibold'
												color='muted'
												className={styles.uyutEyebrow}
											>
												Вторник, 8 декабря
											</Text>
											<Text size='xs' color='muted'>
												·
											</Text>
											<Text size='xs' color='muted'>
												Квартира на Ленина
											</Text>
										</Flex>
										<Title level={1} size='lg'>
											Добрый вечер, Алексей
										</Title>
										<Text
											as='p'
											size='sm'
											color='muted'
											className={styles.uyutLede}
										>
											Дом уже проснулся и всё держит под контролем. Вот что происходит сейчас.
										</Text>
									</header>

									<section className={styles.uyutHero} aria-labelledby='uyut-hero-title'>
										<div className={styles.uyutHeroCopy}>
											<Chip
												mode='tag'
												size='sm'
												
												icon={<span className={styles.uyutHeroPillDot} aria-hidden />}
											>
												{hero.pill}
											</Chip>
											<Title
												level={2}
												size='xl'
												id='uyut-hero-title'
												className={styles.uyutHeroTitle}
											>
												{hero.title}
											</Title>
											<Text
												as='p'
												size='sm'
												className={styles.uyutHeroText}
											>
												{hero.text}
											</Text>
											<SegmentedControl
												variant='secondary'
												size='sm'
												width='auto'
												value={mode}
												onChangeValue={(value) => setMode(value as UyutHomeMode)}
												options={[
													{
														value: 'home',
														label: 'Дома',
														icon: <IconHome size={14} />
													},
													{
														value: 'away',
														label: 'Ушли',
														icon: <IconLock size={14} />
													},
													{
														value: 'night',
														label: 'Ночь',
														icon: <IconBrightnessLow size={14} />
													},
												]}
											/>
										</div>
										<div className={styles.uyutHeroOrbit} aria-hidden>
											<span className={styles.uyutOrbitRing} />
											<span className={styles.uyutOrbitCenter}>
												<IconHome size={24} />
												<Text
													size='xl'
													weight='bold'
													className={styles.uyutOrbitCount}
												>
													20
												</Text>
												<Text size='xs' className={styles.uyutOrbitLabel}>
													устройств
												</Text>
											</span>
											<UyutOrbitChip
												className={styles.uyutOrbitChipLight}
												icon={<IconLightbulb size={16} />}
												value='3'
												label='света включено'
											/>
											<UyutOrbitChip
												className={styles.uyutOrbitChipTemp}
												icon={<IconMeter size={16} />}
												value='21,9°'
												label='в гостиной'
											/>
											<UyutOrbitChip
												className={styles.uyutOrbitChipLock}
												icon={<IconLock size={16} />}
												value='Заперто'
												label='входная дверь'
											/>
											<UyutOrbitChip
												className={styles.uyutOrbitChipAir}
												icon={<IconPulse size={16} />}
												value='Отличный'
												label='воздух дома'
											/>
										</div>
									</section>

									<div className={styles.uyutColumns}>
										<div className={styles.uyutMainColumn}>
											<section
												className={styles.uyutSection}
												aria-labelledby='uyut-scenes-title'
											>
												<Flex
													justify='between'
													align='end'
													gap='sm'
													className={styles.uyutSectionHeading}
												>
													<Flex direction='column' gap='none'>
														<Title
															level={2}
															size='xl'
															id='uyut-scenes-title'
															className={styles.uyutSectionTitle}
														>
															Быстрые сцены
														</Title>
														<Text size='xs' color='muted'>
															Одно нажатие — и дом готов
														</Text>
													</Flex>
													<Link
														as='button'
														size='sm'
														
														onClick={() => setNav('scenes')}
													>
														Все сценарии
													{<IconChevronRight size={14} />}
</Link>
												</Flex>
												<div className={styles.uyutSceneGrid}>
													{UYUT_SCENES.filter((scene) => scene.favorite).map((scene) => (
														<Card
															key={scene.id}
															hoverable
															className={styles.uyutSceneCard}
															onClick={() => push(`Сцена «${scene.name}» запущена`, 'success')}
														>
															<span className={styles.uyutIconTile} aria-hidden>
																{scene.icon}
															</span>
															<Text
																size='sm'
																weight='semibold'
																className={styles.uyutSceneName}
															>
																{scene.name}
															</Text>
															<Text size='xs' color='muted'>
																{scene.description}
															</Text>
															<Text
																size='xs'
																color='muted'
																className={styles.uyutSceneSchedule}
															>
																{scene.schedule}
															</Text>
														</Card>
													))}
												</div>
											</section>

											<section
												className={styles.uyutSection}
												aria-labelledby='uyut-devices-title'
											>
												<Flex
													justify='between'
													align='end'
													gap='sm'
													className={styles.uyutSectionHeading}
												>
													<Flex direction='column' gap='none'>
														<Title
															level={2}
															size='xl'
															id='uyut-devices-title'
															className={styles.uyutSectionTitle}
														>
															Любимые устройства
														</Title>
														<Text size='xs' color='muted'>
															Самое нужное всегда под рукой
														</Text>
													</Flex>
													<Link
														as='button'
														size='sm'
														
														onClick={() => setNav('devices')}
													>
														Все устройства
													{<IconChevronRight size={14} />}
</Link>
												</Flex>
												<div className={styles.uyutDeviceGrid}>
													{devices.map((device) => (
														<Card key={device.id} className={styles.uyutDeviceCard}>
															<div className={styles.uyutDeviceTop}>
																<span
																	className={styles.uyutDeviceIcon}
																	aria-hidden
																>
																	{device.icon}
																</span>
																{device.kind === 'switch' ? (
																	<Switch
																		size='sm'
																		checked={device.on}
																		aria-label={device.name}
																		onChangeValue={(checked) => {
																			toggleDevice(device.id, checked);
																		}}
																	/>
																) : (
																	<Chip
																		mode='tag'
																		size='sm'
																		
																	>
																		{device.pill}
																	</Chip>
																)}
															</div>
															<span className={styles.uyutDeviceBody}>
																<Text size='sm' weight='semibold'>
																	{device.name}
																</Text>
																<Text size='xs' color='muted'>
																	{device.kind === 'pill'
																		? device.pill
																		: device.on
																			? device.onState
																			: device.offState}
																</Text>
															</span>
															<div className={styles.uyutDeviceFooter}>
																<span className={styles.uyutProtocol}>
																	<span
																		className={styles.uyutProtocolMark}
																		aria-hidden
																	>
																		{device.protocol.charAt(0)}
																	</span>
																	<Text size='xs' color='muted'>
																		{device.protocol}
																	</Text>
																</span>
																<Text
																	size='xs'
																	color='muted'
																	className={styles.uyutEllipsis}
																>
																	{device.room}
																</Text>
															</div>
														</Card>
													))}
												</div>
											</section>
										</div>

										<aside className={styles.uyutAside}>
											<Card className={styles.uyutPanel}>
												<Flex
													justify='between'
													align='start'
													gap='sm'
													className={styles.uyutPanelHead}
												>
													<Flex direction='column' gap='none'>
														<Title level={3}>
															Климат
														</Title>
														<Text size='xs' color='muted'>
															Гостиная · сейчас
														</Text>
													</Flex>
													<span className={styles.uyutPanelIcon} aria-hidden>
														<IconMeter size={18} />
													</span>
												</Flex>
												<div className={styles.uyutClimateMain}>
													<div>
														<Text
															as='div'
															size='xl'
															weight='bold'
															className={styles.uyutClimateTemp}
														>
															{'21,9°'}
														</Text>
														<Text size='xs' color='muted'>
															Комфортно · цель 22,5°
														</Text>
													</div>
													<span className={styles.uyutClimateOrb} aria-hidden>
														<IconPulse size={22} />
													</span>
												</div>
												<div className={styles.uyutClimateMetrics}>
													<Box
														variant='secondary'
														radius='md'
														className={styles.uyutClimateMetric}
													>
														<Flex
															width='auto'
															align='center'
															gap='sm'
														>
															<IconCloud size={16} aria-hidden />
															<Flex direction='column' gap='none'>
																<Text size='xs' color='muted'>
																	Влажность
																</Text>
																<Text size='sm' weight='semibold'>
																	45%
																</Text>
															</Flex>
														</Flex>
													</Box>
													<Box
														variant='secondary'
														radius='md'
														className={styles.uyutClimateMetric}
													>
														<Flex
															width='auto'
															align='center'
															gap='sm'
														>
															<IconPulse size={16} aria-hidden />
															<Flex direction='column' gap='none'>
																<Text size='xs' color='muted'>
																	Воздух
																</Text>
																<Text size='sm' weight='semibold'>
																	Отличный
																</Text>
															</Flex>
														</Flex>
													</Box>
												</div>
												<Flex
													width='auto'
													className={styles.uyutPanelLink}
												>
													<Link
														as='button'
														size='sm'
														
														onClick={() => setNav('devices')}
													>
														Настроить климат
													{<IconChevronRight size={14} />}
</Link>
												</Flex>
											</Card>

											<Card className={styles.uyutPanel}>
												<Flex
													justify='between'
													align='start'
													gap='sm'
													className={styles.uyutPanelHead}
												>
													<Flex direction='column' gap='none'>
														<Title level={3}>
															Энергия
														</Title>
														<Text size='xs' color='muted'>
															Сегодня, весь дом
														</Text>
													</Flex>
													<span className={styles.uyutPanelIcon} aria-hidden>
														<IconPower size={18} />
													</span>
												</Flex>
												<div className={styles.uyutEnergyValue}>
													<Text
														size='xl'
														weight='bold'
														className={styles.uyutEnergyNumber}
													>
														4,6
													</Text>
													<Text size='xs' color='muted'>
														кВт·ч
													</Text>
													<Flex
														width='auto'
														align='center'
														gap='sm'
														className={styles.uyutEnergyTrend}
													>
														<IconArrowDown size={12} aria-hidden />
														<Text size='xs' color='success'>
															−12%
														</Text>
													</Flex>
												</div>
												<div className={styles.uyutEnergyChart} aria-hidden>
													{UYUT_ENERGY_BARS.map((bar, index) => (
														<span
															key={index}
															className={[
																styles.uyutEnergyBar,
																index === UYUT_ENERGY_BARS.length - 1
																	? styles.uyutEnergyBarNow
																	: '',
															].filter(Boolean).join(' ')}
															style={{height: `${bar}%`}}
														/>
													))}
												</div>
												<Flex justify='between' align='center'>
													<Text size='xs' color='muted'>
														00:00
													</Text>
													<Text size='xs' color='muted'>
														Сейчас
													</Text>
												</Flex>
											</Card>

											<Card className={`${styles.uyutPanel} ${styles.uyutActivityPanel}`}>
												<Flex
													justify='between'
													align='start'
													gap='sm'
													className={styles.uyutPanelHead}
												>
													<Flex direction='column' gap='none'>
														<Title level={3}>
															Сейчас в доме
														</Title>
														<Text size='xs' color='muted'>
															Последние события
														</Text>
													</Flex>
													<ButtonIcon
														tone='neutral'
														appearance='ghost'
														size='sm'
														aria-label='Открыть сценарии'
														icon={<IconChevronRight size={16} />}
														onClick={() => setNav('scenes')}
													/>
												</Flex>
												<div className={styles.uyutActivityList}>
													{UYUT_ACTIVITY.map((item) => (
														<div key={item.id} className={styles.uyutActivityItem}>
															<span className={styles.uyutActivityIcon} aria-hidden>
																{item.icon}
															</span>
															<span className={styles.uyutActivityCopy}>
																<Text
																	size='sm'
																	weight='semibold'
																	className={styles.uyutEllipsis}
																>
																	{item.title}
																</Text>
																<Text
																	size='xs'
																	color='muted'
																	className={styles.uyutEllipsis}
																>
																	{item.text}
																</Text>
															</span>
															<Text
																size='xs'
																color='muted'
																className={styles.uyutActivityTime}
															>
																{item.time}
															</Text>
														</div>
													))}
												</div>
											</Card>
										</aside>
									</div>
								</>
							) : nav === 'scenes' ? (
								<>
									<Flex
										justify='between'
										align='start'
										gap='md'
										wrap
									>
										<Flex.Item grow>
											<Flex direction='column' gap='sm'>
												<Text
													size='xs'
													color='muted'
													className={styles.uyutEyebrow}
												>
													{scenesCrumb}
												</Text>
												<Title level={1} size='lg'>
													Сценарии
												</Title>
												<Text
													as='p'
													size='sm'
													color='muted'
													className={styles.uyutLede}
												>
													{scenesLede}
												</Text>
											</Flex>
										</Flex.Item>
										<Flex.Item shrink={false}>
											<Button
												tone='brand'
												appearance='soft'
												prefix={<IconPlus size={16} />}
												onClick={() => push(
													scenesTab === 'scenes'
														? 'Создание сцены — в прототипе «Уют»'
														: 'Создание автоматизации — в прототипе «Уют»',
													'info',
												)}
											>
												{scenesTab === 'scenes' ? 'Создать сцену' : 'Создать автоматизацию'}
											</Button>
										</Flex.Item>
									</Flex>
									<Flex width='auto'>
										<Tabs
											variant='pill'
											value={scenesTab}
											onChangeValue={setScenesTab}
											items={[
												{
													value: 'scenes',
													label: 'Сцены',
													badge: UYUT_SCENES.length
												},
												{
													value: 'automations',
													label: 'Автоматизации',
													badge: automations.length
												},
											]}
										/>
									</Flex>
									{scenesTab === 'scenes' ? (
										<>
											<Alert
												
												size='sm'
												title='Сцена — это последовательность действий одной кнопкой'
											>
												Можно менять порядок, добавлять паузы и уведомления.
											</Alert>
											<div className={styles.uyutSceneGridLarge}>
												{UYUT_SCENES.map((scene) => (
													<Card
														key={scene.id}
														className={styles.uyutSceneCardLarge}
													>
														<Flex
															justify='between'
															align='start'
															gap='sm'
														>
															<span className={styles.uyutIconTile} aria-hidden>
																{scene.icon}
															</span>
															<Chip
																mode='tag'
																size='sm'
																
															>
																{uyutPlural(scene.steps.length, ['шаг', 'шага', 'шагов'])}
															</Chip>
														</Flex>
														<Title
															level={3}
															size='lg'
															className={styles.uyutSceneLargeTitle}
														>
															{scene.name}
														</Title>
														<Text size='sm' color='muted'>
															{scene.description}
														</Text>
														<div className={styles.uyutSceneActionChips}>
															{scene.steps.slice(0, 3).map((step) => (
																<Chip
																	key={step}
																	mode='tag'
																	size='sm'
																	
																>
																	{step}
																</Chip>
															))}
															{scene.steps.length > 3 ? (
																<Chip
																	mode='tag'
																	size='sm'
																	
																>
																	{`+${scene.steps.length - 3}`}
																</Chip>
															) : null}
														</div>
														<Flex
															justify='between'
															align='center'
															gap='sm'
															className={styles.uyutSceneCardBottom}
														>
															<Flex
																width='auto'
																align='center'
																gap='sm'
															>
																<IconClock size={14} aria-hidden />
																<Text size='xs' color='muted'>
																	{scene.schedule}
																</Text>
															</Flex>
															<Flex
																width='auto'
																align='center'
																gap='sm'
															>
																<Button
																	tone='neutral'
																	appearance='ghost'
																	size='sm'
																	prefix={<IconPencil size={14} />}
																	onClick={() => push(
																		'Изменение сцены — в прототипе «Уют»',
																		'info',
																	)}
																>
																	Изменить
																</Button>
																<Button
																	tone='neutral'
																	appearance='outline'
																	size='sm'
																	prefix={<IconMediaPlay size={14} />}
																	onClick={() => push(
																		`Сцена «${scene.name}» запущена`,
																		'success',
																	)}
																>
																	Запустить
																</Button>
															</Flex>
														</Flex>
													</Card>
												))}
											</div>
										</>
									) : (
										<>
											<Alert
												
												size='sm'
												title='Автоматизации работают сами'
											>
												Проверяют несколько условий и выполняют действия по порядку.
											</Alert>
											<div className={styles.uyutAutomationList}>
												{automations.map((automation) => (
													<Card
														key={automation.id}
														className={[styles.uyutAutomationCard, automation.enabled ? '' : styles.uyutAutomationCardDisabled,].filter(Boolean).join(' ')}
													>
														<span
															className={styles.uyutAutomationIcon}
															aria-hidden
														>
															{automation.icon}
														</span>
														<div className={styles.uyutAutomationCopy}>
															<Flex
																width='auto'
																align='center'
																gap='sm'
																wrap
															>
																<Text size='sm' weight='semibold'>
																	{automation.name}
																</Text>
																<Badge
																	position='standalone'
																	size='sm'
																	tone={automation.enabled ? 'success' : 'neutral'}
																	label={automation.enabled ? 'Активна' : 'Пауза'}
																/>
															</Flex>
															<Flex
																width='auto'
																align='center'
																gap='sm'
																wrap
																className={styles.uyutAutomationRule}
															>
																<Text
																	size='xs'
																	weight='semibold'
																	color='muted'
																	className={styles.uyutRuleLabel}
																>
																	Когда
																</Text>
																<Text size='xs' color='muted'>
																	{automation.trigger}
																</Text>
																<Text size='xs' color='muted'>
																	→
																</Text>
																<Text size='xs' color='muted'>
																	{automation.firstStep}
																	{automation.stepsCount > 1
																		? ` и ещё ${automation.stepsCount - 1}`
																		: ''}
																</Text>
															</Flex>
															<Flex
																width='auto'
																align='center'
																gap='sm'
																wrap
																className={styles.uyutAutomationMeta}
															>
																<Flex
																	width='auto'
																	align='center'
																	gap='sm'
																>
																	<IconClock size={12} aria-hidden />
																	<Text size='xs' color='muted'>
																		{automation.lastRun}
																	</Text>
																</Flex>
																<Text size='xs' color='muted'>
																	·
																</Text>
																<Text size='xs' color='muted'>
																	{uyutPlural(automation.stepsCount, ['действие', 'действия', 'действий'])}
																</Text>
																{automation.conditionCount > 0 ? (
																	<>
																		<Text size='xs' color='muted'>
																			·
																		</Text>
																		<Text size='xs' color='muted'>
																			{uyutPlural(automation.conditionCount, ['условие', 'условия', 'условий'])}
																		</Text>
																	</>
																) : null}
															</Flex>
														</div>
														<Flex
															width='auto'
															align='center'
															gap='sm'
															className={styles.uyutAutomationActions}
														>
															<Button
																tone='neutral'
																appearance='ghost'
																size='sm'
																prefix={<IconPencil size={14} />}
																onClick={() => push(
																	'Изменение автоматизации — в прототипе «Уют»',
																	'info',
																)}
															>
																Изменить
															</Button>
															<Switch
																size='sm'
																checked={automation.enabled}
																aria-label={automation.name}
																onChangeValue={(checked) => {
																	setAutomations((prev) => prev.map((item) => (
																		item.id === automation.id
																			? {
																				...item,
																				enabled: checked
																			}
																			: item
																	)));
																}}
															/>
														</Flex>
													</Card>
												))}
											</div>
											<div className={styles.uyutIdeaSection}>
												<Flex direction='column' gap='none'>
													<Title
														level={2}
														size='xl'
														className={styles.uyutSectionTitle}
													>
														Готовые идеи
													</Title>
													<Text size='xs' color='muted'>
														Нажмите — и мы заполним всё за вас
													</Text>
												</Flex>
												<div className={styles.uyutIdeaGrid}>
													{UYUT_IDEA_TEMPLATES.map((idea) => (
														<Card
															key={idea.id}
															hoverable
															className={styles.uyutIdeaCard}
															onClick={() => push(
																`Шаблон «${idea.title}» — в прототипе «Уют»`,
																'info',
															)}
														>
															<span className={styles.uyutIdeaIcon} aria-hidden>
																{idea.icon}
															</span>
															<span className={styles.uyutIdeaCopy}>
																<Text size='sm' weight='semibold'>
																	{idea.title}
																</Text>
																<Text size='xs' color='muted'>
																	{idea.description}
																</Text>
															</span>
															<IconPlus size={16} aria-hidden />
														</Card>
													))}
												</div>
											</div>
										</>
									)}
								</>
							) : (
								<>
									<DemoHeader
										title={navTitle}
										description='Раздел примера приложения «Уют».'
										level={1}
									/>
									<Card className={styles.uyutPanel}>
										<EmptyState
											title={navTitle}
											description='В этом примере подробно собран обзорный экран умного дома; остальные разделы показаны в прототипе «Уют».'
										/>
									</Card>
								</>
							)}
						</div>
					</div>

					<NotificationContainer notifications={toasts} onClose={dismiss} />
				</div>
				<Modal
					open={addOpen}
					onOpenChange={handleAddOpenChange}
					size='md'
				>
					<Modal.Header>
						<Text
							size='xs'
							weight='semibold'
							color='muted'
							className={styles.uyutModalKicker}
						>
							Новое устройство
						</Text>
						<Modal.Header.Title level={3}>
							{addStep === 1
								? 'Что добавляем?'
								: addStep === 2
									? 'Ищем поблизости'
									: 'Почти готово'}
						</Modal.Header.Title>
						<Modal.Header.Subtitle>
							{addStep === 1
								? 'Настоящее устройство или виртуальное — оба появятся в доме.'
								: addStep === 2
									? 'Убедитесь, что устройство включено.'
									: 'Дайте устройству понятное имя и комнату.'}
						</Modal.Header.Subtitle>
					</Modal.Header>
					<Modal.Body>
						<Flex direction='column' gap='md'>
							<Steps
								value={addStep - 1}
								items={[
									{
										title: 'Способ'
									},
									{
										title: 'Поиск'
									},
									{
										title: 'Настройка'
									},
								]}
								size='sm'
							/>

							{addStep === 1 ? (
								<>
									<Text
										size='xs'
										weight='semibold'
										color='muted'
									>
										Как добавить устройство?
									</Text>
									<div className={styles.uyutProtocolGrid}>
										{UYUT_PROTOCOL_LIST.map((protocolId) => {
											const protocol = UYUT_PROTOCOLS[protocolId];
											return (
												<Card
													key={protocolId}
													hoverable
													className={[
														styles.uyutProtocolCard,
														addProtocol === protocolId
															? styles.uyutProtocolCardSelected
															: '',
													].filter(Boolean).join(' ')}
													onClick={() => setAddProtocol(protocolId)}
													aria-pressed={addProtocol === protocolId}
												>
													<span
														className={styles.uyutProtocolLogo}
														aria-hidden
													>
														{protocol.short}
													</span>
													<span className={styles.uyutProtocolCopy}>
														<Text size='sm' weight='semibold'>
															{protocol.name}
														</Text>
														<Text size='xs' color='muted'>
															{protocol.description}
														</Text>
													</span>
													{addProtocol === protocolId ? (
														<span
															className={styles.uyutProtocolCheck}
															aria-hidden
														>
															<IconCheckmark size={12} />
														</span>
													) : null}
												</Card>
											);
										})}
										<Card
											hoverable
											className={`${styles.uyutProtocolCard} ${styles.uyutProtocolVirtual}`}
											onClick={() => push(
												'Виртуальное устройство — в прототипе «Уют»',
												'info',
											)}
										>
											<span
												className={styles.uyutProtocolLogo}
												aria-hidden
											>
												V
											</span>
											<span className={styles.uyutProtocolCopy}>
												<Text size='sm' weight='semibold'>
													Виртуальное устройство
												</Text>
												<Text size='xs' color='muted'>
													Создайте аксессуар без покупки железа — он появится в общем списке.
												</Text>
											</span>
											<span
												className={styles.uyutProtocolCheck}
												aria-hidden
											>
												<IconPlus size={12} />
											</span>
										</Card>
									</div>
									<Alert
										
										size='sm'
										title='Всё попадёт в Apple Home'
									>
										После добавления устройство автоматически появится в приложении «Дом»
										и будет доступно Siri.
									</Alert>
									<Text size='xs' color='muted'>
										Не знаете протокол? Посмотрите на коробку или инструкцию — там будет
										логотип Matter, Zigbee или Aqara.
									</Text>
								</>
							) : null}

							{addStep === 2 ? (
								<>
									<div className={styles.uyutScanPanel}>
										<span className={styles.uyutScanRadar}>
											<span className={styles.uyutScanRadarLogo}>
												{UYUT_PROTOCOLS[addProtocol ?? 'matter'].short}
											</span>
										</span>
										<Title level={3}>
											{addScanDone
												? `Найдено ${uyutPlural(addFound.length, ['устройство', 'устройства', 'устройств'])}`
												: 'Ищем устройства рядом'}
										</Title>
										<Text
											as='p'
											size='sm'
											color='muted'
										>
											{addScanDone
												? 'Выберите нужное — остальные можно добавить позже.'
												: 'Держите устройство недалеко от хаба «Уют». Обычно это занимает несколько секунд.'}
										</Text>
										<Chip
											mode='tag'
											size='sm'
											tone={addScanDone ? 'success' : 'info'}
											icon={<IconWifi size={12} aria-hidden />}
										>
											{addScanDone
												? `Протокол ${UYUT_PROTOCOLS[addProtocol ?? 'matter'].name} · связь установлена`
												: `Сканируем эфир ${UYUT_PROTOCOLS[addProtocol ?? 'matter'].name}…`}
										</Chip>
									</div>
									<Flex justify='between' align='center'>
										<Text
											size='xs'
											weight='semibold'
											color='muted'
										>
											{addScanDone ? 'Доступные устройства' : 'Поиск'}
										</Text>
										<Text size='xs' color='muted'>
											{addScanDone
												? UYUT_PROTOCOLS[addProtocol ?? 'matter'].name
												: '…'}
										</Text>
									</Flex>
									{addScanDone ? (
										<div className={styles.uyutFoundList}>
											{addFound.map((item, index) => (
												<Card
													key={item.id}
													hoverable
													className={[
														styles.uyutFoundDevice,
														addSelected === index
															? styles.uyutFoundDeviceSelected
															: '',
													].filter(Boolean).join(' ')}
													onClick={() => setAddSelected(index)}
													aria-pressed={addSelected === index}
												>
													<span
														className={styles.uyutFoundIcon}
														aria-hidden
													>
														{UYUT_DEVICE_TYPE_ICONS[item.type]}
													</span>
													<span className={styles.uyutFoundCopy}>
														<Text size='sm' weight='semibold'>
															{item.name}
														</Text>
														<Text size='xs' color='muted'>
															{`${item.manufacturer} · ${item.model}`}
														</Text>
													</span>
													<Flex
														width='auto'
														align='center'
														gap='sm'
														className={styles.uyutFoundSignal}
													>
														<IconWifi size={12} aria-hidden />
														<Text size='xs' color='muted'>
															{`${item.signal} dBm`}
														</Text>
													</Flex>
													{addSelected === index ? (
														<span
															className={styles.uyutFoundCheck}
															aria-hidden
														>
															<IconCheckmark size={12} />
														</span>
													) : null}
												</Card>
											))}
										</div>
									) : (
										<Flex
											direction='column'
											gap='sm'
											aria-hidden
										>
											<Skeleton variant='block' />
											<Skeleton variant='block' />
										</Flex>
									)}
								</>
							) : null}

							{addStep === 3 ? (
								<>
									{addSelected != null && addFound[addSelected]
										? (
											<div
												className={[styles.uyutFoundDevice, styles.uyutFoundDeviceStatic, styles.uyutFoundDeviceSelected,].join(' ')}
											>
												<span
													className={styles.uyutFoundIcon}
													aria-hidden
												>
													{UYUT_DEVICE_TYPE_ICONS[addFound[addSelected]!.type]}
												</span>
												<span className={styles.uyutFoundCopy}>
													<Text size='sm' weight='semibold'>
														{addFound[addSelected]!.name}
													</Text>
													<Text size='xs' color='muted'>
														{`${UYUT_PROTOCOLS[addProtocol ?? 'matter'].name} · ${addFound[addSelected]!.manufacturer} ${addFound[addSelected]!.model}`}
													</Text>
												</span>
												<Chip
													mode='tag'
													size='sm'
													tone='success'
													icon={<IconCheckmark size={12} />}
												>
													Найдено
												</Chip>
											</div>
										)
										: null}
									<div className={styles.uyutAddForm}>
										<TextField
											label='Название'
											value={addName}
											onChange={(event) => setAddName(event.target.value)}
											width='full'
										/>
										<Select
											label='Комната'
											options={UYUT_ROOMS.map((room) => ({
												value: room,
												label: room
											}))}
											value={addRoom}
											onChangeValue={(value) => setAddRoom(value)}
											width='full'
										/>
										<div className={styles.uyutToggleList}>
											<div className={styles.uyutToggleRow}>
												<span className={styles.uyutToggleCopy}>
													<Text size='sm' weight='semibold'>
														Добавить в избранное
													</Text>
													<Text size='xs' color='muted'>
														Будет на главном экране
													</Text>
												</span>
												<Switch
													size='sm'
													checked={addFavorite}
													aria-label='Добавить в избранное'
													onChangeValue={setAddFavorite}
												/>
											</div>
											<div className={styles.uyutToggleRow}>
												<span className={styles.uyutToggleCopy}>
													<Text size='sm' weight='semibold'>
														Показывать в Apple Home
													</Text>
													<Text size='xs' color='muted'>
														Появится в приложении «Дом»
													</Text>
												</span>
												<Switch
													size='sm'
													checked={addSyncHomekit}
													aria-label='Синхронизировать с Apple Home'
													onChangeValue={setAddSyncHomekit}
												/>
											</div>
										</div>
									</div>
								</>
							) : null}
						</Flex>
					</Modal.Body>
					<Modal.Footer align='between'>
						{addStep === 1 ? (
							<>
								<Text size='xs' color='muted'>
									Шаг 1 из 3
								</Text>
								<Button
									
									disabled={!addProtocol}
									postfix={<IconChevronRight size={16} />}
									onClick={() => {
										if (!addProtocol) return;
										setAddFound(UYUT_ADDABLE_DEVICES[addProtocol]);
										setAddScanDone(false);
										setAddSelected(null);
										setAddStep(2);
									}}
								>
									Далее
								</Button>
							</>
						) : addStep === 2 ? (
							<>
								<Button
									tone='neutral'
									appearance='ghost'
									prefix={<IconArrowLeft size={16} />}
									onClick={() => {
										setAddStep(1);
										setAddScanDone(false);
										setAddSelected(null);
									}}
								>
									Назад
								</Button>
								<Button
									
									disabled={!addScanDone || addSelected == null}
									postfix={<IconChevronRight size={16} />}
									onClick={() => {
										if (addSelected == null) return;
										const item = addFound[addSelected];
										if (!item) return;
										setAddName(item.name);
										setAddStep(3);
									}}
								>
									Подключить
								</Button>
							</>
						) : (
							<>
								<Button
									tone='neutral'
									appearance='ghost'
									prefix={<IconArrowLeft size={16} />}
									onClick={() => {
										setAddStep(2);
										setAddScanDone(true);
									}}
								>
									Назад
								</Button>
								<Button
									
									prefix={<IconPlus size={16} />}
									onClick={() => {
										const name = addName.trim();
										push(
											name
												? `Устройство «${name}» добавлено`
												: 'Устройство добавлено в дом',
											'success',
										);
										setAddOpen(false);
									}}
								>
									Добавить в дом
								</Button>
							</>
						)}
					</Modal.Footer>
					</Modal>
				</Sidebar.Provider>
			);
		},
	};

/* ---------- 6. Rivet — таблицы и вебхуки ---------- */

interface RivetTable {
	id: string;
	name: string;
	description: string;
	rows: number;
	fields: number;
	inbound: number;
	outbound: number;
	updated: string;
	tone: string;
	icon: React.ReactNode;
	draft?: boolean;
}

type RivetHookStatus = 'live' | 'paused' | 'error';
type RivetHookDirection = 'inbound' | 'outbound';

interface RivetWebhook {
	id: string;
	name: string;
	description: string;
	direction: RivetHookDirection;
	method: string;
	endpoint: string;
	tableId: string;
	status: RivetHookStatus;
	events24h: number;
	success: number | null;
	lastRun: string;
	icon: string;
	tone: string;
	tag?: string;
}

interface RivetView {
	id: string;
	name: string;
	description: string;
	count: number;
	icon: React.ReactNode;
	tone: string;
	filter: string;
	table: string;
	meta: string;
	actions: Array<{
		label: string;
		tone: 'success' | 'error';
	}>;
}

interface RivetActivityItem {
	id: string;
	group: string;
	category: 'schema' | 'webhooks' | 'team' | 'data';
	icon: React.ReactNode;
	tone: string;
	text: React.ReactNode;
	meta: string;
	badge: string;
	person: string;
}

const RIVET_TONES: Record<string, string> = {
	coral: 'var(--altum-color-status-error)',
	blue: 'var(--altum-color-chart-1)',
	olive: 'var(--altum-color-chart-2)',
	violet: 'var(--altum-color-chart-6)',
	amber: 'var(--altum-color-status-warning)',
	rose: 'var(--altum-color-chart-5)',
	slate: 'var(--altum-color-chart-1)',
	green: 'var(--altum-color-chart-2)',
};

function rivetToneStyle(tone: string): React.CSSProperties {
	return {'--rivet-tone': RIVET_TONES[tone] ?? 'var(--altum-color-chart-1)'} as React.CSSProperties;
}

function rivetNumber(value: number) {
	return value.toLocaleString('ru-RU');
}

function rivetPercent(value: number | null) {
	return value == null ? '—' : `${value.toFixed(1).replace('.', ',')}%`;
}

function RivetSparkline({
	values,
	color,
}: {
	values: number[];
	color: string;
}) {
	const width = 68;
	const height = 24;
	const min = Math.min(...values);
	const max = Math.max(...values);
	const span = max - min || 1;
	const points = values.map((value, index) => {
		const x = (index / Math.max(1, values.length - 1)) * width;
		const y = height - 3 - ((value - min) / span) * (height - 6);
		return `${x.toFixed(1)},${y.toFixed(1)}`;
	}).join(' ');

	return (
		<svg
			className={styles.rivetSparkline}
			width={width}
			height={height}
			viewBox={`0 0 ${width} ${height}`}
			aria-hidden
		>
			<polyline
				points={points}
				fill='none'
				stroke={color}
				strokeWidth={1.6}
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
}

function RivetToneIcon({
	tone,
	children,
	size = 'md',
}: {
	tone: string;
	children: React.ReactNode;
	size?: 'sm' | 'md';
}) {
	return (
		<span
			className={styles.rivetToneIcon}
			data-size={size}
			style={rivetToneStyle(tone)}
			aria-hidden
		>
			{children}
		</span>
	);
}

function RivetPageHead({
	eyebrow,
	title,
	subtitle,
	actions,
}: {
	eyebrow: React.ReactNode;
	title: React.ReactNode;
	subtitle?: React.ReactNode;
	actions?: React.ReactNode;
}) {
	return (
		<div className={styles.rivetPageHead}>
			<Flex
				direction='column'
				gap='sm'
				width='auto'
				className={styles.rivetPageHeadCopy}
			>
				<Flex
					width='auto'
					align='center'
					gap='sm'
				>
					<span className={styles.rivetEyebrowDot} aria-hidden />
					<Text
						size='xs'
						weight='medium'
						color='muted'
						className={styles.rivetEyebrow}
					>
						{eyebrow}
					</Text>
				</Flex>
				<Title level={1} size='xl'>
					{title}
				</Title>
				{subtitle ? (
					<Text
						size='sm'
						color='muted'
						className={styles.rivetSubtitle}
					>
						{subtitle}
					</Text>
				) : null}
			</Flex>
			{actions ? (
				<Flex
					width='auto'
					align='center'
					gap='sm'
					className={styles.rivetPageActions}
				>
					{actions}
				</Flex>
			) : null}
		</div>
	);
}

function RivetKpiCard({
	label,
	value,
	delta,
	deltaColor = 'success',
	icon,
	tone,
	spark,
	sparkColor,
	extra,
}: {
	label: React.ReactNode;
	value: React.ReactNode;
	delta: React.ReactNode;
	deltaColor?: 'success' | 'error' | 'muted';
	icon: React.ReactNode;
	tone: string;
	spark?: number[];
	sparkColor?: string;
	extra?: React.ReactNode;
}) {
	return (
		<Card className={styles.rivetStatCard}>
			<Flex direction='column' gap='sm'>
				<Flex
					justify='between'
					align='center'
					gap='sm'
				>
					<Text size='xs' color='muted'>
						{label}
					</Text>
					<RivetToneIcon tone={tone}>
						{icon}
					</RivetToneIcon>
				</Flex>
				<Title level={3} size='xl'>
					{value}
				</Title>
				<Flex
					justify='between'
					align='end'
					gap='sm'
				>
					<Text
						size='xs'
						color={deltaColor === 'error'
							? 'error'
							: deltaColor === 'muted'
								? 'muted'
								: 'success'}
					>
						{delta}
					</Text>
					{spark && sparkColor ? (
						<RivetSparkline values={spark} color={sparkColor} />
					) : extra}
				</Flex>
			</Flex>
		</Card>
	);
}

function RivetMiniMetrics({
	items,
}: {
	items: Array<{
		label: React.ReactNode;
		value: React.ReactNode;
	}>;
}) {
	return (
		<div className={styles.rivetMiniMetrics}>
			{items.map((item, index) => (
				<div
					key={index}
					className={styles.rivetMiniMetric}
				>
					<Text
						as='div'
						size='xs'
						color='muted'
					>
						{item.label}
					</Text>
					<div className={styles.rivetMiniValue}>
						{item.value}
					</div>
				</div>
			))}
		</div>
	);
}

function RivetViewCard({
	view,
	onOpen,
}: {
	view: RivetView;
	onOpen: () => void;
}) {
	return (
		<Card
			className={styles.rivetViewCard}
			hoverable
			onClick={onOpen}
		>
			<Flex direction='column' gap='sm'>
				<Flex
					justify='between'
					align='start'
					gap='sm'
					wrap={false}
				>
					<RivetToneIcon tone={view.tone}>
						{view.icon}
					</RivetToneIcon>
					<Flex.Item grow>
						<Flex
							direction='column'
							gap='none'
							width='full'
						>
							<Text size='sm' weight='semibold'>
								{view.name}
							</Text>
							<Text size='xs' color='muted'>
								{view.description}
							</Text>
						</Flex>
					</Flex.Item>
					<Flex
						direction='column'
						gap='none'
						width='auto'
						align='end'
						className={styles.rivetViewCount}
					>
						<Text size='lg' weight='bold'>
							{view.count}
						</Text>
						<Text size='xs' color='muted'>
							в очереди
						</Text>
					</Flex>
				</Flex>
				<Flex
					justify='between'
					align='center'
					gap='sm'
					className={styles.rivetViewFilter}
				>
					<Flex
						width='auto'
						align='center'
						gap='sm'
					>
						<IconToggles size={13} aria-hidden />
						<Text size='xs' color='muted'>
							{view.filter}
						</Text>
					</Flex>
					<Flex
						width='auto'
						align='center'
						gap='sm'
					>
						<IconViewList size={13} aria-hidden />
						<Text size='xs' color='muted'>
							{view.table}
						</Text>
					</Flex>
				</Flex>
				<Text size='xs' color='muted'>
					{view.meta}
				</Text>
				<Flex
					justify='between'
					align='center'
					gap='sm'
					className={styles.rivetViewFoot}
				>
					<Flex
						width='auto'
						align='center'
						gap='sm'
					>
						{view.actions.map((action) => (
							<span
								key={action.label}
								className={styles.rivetActionChip}
								data-tone={action.tone}
							>
								{action.label}
							</span>
						))}
					</Flex>
					<Flex
						width='auto'
						align='center'
						gap='sm'
					>
						<Text size='sm' weight='medium'>
							Открыть
						</Text>
						<IconArrowRight size={14} aria-hidden />
					</Flex>
				</Flex>
			</Flex>
		</Card>
	);
}

const RIVET_NAV_ITEMS: Array<{
	value: string;
	label: string;
	icon: React.ReactNode;
	badge?: number;
	badgeDot?: boolean;
}> = [
	{
		value: 'overview',
		label: 'Обзор',
		icon: <IconViewApps size={18} />,
	},
	{
		value: 'tables',
		label: 'Таблицы',
		icon: <IconViewList size={18} />,
		badge: 10,
	},
	{
		value: 'webhooks',
		label: 'Вебхуки',
		icon: <IconSwap size={18} />,
		badge: 12,
	},
	{
		value: 'views',
		label: 'Представления',
		icon: <IconViewListLarge size={18} />,
		badge: 4,
	},
	{
		value: 'transfers',
		label: 'Переносы',
		icon: <IconReturn size={18} />,
	},
	{
		value: 'publishing',
		label: 'Публикация',
		icon: <IconExport size={18} />,
	},
	{
		value: 'environments',
		label: 'Окружения',
		icon: <IconClockwise size={18} />,
	},
	{
		value: 'alerts',
		label: 'Алерты',
		icon: <IconWarning size={18} />,
		badge: 1,
	},
	{
		value: 'templates',
		label: 'Шаблоны',
		icon: <IconBox size={18} />,
	},
	{
		value: 'reports',
		label: 'Отчёты',
		icon: <IconDownload size={18} />,
	},
	{
		value: 'activity',
		label: 'Активность',
		icon: <IconPulse size={18} />,
		badgeDot: true,
	},
];

const RIVET_TABLES: RivetTable[] = [
	{
		id: 'customers',
		name: 'Customers',
		description: 'Клиенты, тарифы и жизненный цикл.',
		rows: 12480,
		fields: 8,
		inbound: 2,
		outbound: 0,
		updated: '2 мин назад',
		tone: 'coral',
		icon: <IconUserGroup size={18} />,
	},
	{
		id: 'orders',
		name: 'Orders',
		description: 'Платежи, статусы и источники заказов.',
		rows: 28934,
		fields: 10,
		inbound: 1,
		outbound: 2,
		updated: 'только что',
		tone: 'blue',
		icon: <IconCart size={18} />,
	},
	{
		id: 'inventory',
		name: 'Inventory',
		description: 'Остатки на складах в реальном времени.',
		rows: 1840,
		fields: 6,
		inbound: 0,
		outbound: 1,
		updated: '6 мин назад',
		tone: 'olive',
		icon: <IconBox size={18} />,
	},
	{
		id: 'events',
		name: 'Events',
		description: 'Поток продуктовых событий из веба и приложений.',
		rows: 48209,
		fields: 5,
		inbound: 0,
		outbound: 0,
		updated: 'только что',
		tone: 'violet',
		icon: <IconPulse size={18} />,
	},
	{
		id: 'subscriptions',
		name: 'Subscriptions',
		description: 'Повторяющиеся платежи и продления.',
		rows: 3912,
		fields: 6,
		inbound: 0,
		outbound: 0,
		updated: '18 мин назад',
		tone: 'amber',
		icon: <IconStack size={18} />,
	},
	{
		id: 'product_media',
		name: 'Product media',
		description: 'Файлы товаров и ссылки на CDN.',
		rows: 8,
		fields: 8,
		inbound: 1,
		outbound: 0,
		updated: '4 мин назад',
		tone: 'rose',
		icon: <IconPhoto size={18} />,
	},
	{
		id: 'support_tickets',
		name: 'Support tickets',
		description: 'Обращения клиентов из Help Scout.',
		rows: 128,
		fields: 6,
		inbound: 0,
		outbound: 0,
		updated: 'вчера',
		tone: 'slate',
		icon: <IconMail size={18} />,
		draft: true,
	},
	{
		id: 'content_submissions',
		name: 'Content submissions',
		description: 'Материалы из CMS, форм и партнёрских рассылок.',
		rows: 8,
		fields: 9,
		inbound: 1,
		outbound: 0,
		updated: '2 мин назад',
		tone: 'amber',
		icon: <IconChecklist size={18} />,
	},
	{
		id: 'daily_digests',
		name: 'Daily digests',
		description: 'Ежедневные сводки с массивом изображений.',
		rows: 3,
		fields: 7,
		inbound: 1,
		outbound: 0,
		updated: '5 мин назад',
		tone: 'rose',
		icon: <IconDocument size={18} />,
	},
	{
		id: 'news_items',
		name: 'News items',
		description: 'Новости и факты из массива items[].',
		rows: 6,
		fields: 12,
		inbound: 1,
		outbound: 2,
		updated: '7 мин назад',
		tone: 'blue',
		icon: <IconDocument size={18} />,
	},
];

const RIVET_WEBHOOKS: RivetWebhook[] = [
	{
		id: 'stripe-payments',
		name: 'Stripe payments',
		description: 'Создаёт заказы из успешных платежей Stripe.',
		direction: 'inbound',
		method: 'POST',
		endpoint: '/hooks/stripe-payments',
		tableId: 'orders',
		status: 'live',
		events24h: 1248,
		success: 99.8,
		lastRun: '12 сек назад',
		icon: 'S',
		tone: 'violet',
	},
	{
		id: 'shopify-customers',
		name: 'Shopify customers',
		description: 'Синхронизирует клиентов из Shopify.',
		direction: 'inbound',
		method: 'POST',
		endpoint: '/hooks/shopify-customers',
		tableId: 'customers',
		status: 'live',
		events24h: 386,
		success: 100,
		lastRun: '1 мин назад',
		icon: 'Sh',
		tone: 'olive',
	},
	{
		id: 'typeform-leads',
		name: 'Typeform leads',
		description: 'Создаёт лиды из формы на сайте.',
		direction: 'inbound',
		method: 'POST',
		endpoint: '/hooks/typeform-leads',
		tableId: 'customers',
		status: 'paused',
		events24h: 0,
		success: null,
		lastRun: '2 дня назад',
		icon: 'TF',
		tone: 'blue',
	},
	{
		id: 'product-media-upload',
		name: 'Product media upload',
		description: 'Принимает файлы товаров из формы и загружает их в CDN.',
		direction: 'inbound',
		method: 'POST',
		endpoint: '/hooks/product-media',
		tableId: 'product_media',
		status: 'live',
		events24h: 214,
		success: 99.1,
		lastRun: '2 мин назад',
		icon: 'Up',
		tone: 'rose',
		tag: 'multipart',
	},
	{
		id: 'editorial-intake',
		name: 'Editorial intake',
		description: 'Принимает материалы из CMS и отправляет их на проверку.',
		direction: 'inbound',
		method: 'POST',
		endpoint: '/hooks/editorial-intake',
		tableId: 'content_submissions',
		status: 'live',
		events24h: 38,
		success: 100,
		lastRun: '3 мин назад',
		icon: 'Ed',
		tone: 'olive',
	},
	{
		id: 'daily-digest-upload',
		name: 'Daily digest upload',
		description: 'Принимает сводку и массив изображений из формы.',
		direction: 'inbound',
		method: 'POST',
		endpoint: '/hooks/daily-digest',
		tableId: 'daily_digests',
		status: 'live',
		events24h: 14,
		success: 100,
		lastRun: '9 мин назад',
		icon: 'DG',
		tone: 'rose',
		tag: 'multipart',
	},
	{
		id: 'digest-items',
		name: 'Digest items array',
		description: 'Разбирает items[] и создаёт по строке на каждый объект.',
		direction: 'inbound',
		method: 'POST',
		endpoint: '/hooks/digest-items',
		tableId: 'news_items',
		status: 'live',
		events24h: 64,
		success: 99.4,
		lastRun: '4 мин назад',
		icon: 'Ar',
		tone: 'blue',
		tag: 'items[]',
	},
	{
		id: 'orders-fulfillment',
		name: 'Fulfillment service',
		description: 'Передаёт оплаченные заказы в 3PL.',
		direction: 'outbound',
		method: 'POST',
		endpoint: 'https://api.fulfill.io/v1/orders',
		tableId: 'orders',
		status: 'live',
		events24h: 742,
		success: 98.9,
		lastRun: '24 сек назад',
		icon: 'Fu',
		tone: 'coral',
		tag: 'filter',
	},
	{
		id: 'slack-alerts',
		name: 'Slack alerts',
		description: 'Отправляет уведомления о новых заказах.',
		direction: 'outbound',
		method: 'POST',
		endpoint: 'https://hooks.slack.com/services/T0…/B8…',
		tableId: 'orders',
		status: 'live',
		events24h: 1486,
		success: 99.5,
		lastRun: '8 сек назад',
		icon: 'Sl',
		tone: 'amber',
	},
	{
		id: 'warehouse-sync',
		name: 'Warehouse sync',
		description: 'Обновляет остатки в WMS каждые 5 минут.',
		direction: 'outbound',
		method: 'PUT',
		endpoint: 'https://wms.acme.io/api/stock',
		tableId: 'inventory',
		status: 'error',
		events24h: 980,
		success: 92.4,
		lastRun: '4 мин назад',
		icon: 'W',
		tone: 'rose',
	},
	{
		id: 'news-feed',
		name: 'News feed API',
		description: 'Отдаёт только новости выбранного выпуска по фильтру.',
		direction: 'outbound',
		method: 'GET',
		endpoint: 'https://api.acme.dev/v1/news',
		tableId: 'news_items',
		status: 'live',
		events24h: 324,
		success: 100,
		lastRun: '2 мин назад',
		icon: 'NF',
		tone: 'blue',
		tag: 'filter',
	},
	{
		id: 'article-lookup',
		name: 'Article by ID',
		description: 'Возвращает одну запись по произвольному ключу из запроса.',
		direction: 'outbound',
		method: 'GET',
		endpoint: 'https://api.acme.dev/v1/news/{id}',
		tableId: 'news_items',
		status: 'live',
		events24h: 96,
		success: 99.8,
		lastRun: '6 мин назад',
		icon: 'ID',
		tone: 'violet',
		tag: 'lookup',
	},
];

const RIVET_VIEWS: RivetView[] = [
	{
		id: 'content-review',
		name: 'Контент на проверку',
		description: 'Материалы, которые пришли из CMS и ждут решения редактора.',
		count: 5,
		icon: <IconPreview size={18} />,
		tone: 'amber',
		filter: 'status = review',
		table: 'Content submissions',
		meta: '3 действия',
		actions: [
			{
				label: 'Одобрить',
				tone: 'success'
			},
			{
				label: 'Отклонить',
				tone: 'error'
			},
		],
	},
	{
		id: 'digest-groups',
		name: 'Сводки по дням',
		description: 'Новости, сгруппированные по выпуску. Можно обработать весь массив разом.',
		count: 6,
		icon: <IconStack size={18} />,
		tone: 'blue',
		filter: 'review_status = pending',
		table: 'News items',
		meta: '2 группы · по included_in_digest',
		actions: [
			{
				label: 'Одобрить сводку',
				tone: 'success'
			},
			{
				label: 'Отклонить сводку',
				tone: 'error'
			},
		],
	},
	{
		id: 'awaiting-payment',
		name: 'Ожидают оплаты',
		description: 'Заказы, по которым ещё не подтверждён платёж.',
		count: 11,
		icon: <IconClock size={18} />,
		tone: 'slate',
		filter: 'status = pending',
		table: 'Orders',
		meta: '2 действия',
		actions: [
			{
				label: 'Отметить оплаченным',
				tone: 'success'
			},
			{
				label: 'Отменить',
				tone: 'error'
			},
		],
	},
	{
		id: 'trial-clients',
		name: 'Клиенты на триале',
		description: 'Новые клиенты, которым нужно помочь с активацией.',
		count: 2,
		icon: <IconUserGroup size={18} />,
		tone: 'violet',
		filter: 'status = trial',
		table: 'Customers',
		meta: '2 действия',
		actions: [
			{
				label: 'Активировать',
				tone: 'success'
			},
			{
				label: 'Отметить churn',
				tone: 'error'
			},
		],
	},
];

const RIVET_ACTIVITY: RivetActivityItem[] = [
	{
		id: 'a0',
		group: 'Сегодня',
		category: 'data',
		icon: <IconUpload size={14} />,
		tone: 'violet',
		text: (
			<>
				загрузила
				{' '}
				<strong>
arc-desk-front.jpg
</strong>
				{' '}
				через Product media upload
			</>
		),
		meta: 'Мия Чен · 237 КБ · multipart',
		badge: 'Файлы',
		person: 'МЧ',
	},
	{
		id: 'a1',
		group: 'Сегодня',
		category: 'webhooks',
		icon: <IconSwap size={14} />,
		tone: 'olive',
		text: (
			<>
				подключил вебхук
				{' '}
				<strong>
Stripe payments
</strong>
				{' '}
				к таблице
				{' '}
				<code>
orders
</code>
			</>
		),
		meta: 'Алекс Морган · 8 полей сопоставлено',
		badge: 'Маппинг',
		person: 'АМ',
	},
	{
		id: 'a2',
		group: 'Сегодня',
		category: 'schema',
		icon: <IconPencil size={14} />,
		tone: 'blue',
		text: (
			<>
				добавила поле
				{' '}
				<strong>
notes
</strong>
				{' '}
				в таблицу
				{' '}
				<strong>
Orders
</strong>
			</>
		),
		meta: 'Мия Чен · Схема · text',
		badge: 'Схема',
		person: 'МЧ',
	},
	{
		id: 'a3',
		group: 'Сегодня',
		category: 'webhooks',
		icon: <IconWarning size={14} />,
		tone: 'coral',
		text: (
			<>
				вебхук
				{' '}
				<strong>
Warehouse sync
</strong>
				{' '}
				ответил
				{' '}
				<code>
502 Bad Gateway
</code>
			</>
		),
		meta: 'Система · 3 повтора · 4 минуты назад',
		badge: 'Ошибка',
		person: 'S',
	},
	{
		id: 'a4',
		group: 'Вчера',
		category: 'schema',
		icon: <IconPlus size={14} />,
		tone: 'olive',
		text: (
			<>
				создал таблицу
				{' '}
				<strong>
Support tickets
</strong>
			</>
		),
		meta: 'Алекс Морган · 6 полей · черновик',
		badge: 'Схема',
		person: 'АМ',
	},
	{
		id: 'a5',
		group: 'Вчера',
		category: 'webhooks',
		icon: <IconClockwise size={14} />,
		tone: 'amber',
		text: (
			<>
				включил повторные доставки для
				{' '}
				<strong>
Fulfillment service
</strong>
			</>
		),
		meta: 'Алекс Морган · до 3 попыток',
		badge: 'Вебхуки',
		person: 'АМ',
	},
	{
		id: 'a6',
		group: 'Вчера',
		category: 'data',
		icon: <IconDownload size={14} />,
		tone: 'violet',
		text: (
			<>
				экспортировала
				{' '}
				<strong>
12 480 записей
</strong>
				{' '}
				из таблицы
				{' '}
				<code>
customers
</code>
			</>
		),
		meta: 'Мия Чен · CSV · 2,4 МБ',
		badge: 'Данные',
		person: 'МЧ',
	},
	{
		id: 'a7',
		group: 'Вчера',
		category: 'team',
		icon: <IconUserGroup size={14} />,
		tone: 'violet',
		text: (
			<>
				пригласила
				{' '}
				<strong>
Данио Волкова
</strong>
				{' '}
				в воркспейс
			</>
		),
		meta: 'София Рид · Роль: Editor',
		badge: 'Команда',
		person: 'СР',
	},
];

const RIVET_SECTION_COPY: Record<string, {
	eyebrow: string;
	description: string;
}> = {
	transfers: {
		eyebrow: 'Данные',
		description: 'Переносите записи между таблицами по триггеру или вручную.',
	},
	publishing: {
		eyebrow: 'Доступ',
		description: 'Публичные формы и встраиваемые представления для внешних пользователей.',
	},
	environments: {
		eyebrow: 'Доступ',
		description: 'Сравнивайте Staging и Production и продвигайте изменения безопасно.',
	},
	alerts: {
		eyebrow: 'Мониторинг',
		description: 'Правила мониторинга, пороги и последние срабатывания.',
	},
	templates: {
		eyebrow: 'Старт',
		description: 'Готовые сценарии, чтобы быстро начать работу с таблицами и вебхуками.',
	},
	reports: {
		eyebrow: 'Данные',
		description: 'Расписания отчётов и история экспорта.',
	},
};

const RIVET_CHART_RANGES: Record<string, {
	categories: string[];
	inbound: number[];
	outbound: number[];
	total: number;
}> = {
	'24h': {
		categories: [
			'00',
			'04',
			'08',
			'12',
			'16',
			'20'
		],
		inbound: [
			420,
			380,
			520,
			760,
			700,
			560
		],
		outbound: [
			90,
			70,
			110,
			150,
			130,
			120
		],
		total: 4860,
	},
	'7d': {
		categories: [
			'Пн',
			'Вт',
			'Ср',
			'Чт',
			'Пт',
			'Сб',
			'Вс'
		],
		inbound: [
			520,
			600,
			560,
			878,
			760,
			640,
			560
		],
		outbound: [
			110,
			130,
			120,
			173,
			140,
			120,
			110
		],
		total: 5592,
	},
	'30d': {
		categories: [
			'1',
			'6',
			'11',
			'16',
			'21',
			'26',
			'30'
		],
		inbound: [
			2200,
			2600,
			2380,
			3100,
			2920,
			3400,
			3100
		],
		outbound: [
			520,
			610,
			580,
			690,
			650,
			720,
			680
		],
		total: 22410,
	},
};

export const RivetTablesApp: Story<Record<string, never>> = {
	name: 'Rivet — таблицы и вебхуки',
	render: function RivetTablesAppRender() {
		const {toasts, push, dismiss} = useToasts();
		const [nav, setNav] = useState('overview');
		const [tables, setTables] = useState(RIVET_TABLES);
		const [webhooks, setWebhooks] = useState(RIVET_WEBHOOKS);
		const [chartRange, setChartRange] = useState('7d');
		const [paletteOpen, setPaletteOpen] = useState(false);
		const [tableQuery, setTableQuery] = useState('');
		const [tableFilter, setTableFilter] = useState('all');
		const [hookQuery, setHookQuery] = useState('');
		const [hookFilter, setHookFilter] = useState('all');
		const [activityFilter, setActivityFilter] = useState('all');
		const [newTableOpen, setNewTableOpen] = useState(false);
		const [newTableName, setNewTableName] = useState('');
		const [newTableDescription, setNewTableDescription] = useState('');

		const currentNav = RIVET_NAV_ITEMS.find((item) => item.value === nav);
		const pageTitle = currentNav?.label ?? 'Обзор';
		const chart = RIVET_CHART_RANGES[chartRange] ?? RIVET_CHART_RANGES['7d'];
		const rowsTotal = tables.reduce((sum, table) => sum + table.rows, 0);
		const activeHooks = webhooks.filter((hook) => hook.status !== 'paused').length;
		const pausedHooks = webhooks.filter((hook) => hook.status === 'paused').length;
		const errorHooks = webhooks.filter((hook) => hook.status === 'error').length;
		const inboundHooks = webhooks.filter((hook) => hook.direction === 'inbound');
		const outboundHooks = webhooks.filter((hook) => hook.direction === 'outbound');
		const events24h = webhooks.reduce((sum, hook) => sum + hook.events24h, 0);
		const successHooks = webhooks.filter((hook) => hook.success != null);
		const averageSuccess = successHooks.length
			? successHooks.reduce((sum, hook) => sum + (hook.success ?? 0), 0) / successHooks.length
			: 0;
		const connectedTables = tables.filter((table) => table.inbound + table.outbound > 0).length;
		const filteredTables = tables.filter((table) => {
			const query = tableQuery.trim().toLowerCase();
			const matchesQuery = !query || `${table.name} ${table.description}`.toLowerCase().includes(query);
			const matchesFilter = tableFilter === 'all'
				|| (tableFilter === 'connected' && table.inbound + table.outbound > 0)
				|| (tableFilter === 'draft' && table.draft);
			return matchesQuery && matchesFilter;
		});
		const filteredHooks = webhooks.filter((hook) => {
			const query = hookQuery.trim().toLowerCase();
			const matchesQuery = !query
				|| `${hook.name} ${hook.description} ${hook.endpoint}`.toLowerCase().includes(query);
			const matchesFilter = hookFilter === 'all'
				|| hookFilter === hook.direction
				|| (hookFilter === 'issues' && hook.status === 'error');
			return matchesQuery && matchesFilter;
		});
		const filteredInbound = filteredHooks.filter((hook) => hook.direction === 'inbound');
		const filteredOutbound = filteredHooks.filter((hook) => hook.direction === 'outbound');
		const filteredActivity = RIVET_ACTIVITY.filter((item) => (
			activityFilter === 'all' || item.category === activityFilter
		));
		const deliveryHooks = webhooks.slice(0, 4);
		const commandGroups: ActionListGroup[] = [
			{
				id: 'nav',
				label: 'Навигация'
			},
			{
				id: 'actions',
				label: 'Действия'
			},
		];
		const commandItems: ActionListItem[] = [
			...RIVET_NAV_ITEMS.map((item) => ({
				id: `go-${item.value}`,
				groupId: 'nav',
				label: item.label,
				onSelect: () => {
					setNav(item.value);
					setPaletteOpen(false);
				}
			})),
			{
				id: 'new-table',
				groupId: 'actions',
				label: 'Новая таблица',
				onSelect: () => {
					setPaletteOpen(false);
					setNewTableOpen(true);
				}
			},
		];

		const tableColumns: Column<RivetTable>[] = [
			{
				key: 'name',
				header: 'НАЗВАНИЕ',
				render: (row) => (
					<Flex
						width='auto'
						align='center'
						gap='sm'
					>
						<RivetToneIcon tone={row.tone}>
							{row.icon}
						</RivetToneIcon>
						<Flex
							direction='column'
							gap='none'
							width='auto'
						>
							<Flex
								width='auto'
								align='center'
								gap='sm'
							>
								<Text weight='semibold'>
									{row.name}
								</Text>
								{row.draft ? (
									<Badge
										position='standalone'
										size='sm'
										tone='warning'
										label='Черновик'
									/>
								) : null}
							</Flex>
							<Text size='xs' color='muted'>
								{row.description}
							</Text>
						</Flex>
					</Flex>
				),
			},
			{
				key: 'rows',
				header: 'ЗАПИСЕЙ',
				width: 120,
				render: (row) => (
					<Text size='sm'>
						{rivetNumber(row.rows)}
					</Text>
				),
			},
			{
				key: 'fields',
				header: 'ПОЛЕЙ',
				width: 100,
				render: (row) => (
					<Text size='sm' color='muted'>
						{row.fields}
						{' '}
						пол.
					</Text>
				),
			},
			{
				key: 'connections',
				header: 'ПОДКЛЮЧЕНИЯ',
				width: 160,
				render: (row) => (
					row.inbound + row.outbound > 0
						? (
							<Flex
								width='auto'
								align='center'
								gap='sm'
							>
								{row.inbound > 0 ? (
									<span className={styles.rivetConnChip} data-direction='inbound'>
										<IconArrowDown size={11} aria-hidden />
										{row.inbound}
									</span>
								) : null}
								{row.outbound > 0 ? (
									<span className={styles.rivetConnChip} data-direction='outbound'>
										<IconArrowUp size={11} aria-hidden />
										{row.outbound}
									</span>
								) : null}
							</Flex>
						)
						: (
							<Text size='xs' color='muted'>
								— нет
							</Text>
						)
				),
			},
			{
				key: 'updated',
				header: 'ОБНОВЛЕНО',
				width: 150,
				render: (row) => (
					<Text size='sm' color='muted'>
						{row.updated}
					</Text>
				),
			},
			{
				key: 'open',
				header: '',
				width: 44,
				render: () => (
					<IconChevronRight size={16} aria-hidden />
				),
			},
		];

		const openNewTable = () => {
			setNewTableName('');
			setNewTableDescription('');
			setNewTableOpen(true);
		};

		const submitNewTable = () => {
			const name = newTableName.trim();
			if (!name) {
				push('Укажите название таблицы', 'warning');
				return;
			}
			setTables((prev) => [
				{
					id: `table-${Date.now()}`,
					name,
					description: newTableDescription.trim() || 'Новая таблица в воркспейсе.',
					rows: 0,
					fields: 1,
					inbound: 0,
					outbound: 0,
					updated: 'только что',
					tone: 'blue',
					icon: <IconViewList size={18} />,
				},
				...prev,
			]);
			setNewTableOpen(false);
			setNav('tables');
			push(`Таблица «${name}» создана`, 'success');
		};

		const renderHookGroup = (
			title: string,
			description: string,
			direction: RivetHookDirection,
			items: RivetWebhook[],
		) => {
			if (!items.length) return null;
			return (
				<section className={styles.rivetHookGroup}>
					<Flex
						width='auto'
						align='center'
						gap='sm'
					>
						<span
							className={styles.rivetHookGroupIcon}
							data-direction={direction}
							aria-hidden
						>
							{direction === 'inbound'
								? <IconArrowDown size={14} />
								: <IconArrowUp size={14} />}
						</span>
						<Title level={2} size='sm'>
							{title}
						</Title>
						<Text size='xs' color='muted'>
							{description}
						</Text>
						<Badge
							position='standalone'
							size='sm'
							tone='neutral'
							label={items.length}
						/>
					</Flex>
					<div className={styles.rivetHookList}>
						{items.map((hook) => {
							const table = tables.find((item) => item.id === hook.tableId);
							return (
								<div
									key={hook.id}
									className={styles.rivetHookRow}
								>
									<RivetToneIcon tone={hook.tone}>
										<Text size='xs' weight='semibold'>
											{hook.icon}
										</Text>
									</RivetToneIcon>
									<div className={styles.rivetHookMain}>
										<Flex
											width='auto'
											align='center'
											gap='sm'
											wrap
										>
											<Text size='sm' weight='semibold'>
												{hook.name}
											</Text>
											{hook.tag ? (
												<span className={styles.rivetTag}>
													{hook.tag}
												</span>
											) : null}
											{hook.status === 'error' ? (
												<Badge
													position='standalone'
													size='sm'
													tone='danger'
													label='502'
												/>
											) : null}
										</Flex>
										<Text size='xs' color='muted'>
											{hook.lastRun}
											{' · '}
											{hook.description}
										</Text>
									</div>
									<div className={styles.rivetEndpoint}>
										<span className={styles.rivetMethod}>
											{hook.method}
										</span>
										<span className={styles.rivetEndpointPath}>
											{hook.endpoint}
										</span>
									</div>
									<Flex
										width='auto'
										align='center'
										gap='sm'
										className={styles.rivetHookTable}
									>
										<IconViewList size={14} aria-hidden />
										<Text size='xs'>
											{table?.name ?? hook.tableId}
										</Text>
									</Flex>
									<div className={styles.rivetHookEvents}>
										<Text size='sm' weight='semibold'>
											{rivetNumber(hook.events24h)}
										</Text>
										<Text size='xs' color='muted'>
											24 часа
										</Text>
									</div>
									<div className={styles.rivetHealthCell}>
										<Flex
											justify='between'
											align='center'
											width='full'
										>
											<Text size='xs' weight='semibold'>
												{rivetPercent(hook.success)}
											</Text>
											<Text size='xs' color='muted'>
												success
											</Text>
										</Flex>
										<Progress
											percentage={hook.success ?? 0}
											size='sm'
											showValueText={false}
											aria-label='Доля успешных вызовов вебхука'
											variant={hook.success != null && hook.success < 93
												? 'error'
												: hook.success != null && hook.success < 97
													? 'warning'
													: 'success'}
										/>
									</div>
									<Switch
										size='sm'
										checked={hook.status !== 'paused'}
										aria-label={`${hook.status === 'paused' ? 'Включить' : 'Поставить на паузу'} ${hook.name}`}
										onChangeValue={(checked) => {
											setWebhooks((prev) => prev.map((item) => (
												item.id === hook.id
													? {
														...item,
														status: checked ? 'live' : 'paused'
													}
													: item
											)));
										}}
									/>
									<IconChevronRight
										size={16}
										aria-hidden
										className={styles.rivetRowChevron}
									/>
								</div>
							);
						})}
					</div>
				</section>
			);
		};

		return (
			<Sidebar.Provider
				value={nav}
				onChangeValue={setNav}
				mobileBreakpoint={1080}
				aria-label='Разделы приложения Rivet'
			>
				<div className={styles.rivetShell}>
					<Sidebar className={styles.rivetSidebar}>
						<Sidebar.Header className={styles.rivetSidebarHeader}>
							<Flex
								direction='column'
								gap='md'
								width='full'
							>
								<Flex
									width='auto'
									align='center'
									gap='sm'
								>
									<span className={styles.rivetBrandMark} aria-hidden>
										<IconSwap size={20} />
									</span>
									<Text size='lg' weight='bold'>
										Rivet
									</Text>
									<Badge
										position='standalone'
										size='sm'
										tone='neutral'
										label='beta'
									/>
								</Flex>
								<button
									type='button'
									className={styles.rivetWorkspace}
									onClick={() => push('Переключение пространства — в прототипе Rivet', 'info')}
								>
									<Avatar name='Acme' size={30} />
									<Flex
										direction='column'
										gap='none'
										width='auto'
										className={styles.rivetWorkspaceCopy}
									>
										<Text size='sm' weight='semibold'>
											Acme Labs
										</Text>
										<Text size='xs' color='muted'>
											Про-воркспейс
										</Text>
									</Flex>
									<IconChevronUpDown size={14} aria-hidden />
								</button>
							</Flex>
						</Sidebar.Header>
						<Sidebar.Content>
							<Sidebar.Group>
								<Sidebar.GroupLabel>
									Воркспейс
								</Sidebar.GroupLabel>
								{RIVET_NAV_ITEMS.map((item) => (
									<Sidebar.Item
										key={item.value}
										value={item.value}
										icon={item.icon}
										badge={item.badge}
										badgeDot={item.badgeDot}
									>
										{item.label}
									</Sidebar.Item>
								))}
							</Sidebar.Group>
							<Sidebar.Group>
								<Sidebar.GroupLabel>
									Закреплено
								</Sidebar.GroupLabel>
								{tables.slice(0, 3).map((table) => (
									<Sidebar.Item
										key={table.id}
										value={`pin-${table.id}`}
										icon={(
											<span
												className={styles.rivetPinDot}
												style={rivetToneStyle(table.tone)}
												aria-hidden
											/>
										)}
										badge={rivetNumber(table.rows)}
										onClick={(event) => {
											event.preventDefault();
											setNav('tables');
										}}
									>
										{table.name}
									</Sidebar.Item>
								))}
							</Sidebar.Group>
						</Sidebar.Content>
						<Sidebar.Footer>
							<div className={styles.rivetUsageCard}>
								<Flex
									justify='between'
									align='center'
									width='full'
								>
									<Text size='xs' color='muted'>
										События за месяц
									</Text>
									<Text size='xs' weight='semibold'>
										50%
									</Text>
								</Flex>
								<Flex
									align='baseline'
									gap='sm'
									width='full'
								>
									<Text size='sm' weight='bold'>
										12 408
									</Text>
									<Text size='xs' color='muted'>
										/ 25 000
									</Text>
								</Flex>
								<Progress
									percentage={50}
									size='sm'
									showValueText={false}
									aria-label='Использование лимита запросов'
								/>
								<Link
									as='button'
									size='sm'
									
									onClick={() => push('Увеличение лимита — в прототипе Rivet', 'info')}
								>
									Увеличить лимит
								{<IconArrowRight size={13} />}
</Link>
							</div>
							<div className={styles.rivetUser}>
								<Avatar name='Алекс Морган' size={30} />
								<Flex
									direction='column'
									gap='none'
									width='auto'
									className={styles.rivetWorkspaceCopy}
								>
									<Text size='sm' weight='semibold'>
										Алекс Морган
									</Text>
									<Text size='xs' color='muted'>
										alex@acmelabs.io
									</Text>
								</Flex>
								<ButtonIcon
									tone='neutral'
									appearance='ghost'
									size='sm'
									aria-label='Настройки'
									icon={<IconGear size={16} />}
									onClick={() => push('Настройки профиля — в прототипе Rivet', 'info')}
								/>
							</div>
						</Sidebar.Footer>
					</Sidebar>
					<div className={styles.rivetMain}>
						<header className={styles.rivetTopbar}>
							<Flex
								width='auto'
								align='center'
								gap='sm'
							>
								<Sidebar.MobileTrigger />
								<div className={styles.rivetCrumbs}>
									<Text size='sm' color='muted'>
										Acme Labs
									</Text>
									<span className={styles.rivetCrumbSep} aria-hidden>
										/
									</span>
									<Text size='sm' weight='medium'>
										{pageTitle}
									</Text>
								</div>
							</Flex>
							<Flex
								width='auto'
								align='center'
								gap='sm'
							>
								<button
									type='button'
									className={styles.rivetSearchTrigger}
									onClick={() => setPaletteOpen(true)}
								>
									<IconSearch size={16} aria-hidden />
									<span className={styles.rivetSearchLabel}>
										Поиск по воркспейсу
									</span>
									<Kbd>
⌘K
</Kbd>
								</button>
								<button
									type='button'
									className={styles.rivetEnv}
									onClick={() => push('Окружение Production', 'info')}
								>
									<span className={styles.rivetEnvDot} aria-hidden />
									Production
									<IconChevronDown size={14} aria-hidden />
								</button>
								<ButtonIcon
									tone='neutral'
									appearance='ghost'
									aria-label='Переключить тему'
									icon={<IconBrightnessMedium size={18} />}
									className={styles.rivetTopbarOptional}
									onClick={() => push('Тема переключается в ThemeProvider', 'info')}
								/>
								<ButtonIcon
									tone='neutral'
									appearance='ghost'
									aria-label='Помощь'
									icon={<IconHelp size={18} />}
									className={styles.rivetTopbarOptional}
									onClick={() => push('Документация Rivet', 'info')}
								/>
								<span className={styles.rivetBellWrap}>
									<ButtonIcon
										tone='neutral'
										appearance='ghost'
										aria-label='Уведомления'
										icon={<IconBell size={18} />}
										onClick={() => push('Новых уведомлений нет', 'info')}
									/>
									<span className={styles.rivetBellDot} aria-hidden />
								</span>
								<button
									type='button'
									className={styles.rivetAvatarButton}
									aria-label='Открыть профиль'
									onClick={() => push('Профиль — в прототипе Rivet', 'info')}
								>
									<Avatar name='Алекс Морган' size={28} />
								</button>
							</Flex>
						</header>
						<main className={styles.rivetContent}>
							{nav === 'overview' && (
								<>
									<RivetPageHead
										eyebrow='Вторник, 8 декабря'
										title='Добрый день, Алекс'
										subtitle='Вот что происходит в воркспейсе сегодня. Данные обновляются в реальном времени.'
										actions={(
											<>
												<Button
													tone='neutral'
													appearance='outline'
													size='sm'
													prefix={<IconToggles size={15} />}
													onClick={() => push('Настройка дашборда — в прототипе Rivet', 'info')}
												>
													Настроить дашборд
												</Button>
												<Button
													tone='neutral'
													appearance='outline'
													size='sm'
													prefix={<IconCalendar size={15} />}
													postfix={<IconChevronDown size={14} />}
												>
													8 — 14 дек
												</Button>
												<Button
													
													size='sm'
													prefix={<IconPlus size={15} />}
													onClick={openNewTable}
												>
													Новая таблица
												</Button>
											</>
										)}
									/>
									<div className={styles.rivetMetrics}>
										<RivetKpiCard
											label='Записей в таблицах'
											value={rivetNumber(rowsTotal)}
											delta={(
												<>
													↑
													{' '}
													<strong>
12,4%
</strong>
													{' '}
													за неделю
												</>
											)}
											icon={<IconStack size={16} />}
											tone='coral'
											spark={[
												24,
												31,
												27,
												38,
												34,
												43,
												47,
												51
											]}
											sparkColor='var(--altum-color-status-error)'
										/>
										<RivetKpiCard
											label='Событий за 24 часа'
											value={rivetNumber(events24h)}
											delta={(
												<>
													↑
													{' '}
													<strong>
8,1%
</strong>
													{' '}
													ко вчера
												</>
											)}
											icon={<IconPulse size={16} />}
											tone='blue'
											spark={[
												20,
												28,
												24,
												36,
												32,
												39,
												44,
												48
											]}
											sparkColor='var(--altum-color-chart-4)'
										/>
										<RivetKpiCard
											label='Активные вебхуки'
											value={(
												<>
													{activeHooks}
													<span className={styles.rivetFraction}>
														{' / '}
														{webhooks.length}
													</span>
												</>
											)}
											delta={`${pausedHooks} на паузе · ${errorHooks} с ошибкой`}
											deltaColor='muted'
											icon={<IconSwap size={16} />}
											tone='olive'
											extra={(
												<span className={styles.rivetMiniStack}>
													{webhooks.slice(0, 3).map((hook) => (
														<span
															key={hook.id}
															className={styles.rivetMiniHook}
															style={rivetToneStyle(hook.tone)}
														>
															{hook.icon}
														</span>
													))}
													<span className={styles.rivetMiniMore}>
														+
														{Math.max(0, webhooks.length - 3)}
													</span>
												</span>
											)}
										/>
										<RivetKpiCard
											label='Успешные доставки'
											value={(
												<>
													{rivetPercent(averageSuccess)}
												</>
											)}
											delta='33 ошибки за 24 ч'
											deltaColor='muted'
											icon={<IconCheckmark size={16} />}
											tone='amber'
											spark={[
												39,
												42,
												36,
												44,
												40,
												45,
												43,
												47
											]}
											sparkColor='var(--altum-color-status-warning)'
										/>
									</div>
									<section className={styles.rivetSection}>
										<Flex
											justify='between'
											align='end'
											gap='sm'
										>
											<Flex
												direction='column'
												gap='none'
												width='auto'
											>
												<Title level={2} size='md'>
													Мои представления
												</Title>
												<Text size='xs' color='muted'>
													Очереди, которые вы выбрали для ежедневного обзора.
												</Text>
											</Flex>
											<Link
												as='button'
												size='sm'
												
												onClick={() => setNav('views')}
											>
{<IconToggles size={14} />}
												Настроить
											</Link>
										</Flex>
										<div className={styles.rivetViewGrid}>
											{RIVET_VIEWS.slice(0, 2).map((view) => (
												<RivetViewCard
													key={view.id}
													view={view}
													onOpen={() => setNav('views')}
												/>
											))}
											<button
												type='button'
												className={styles.rivetAddView}
												onClick={() => setNav('views')}
											>
												<span className={styles.rivetAddIcon} aria-hidden>
													<IconPlus size={16} />
												</span>
												<Text size='sm' weight='semibold'>
													Добавить ещё виджет
												</Text>
												<Text size='xs' color='muted'>
													Выберите очередь для дашборда
												</Text>
											</button>
										</div>
									</section>
									<div className={styles.rivetDashboardGrid}>
										<Card className={styles.rivetChartCard}>
											<Flex
												justify='between'
												align='start'
												gap='md'
												wrap
											>
												<Flex
													direction='column'
													gap='none'
													width='auto'
												>
													<Title level={2} size='md'>
														Поток событий
													</Title>
													<Text size='xs' color='muted'>
														Входящие и исходящие доставки
													</Text>
												</Flex>
												<Flex
													width='auto'
													align='center'
													gap='md'
													wrap
												>
													<Flex
														width='auto'
														align='center'
														gap='sm'
													>
														<span className={styles.rivetLegend}>
															<span
																className={styles.rivetLegendDot}
																data-tone='inbound'
																aria-hidden
															/>
															Входящие
														</span>
														<span className={styles.rivetLegend}>
															<span
																className={styles.rivetLegendDot}
																data-tone='outbound'
																aria-hidden
															/>
															Исходящие
														</span>
													</Flex>
													<SegmentedControl
														size='sm'
														options={[
															{
																label: '24 ч',
																value: '24h'
															},
															{
																label: '7 дней',
																value: '7d'
															},
															{
																label: '30 дней',
																value: '30d'
															},
														]}
														value={chartRange}
														onChangeValue={setChartRange}
													/>
												</Flex>
											</Flex>
											<Flex
												width='auto'
												align='baseline'
												gap='sm'
											>
												<Title level={3} size='lg'>
													{rivetNumber(chart.total)}
												</Title>
												<Text size='xs' color='muted'>
													событий за период
												</Text>
											</Flex>
											<LineChart
												height={200}
												categories={chart.categories}
												datasets={[
													{
														name: 'Входящие',
														color: 'var(--altum-color-status-error)',
														data: chart.inbound,
													},
													{
														name: 'Исходящие',
														color: 'var(--altum-color-chart-4)',
														data: chart.outbound,
													},
												]}
											/>
										</Card>
										<Card className={styles.rivetHealthCard}>
											<Flex
												justify='between'
												align='start'
												gap='sm'
											>
												<Flex
													direction='column'
													gap='none'
													width='auto'
												>
													<Title level={2} size='md'>
														Здоровье вебхуков
													</Title>
													<Text size='xs' color='muted'>
														За последние 24 часа
													</Text>
												</Flex>
												<Badge
													position='standalone'
													size='sm'
													tone='warning'
													label='1 ошибка'
												/>
											</Flex>
											<div className={styles.rivetHealthBody}>
												<DonutChart
													className={styles.rivetDonut}
													size={146}
													thickness={18}
													showLegend={false}
													centerValue={rivetPercent(averageSuccess)}
													centerLabel='success'
													segments={[
														{
															label: 'Доставлено',
															value: 5497,
															color: 'var(--altum-color-chart-2)'
														},
														{
															label: 'Повтор',
															value: 62,
															color: 'var(--altum-color-status-warning)'
														},
														{
															label: 'Ошибки',
															value: 33,
															color: 'var(--altum-color-status-error)'
														},
													]}
												/>
												<div className={styles.rivetHealthLegend}>
													<div className={styles.rivetHealthRow}>
														<span
															className={styles.rivetLegendDot}
															data-tone='success'
															aria-hidden
														/>
														<Text size='xs' color='muted'>
															Доставлено
														</Text>
														<Text size='xs' weight='semibold'>
															5 497
														</Text>
													</div>
													<div className={styles.rivetHealthRow}>
														<span
															className={styles.rivetLegendDot}
															data-tone='warning'
															aria-hidden
														/>
														<Text size='xs' color='muted'>
															Повтор
														</Text>
														<Text size='xs' weight='semibold'>
															62
														</Text>
													</div>
													<div className={styles.rivetHealthRow}>
														<span
															className={styles.rivetLegendDot}
															data-tone='error'
															aria-hidden
														/>
														<Text size='xs' color='muted'>
															Ошибки
														</Text>
														<Text size='xs' weight='semibold'>
															33
														</Text>
													</div>
												</div>
											</div>
											<Flex
												justify='between'
												align='center'
												width='full'
												className={styles.rivetHealthFoot}
											>
												<Text size='xs' color='muted'>
													Среднее время ответа
												</Text>
												<Text size='xs' weight='semibold'>
													142 мс
												</Text>
											</Flex>
										</Card>
									</div>
									<div className={styles.rivetLowerGrid}>
										<Card className={styles.rivetListCard}>
											<Flex
												justify='between'
												align='start'
												gap='sm'
											>
												<Flex
													direction='column'
													gap='none'
													width='auto'
												>
													<Title level={2} size='md'>
														Последние доставки
													</Title>
													<Text size='xs' color='muted'>
														Ответы внешних сервисов
													</Text>
												</Flex>
												<Link
													as='button'
													size='sm'
													
													onClick={() => setNav('webhooks')}
												>
													Все вебхуки
												{<IconArrowRight size={13} />}
</Link>
											</Flex>
											<div className={styles.rivetDeliveryList}>
												{deliveryHooks.map((hook) => (
													<div
														key={hook.id}
														className={styles.rivetDeliveryRow}
													>
														<RivetToneIcon tone={hook.tone} size='sm'>
															<Text size='xs' weight='semibold'>
																{hook.icon}
															</Text>
														</RivetToneIcon>
														<Flex
															direction='column'
															gap='none'
															width='auto'
															className={styles.rivetDeliveryCopy}
														>
															<Text size='sm' weight='semibold'>
																{hook.name}
															</Text>
															<Text size='xs' color='muted'>
																{hook.lastRun}
																{' · '}
																{hook.direction === 'inbound' ? 'входящий' : 'исходящий'}
															</Text>
														</Flex>
														<Badge
															position='standalone'
															size='sm'
															tone={hook.status === 'error' ? 'danger' : 'success'}
															label={hook.status === 'error' ? '502' : '200'}
														/>
														<Text size='xs' color='muted'>
															{hook.lastRun}
														</Text>
													</div>
												))}
											</div>
										</Card>
										<Card className={styles.rivetListCard}>
											<Flex
												justify='between'
												align='start'
												gap='sm'
											>
												<Flex
													direction='column'
													gap='none'
													width='auto'
												>
													<Title level={2} size='md'>
														Активность
													</Title>
													<Text size='xs' color='muted'>
														Что менялось в воркспейсе
													</Text>
												</Flex>
												<Link
													as='button'
													size='sm'
													
													onClick={() => setNav('activity')}
												>
													Всё
												{<IconArrowRight size={13} />}
</Link>
											</Flex>
											<div className={styles.rivetActivityList}>
												{RIVET_ACTIVITY.slice(0, 4).map((item) => (
													<div
														key={item.id}
														className={styles.rivetActivityRow}
													>
														<RivetToneIcon tone={item.tone} size='sm'>
															{item.icon}
														</RivetToneIcon>
														<Flex
															direction='column'
															gap='none'
															width='auto'
															className={styles.rivetDeliveryCopy}
														>
															<Text size='xs'>
																{item.text}
															</Text>
															<Text size='xs' color='muted'>
																{item.meta}
															</Text>
														</Flex>
													</div>
												))}
											</div>
										</Card>
									</div>
								</>
							)}

							{nav === 'tables' && (
								<>
									<RivetPageHead
										eyebrow='Данные'
										title='Таблицы'
										subtitle='Структура данных и связи с внешними сервисами. Создавайте таблицы, меняйте схему и подключайте вебхуки.'
										actions={(
											<>
												<Button
													tone='neutral'
													appearance='outline'
													size='sm'
													prefix={<IconUpload size={15} />}
													onClick={() => push('Импорт таблицы — в прототипе Rivet', 'info')}
												>
													Импорт
												</Button>
												<Button
													
													size='sm'
													prefix={<IconPlus size={15} />}
													onClick={openNewTable}
												>
													Новая таблица
												</Button>
											</>
										)}
									/>
									<div className={styles.rivetToolbar}>
										<div className={styles.rivetSearchField}>
											<SearchField
												label='Найти таблицу'
												placeholder='Найти таблицу…'
												size='sm'
												width='full'
												value={tableQuery}
												onChange={(event) => setTableQuery(event.target.value)}
												onClear={tableQuery ? () => setTableQuery('') : undefined}
											/>
										</div>
										<SegmentedControl
											size='sm'
											options={[
												{
													label: `Все ${tables.length}`,
													value: 'all'
												},
												{
													label: `С подключениями ${connectedTables}`,
													value: 'connected'
												},
												{
													label: `Черновики ${tables.filter((table) => table.draft).length}`,
													value: 'draft'
												},
											]}
											value={tableFilter}
											onChangeValue={setTableFilter}
										/>
										<div className={styles.rivetToolbarSpacer} />
										<Button
											tone='neutral'
											appearance='outline'
											size='sm'
											prefix={<IconToggles size={14} />}
										>
											По дате изменения
										</Button>
									</div>
									<Table
										columns={tableColumns}
										data={filteredTables}
										rowKey={(row) => row.id}
										density='compact'
										empty={{
											title: 'Таблицы не найдены',
											description: 'Попробуйте изменить фильтр или поисковый запрос.',
										}}
									/>
									<Flex
										justify='between'
										align='center'
										width='full'
										className={styles.rivetTableFoot}
									>
										<Text size='xs' color='muted'>
											{filteredTables.length}
											{' '}
											таблиц ·
											{' '}
											{rivetNumber(filteredTables.reduce((sum, table) => sum + table.rows, 0))}
											{' '}
											записей
										</Text>
										<Text size='xs' color='muted'>
											PostgreSQL · eu-central-1
										</Text>
									</Flex>
								</>
							)}

							{nav === 'webhooks' && (
								<>
									<RivetPageHead
										eyebrow='Интеграции'
										title='Вебхуки'
										subtitle='Принимайте события из внешних сервисов и отправляйте записи из таблиц. Маппинг полей настраивается без кода.'
										actions={(
											<>
												<Button
													tone='neutral'
													appearance='outline'
													size='sm'
													prefix={<IconDocument size={15} />}
													onClick={() => push('Документация по вебхукам', 'info')}
												>
													Документация
												</Button>
												<Button
													
													size='sm'
													prefix={<IconPlus size={15} />}
													onClick={() => push('Новый вебхук — в прототипе Rivet', 'info')}
												>
													Новый вебхук
												</Button>
											</>
										)}
									/>
									<RivetMiniMetrics
										items={[
											{
												label: (
													<Flex
														width='auto'
														align='center'
														gap='sm'
													>
														<IconArrowDown size={13} aria-hidden />
														Входящие
													</Flex>
												),
												value: (
													<>
														{inboundHooks.length}
														<span className={styles.rivetMetricSuffix}>
															{' '}
															endpoint
														</span>
													</>
												),
											},
											{
												label: (
													<Flex
														width='auto'
														align='center'
														gap='sm'
													>
														<IconArrowUp size={13} aria-hidden />
														Исходящие
													</Flex>
												),
												value: (
													<>
														{outboundHooks.length}
														<span className={styles.rivetMetricSuffix}>
															{' '}
															endpoint
														</span>
													</>
												),
											},
											{
												label: (
													<Flex
														width='auto'
														align='center'
														gap='sm'
													>
														<IconPulse size={13} aria-hidden />
														События за 24 часа
													</Flex>
												),
												value: (
													<>
														{rivetNumber(events24h)}
														<span className={styles.rivetMetricDelta}>
															+8,1%
														</span>
													</>
												),
											},
											{
												label: (
													<Flex
														width='auto'
														align='center'
														gap='sm'
													>
														<IconCheckmark size={13} aria-hidden />
														Средний успех
													</Flex>
												),
												value: (
													<>
														{rivetPercent(averageSuccess)}
														<span className={styles.rivetMetricSuffix}>
															{' '}
															{errorHooks}
															{' '}
															с ошибкой
														</span>
													</>
												),
											},
										]}
									/>
									<div className={styles.rivetToolbar}>
										<div className={styles.rivetSearchField}>
											<SearchField
												label='Найти вебхук'
												placeholder='Найти вебхук или endpoint…'
												size='sm'
												width='full'
												value={hookQuery}
												onChange={(event) => setHookQuery(event.target.value)}
												onClear={hookQuery ? () => setHookQuery('') : undefined}
											/>
										</div>
										<SegmentedControl
											size='sm'
											options={[
												{
													label: `Все ${webhooks.length}`,
													value: 'all'
												},
												{
													label: `Входящие ${inboundHooks.length}`,
													value: 'inbound'
												},
												{
													label: `Исходящие ${outboundHooks.length}`,
													value: 'outbound'
												},
												{
													label: `С ошибками ${errorHooks}`,
													value: 'issues'
												},
											]}
											value={hookFilter}
											onChangeValue={setHookFilter}
										/>
										<div className={styles.rivetToolbarSpacer} />
										<Button
											tone='neutral'
											appearance='outline'
											size='sm'
											prefix={<IconToggles size={14} />}
											onClick={() => push('Настройки доставки', 'info')}
										>
											Настройки доставки
										</Button>
									</div>
									{filteredHooks.length === 0 ? (
										<Card className={styles.rivetFilterEmpty}>
											<EmptyState
												size='sm'
												icon={<IconSwap size={22} />}
												title='Вебхуки не найдены'
												description='Попробуйте изменить фильтр или поисковый запрос.'
											/>
										</Card>
									) : (
										<>
											{renderHookGroup(
												'Входящие',
												'принимают события и пишут в таблицы',
												'inbound',
												filteredInbound,
											)}
											{renderHookGroup(
												'Исходящие',
												'отправляют записи из таблиц во внешние сервисы',
												'outbound',
												filteredOutbound,
											)}
										</>
									)}
								</>
							)}

							{nav === 'views' && (
								<>
									<RivetPageHead
										eyebrow='Рабочие очереди'
										title='Представления'
										subtitle='Сфокусированные срезы данных с нужными полями и действиями. Настройте очередь один раз — команда работает по ней каждый день.'
										actions={(
											<Button
												
												size='sm'
												prefix={<IconPlus size={15} />}
												onClick={() => push('Новое представление — в прототипе Rivet', 'info')}
											>
												Новое представление
											</Button>
										)}
									/>
									<RivetMiniMetrics
										items={[
											{
												label: 'Всего представлений',
												value: RIVET_VIEWS.length
											},
											{
												label: 'Записей в очередях',
												value: RIVET_VIEWS.reduce((sum, view) => sum + view.count, 0)
											},
											{
												label: 'Настроенных действий',
												value: RIVET_VIEWS.reduce((sum, view) => sum + view.actions.length, 0)
											},
											{
												label: 'Таблиц охвачено',
												value: new Set(RIVET_VIEWS.map((view) => view.table)).size
											},
										]}
									/>
									<div className={styles.rivetViewsGrid}>
										{RIVET_VIEWS.map((view) => (
											<RivetViewCard
												key={view.id}
												view={view}
												onOpen={() => push(`Открыта очередь «${view.name}»`, 'info')}
											/>
										))}
									</div>
									<button
										type='button'
										className={styles.rivetAddViewWide}
										onClick={() => push('Новое представление — в прототипе Rivet', 'info')}
									>
										<span className={styles.rivetAddIcon} aria-hidden>
											<IconPlus size={16} />
										</span>
										<Flex
											direction='column'
											gap='none'
											width='auto'
										>
											<Text size='sm' weight='semibold'>
												Новое представление
											</Text>
											<Text size='xs' color='muted'>
												Фильтр, поля и действия для конкретного процесса
											</Text>
										</Flex>
									</button>
								</>
							)}

							{nav === 'activity' && (
								<>
									<RivetPageHead
										eyebrow='Воркспейс'
										title='Активность'
										subtitle='История изменений в схеме, данных и интеграциях. Только то, что важно.'
										actions={(
											<Button
												tone='neutral'
												appearance='outline'
												size='sm'
												prefix={<IconToggles size={15} />}
												onClick={() => push('Настройки уведомлений', 'info')}
											>
												Настройки уведомлений
											</Button>
										)}
									/>
									<RivetMiniMetrics
										items={[
											{
												label: 'Сегодня',
												value: (
													<>
														5
														<span className={styles.rivetMetricSuffix}>
															{' '}
															события
														</span>
													</>
												)
											},
											{
												label: 'На этой неделе',
												value: (
													<>
														8
														<span className={styles.rivetMetricSuffix}>
															{' '}
															событий
														</span>
													</>
												)
											},
											{
												label: 'Участники',
												value: (
													<>
														4
														<span className={styles.rivetMetricSuffix}>
															{' '}
															человека
														</span>
													</>
												)
											},
										]}
									/>
									<div className={styles.rivetToolbar}>
										<SegmentedControl
											size='sm'
											options={[
												{
													label: `Все ${RIVET_ACTIVITY.length}`,
													value: 'all'
												},
												{
													label: 'Схема',
													value: 'schema'
												},
												{
													label: 'Вебхуки',
													value: 'webhooks'
												},
												{
													label: 'Команда',
													value: 'team'
												},
												{
													label: 'Данные',
													value: 'data'
												},
											]}
											value={activityFilter}
											onChangeValue={setActivityFilter}
										/>
										<div className={styles.rivetToolbarSpacer} />
										<Text size='xs' color='muted'>
											Хранится 30 дней
										</Text>
									</div>
									<Card className={styles.rivetActivityCard}>
										{filteredActivity.length === 0 ? (
											<EmptyState
												size='sm'
												icon={<IconPulse size={22} />}
												title='Событий не найдено'
												description='Попробуйте выбрать другой фильтр.'
											/>
										) : (
											['Сегодня', 'Вчера'].map((group) => {
												const items = filteredActivity.filter((item) => item.group === group);
												if (!items.length) return null;
												return (
													<div
														key={group}
														className={styles.rivetActivityGroup}
													>
														<Text
															size='xs'
															weight='medium'
															color='muted'
															className={styles.rivetActivityGroupLabel}
														>
															{group}
														</Text>
														{items.map((item) => (
															<div
																key={item.id}
																className={styles.rivetActivityFeedRow}
															>
																<RivetToneIcon tone={item.tone} size='sm'>
																	{item.icon}
																</RivetToneIcon>
																<Flex
																	direction='column'
																	gap='none'
																	width='auto'
																	className={styles.rivetDeliveryCopy}
																>
																	<Text size='sm'>
																		{item.text}
																	</Text>
																	<Text size='xs' color='muted'>
																		{item.meta}
																	</Text>
																</Flex>
																<Badge
																	position='standalone'
																	size='sm'
																	tone='neutral'
																	label={item.badge}
																/>
																<Avatar name={item.person} size={24} />
															</div>
														))}
													</div>
												);
											})
										)}
									</Card>
								</>
							)}

							{nav !== 'overview'
								&& nav !== 'tables'
								&& nav !== 'webhooks'
								&& nav !== 'views'
								&& nav !== 'activity' && (
									<>
										<RivetPageHead
											eyebrow={RIVET_SECTION_COPY[nav]?.eyebrow ?? 'Воркспейс'}
											title={pageTitle}
											subtitle={RIVET_SECTION_COPY[nav]?.description}
										/>
										<Card>
											<EmptyState
												icon={<IconBox size={26} />}
												title='Раздел в примере свёрнут'
												description='В этом примере подробно собраны обзор, таблицы, вебхуки, представления и активность.'
												action={(
													<Button
														tone='neutral'
														appearance='outline'
														size='sm'
														onClick={() => setNav('overview')}
													>
														Вернуться к обзору
													</Button>
												)}
											/>
										</Card>
									</>
								)}
						</main>
					</div>
				</div>

				<Modal
					open={newTableOpen}
					onOpenChange={setNewTableOpen}
				>
					<Modal.Header>
						<Modal.Header.Title level={3}>
							Новая таблица
						</Modal.Header.Title>
					</Modal.Header>
					<Modal.Body>
						<Flex direction='column' gap='md'>
							<TextField
								label='Название'
								value={newTableName}
								onChange={(event) => setNewTableName(event.target.value)}
								width='full'
							/>
							<TextareaField
								label='Описание'
								value={newTableDescription}
								onChange={(event) => setNewTableDescription(event.target.value)}
								rows={2}
								width='full'
							/>
						</Flex>
					</Modal.Body>
					<Modal.Footer>
						<Button
							tone='neutral'
							appearance='outline'
							onClick={() => setNewTableOpen(false)}
						>
							Отмена
						</Button>
						<Button
							
							onClick={submitNewTable}
						>
							Создать таблицу
						</Button>
					</Modal.Footer>
				</Modal>

				<CommandPalette
					open={paletteOpen}
					onOpenChange={setPaletteOpen}
					placeholder='Перейти или создать…'
					items={commandItems}
					groups={commandGroups}
				/>

				<NotificationContainer notifications={toasts} onClose={dismiss} />
			</Sidebar.Provider>
		);
	},
};
