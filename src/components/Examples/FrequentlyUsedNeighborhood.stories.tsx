import type {Meta} from '@storybook/react';
import {
	useCallback,
	useEffect,
	useRef,
	useState,
	type FormEvent,
} from 'react';
import {Accordion} from '../Accordion/Accordion';
import {Alert} from '../Alert/Alert';
import {Avatar} from '../Avatar/Avatar';
import {Badge} from '../Badge/Badge';
import {Button} from '../Button/Button';
import {ButtonGroup} from '../ButtonGroup/ButtonGroup';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Card} from '../Card/Card';
import {Checkbox} from '../Checkbox/Checkbox';
import {Chip, ChipGroup} from '../Chip/Chip';
import {ConfirmDialog} from '../ConfirmDialog/ConfirmDialog';
import {DescriptionList} from '../DescriptionList/DescriptionList';
import {EmptyState} from '../EmptyState/EmptyState';
import {FieldGroup} from '../FieldGroup/FieldGroup';
import {Header} from '../Header/Header';
import {Item} from '../Item/Item';
import {Kbd} from '../Kbd/Kbd';
import {Listbox} from '../Listbox/Listbox';
import {LiveRegion} from '../LiveRegion/LiveRegion';
import {Menu} from '../Menu/Menu';
import {Modal} from '../Modal/Modal';
import {MultiSelect} from '../MultiSelect/MultiSelect';
import {NotificationProvider, useNotify} from '../Notification/toast';
import {NumberField} from '../NumberField/NumberField';
import {PasswordField} from '../PasswordField/PasswordField';
import {Popover} from '../Popover/Popover';
import {PopupSwitch} from '../PopupSwitch/PopupSwitch';
import {SearchField} from '../SearchField/SearchField';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {Select} from '../Select/Select';
import {Separator} from '../Separator/Separator';
import {Sheet} from '../Sheet/Sheet';
import {Sidebar} from '../Sidebar/Sidebar';
import {Skeleton} from '../Skeleton/Skeleton';
import {SkipLink} from '../SkipLink/SkipLink';
import {Spinner} from '../Spinner/Spinner';
import {StatBadge} from '../StatBadge/StatBadge';
import {AutocompleteField} from '../AutocompleteField/AutocompleteField';
import {Switch} from '../Switch/Switch';
import {Table, type Column} from '../Table/Table';
import {Tabs} from '../Tabs/Tabs';
import {Text} from '../Text/Text';
import {TextField} from '../TextField/TextField';
import {TextareaField} from '../TextareaField/TextareaField';
import {TimeField} from '../TimeField/TimeField';
import {Title} from '../Title/Title';
import {Tooltip} from '../Tooltip/Tooltip';
import {TYPE} from '../Type/Type';
import {usePrefersReducedMotion} from '../../hooks/usePrefersReducedMotion';
import {
	formatAriaKeyShortcuts,
	formatKeyboardShortcut,
	matchesKeyboardShortcut,
} from '../../core/utils/keyboardShortcut';
import type {Density} from '../../types';
import type {Story} from '../../storybook/meta';
import {IconBell} from '../../icons/icons/IconBell';
import {IconGear} from '../../icons/icons/IconGear';
import {IconHome} from '../../icons/icons/IconHome';
import {IconList} from '../../icons/icons/IconList';
import {IconLock} from '../../icons/icons/IconLock';
import {IconPlus} from '../../icons/icons/IconPlus';
import {IconTrash} from '../../icons/icons/IconTrash';
import styles from './FrequentlyUsedNeighborhood.stories.module.css';
import {Flex} from '../Flex';

const SAVE_SHORTCUT = 'mod+s';

const TYPE_OPTIONS = [
	{
		value: 'http',
		label: 'HTTP / HTTPS',
	},
	{
		value: 'tcp',
		label: 'TCP-порт',
	},
	{
		value: 'icmp',
		label: 'ICMP ping',
	},
	{
		value: 'ssh',
		label: 'SSH-команда',
	},
];

const REGION_OPTIONS = [
	{
		value: 'eu',
		label: 'Европа',
	},
	{
		value: 'us',
		label: 'США',
	},
	{
		value: 'apac',
		label: 'Азия',
	},
];

const CHANNEL_OPTIONS = [
	{
		value: 'email',
		label: 'Почта',
	},
	{
		value: 'slack',
		label: 'Slack',
	},
	{
		value: 'telegram',
		label: 'Telegram',
	},
	{
		value: 'webhook',
		label: 'Webhook',
	},
];

const TEMPLATE_VARIABLES = [
	'{{name}}',
	'{{status}}',
	'{{url}}',
	'{{latency}}',
];

const PERIOD_OPTIONS = [
	{
		value: 'day',
		label: '24ч',
	},
	{
		value: 'week',
		label: '7д',
	},
	{
		value: 'month',
		label: '30д',
	},
] as const;

const DENSITY_OPTIONS = [
	{
		value: 'compact',
		label: 'Плотно',
	},
	{
		value: 'default',
		label: 'Обычно',
	},
] as const;

const PERIOD_CAPTION = {
	day: 'За 24 часа',
	week: 'За 7 дней',
	month: 'За 30 дней',
} as const;

type Period = (typeof PERIOD_OPTIONS)[number]['value'];
type StatusFilter = 'all' | 'up' | 'down' | 'paused';
type MonitorStatus = 'up' | 'down' | 'paused' | 'checking';

interface Monitor {
	id: string;
	name: string;
	url: string;
	type: string;
	interval: number | undefined;
	token: string;
	quietFrom: string;
	region: string;
	channels: string[];
	template: string;
	enabled: boolean;
	followRedirects: boolean;
	notify: boolean;
	latency: number | null;
	status: MonitorStatus;
}

interface MonitorEvent {
	id: string;
	monitorId: string;
	window: Period;
	title: string;
	when: string;
	who: string;
	tone: 'success' | 'danger' | 'neutral';
	label: string;
}

const EVENTS: MonitorEvent[] = [
	{
		id: 'e1',
		monitorId: 'api',
		window: 'day',
		title: 'Ответ 200',
		when: 'сегодня, 09:12',
		who: 'Ирина Соколова',
		tone: 'success',
		label: 'UP',
	},
	{
		id: 'e2',
		monitorId: 'api',
		window: 'week',
		title: 'Отклик вырос до 180 мс',
		when: 'вчера, 18:40',
		who: 'Павел Орлов',
		tone: 'neutral',
		label: 'ЛАГ',
	},
	{
		id: 'e3',
		monitorId: 'checkout',
		window: 'day',
		title: 'Таймаут шлюза',
		when: 'сегодня, 08:02',
		who: 'Сервис',
		tone: 'danger',
		label: 'DOWN',
	},
	{
		id: 'e4',
		monitorId: 'auth',
		window: 'week',
		title: 'Проверка снова отвечает',
		when: 'пн, 11:15',
		who: 'Ирина Соколова',
		tone: 'success',
		label: 'UP',
	},
];

function optionLabel(options: Array<{
	value: string;
	label: string;
}>, value: string) {
	return options.find((item) => item.value === value)?.label ?? value;
}

function statusAfterToggle(status: MonitorStatus, enabled: boolean): MonitorStatus {
	if (!enabled) return 'paused';
	if (status === 'paused' || status === 'checking') return 'up';
	return status;
}

function eventInPeriod(window: Period, period: Period) {
	if (period === 'month') return true;
	if (period === 'week') return window !== 'month';
	return window === 'day';
}

function median(values: number[]) {
	if (values.length === 0) return null;
	const sorted = [...values].sort((left, right) => left - right);
	const middle = Math.floor(sorted.length / 2);
	if (sorted.length % 2 === 1) return sorted[middle] ?? null;
	const left = sorted[middle - 1];
	const right = sorted[middle];
	if (left == null || right == null) return null;
	return Math.round((left + right) / 2);
}

function sameMonitor(left: Monitor, right: Monitor) {
	const keys = Object.keys(left) as Array<keyof Monitor>;
	return keys.every((key) => {
		const current = left[key];
		const saved = right[key];
		if (Array.isArray(current) || Array.isArray(saved)) {
			if (!Array.isArray(current) || !Array.isArray(saved)) return false;
			return current.length === saved.length && current.every((item, index) => item === saved[index]);
		}
		return current === saved;
	});
}

function seedMonitors(): Monitor[] {
	return [
		{
			id: 'api',
			name: 'Production API',
			url: 'https://api.example.com/health',
			type: 'http',
			interval: 60,
			token: 'uptik_demo_token',
			quietFrom: '22:00',
			region: 'eu',
			channels: ['email', 'slack'],
			template: 'Монитор {{name}} — {{status}}',
			enabled: true,
			followRedirects: true,
			notify: true,
			latency: 142,
			status: 'up',
		},
		{
			id: 'checkout',
			name: 'Checkout',
			url: 'https://pay.example.com/ping',
			type: 'http',
			interval: 30,
			token: '',
			quietFrom: '23:00',
			region: 'us',
			channels: ['slack', 'telegram'],
			template: '{{name}} не отвечает: {{url}}',
			enabled: true,
			followRedirects: false,
			notify: true,
			latency: 840,
			status: 'down',
		},
		{
			id: 'auth',
			name: 'Auth',
			url: 'https://auth.example.com/ready',
			type: 'tcp',
			interval: 15,
			token: '',
			quietFrom: '21:30',
			region: 'eu',
			channels: ['email'],
			template: '{{name}} {{status}}',
			enabled: true,
			followRedirects: true,
			notify: false,
			latency: null,
			status: 'checking',
		},
		{
			id: 'billing',
			name: 'Billing webhook',
			url: 'https://billing.example.com/hook',
			type: 'ssh',
			interval: 120,
			token: '',
			quietFrom: '20:00',
			region: 'apac',
			channels: ['webhook'],
			template: '{{name}} за {{latency}} мс',
			enabled: false,
			followRedirects: true,
			notify: false,
			latency: null,
			status: 'paused',
		},
	];
}

function StatusMark({monitor, threshold}: {
	monitor: Monitor;
	threshold: number;
}) {
	if (monitor.status === 'checking') {
		return (
			<Flex
				align='center'
				width='auto'
				gap='xs'
			>
				<Spinner
					size='sm'
					aria-label='Идёт проверка'
				/>
				<Text size='xs' color='muted'>
					идёт
				</Text>
			</Flex>
		);
	}
	if (monitor.status === 'down') {
		return (
			<Badge
				tone='danger'
				label='DOWN'
				position='standalone'
				size='sm'
			/>
		);
	}
	if (monitor.status === 'paused') {
		return (
			<Badge
				tone='neutral'
				label='ПАУЗА'
				position='standalone'
				size='sm'
			/>
		);
	}
	const slow = monitor.latency != null && monitor.latency > threshold;
	return (
		<Badge
			tone={slow ? 'warning' : 'success'}
			label={slow ? 'ПОРОГ' : 'UP'}
			position='standalone'
			size='sm'
		/>
	);
}

interface MonitorTableProps {
	rows: Monitor[];
	density: Density;
	loading: boolean;
	threshold: number;
	selectedId: string;
	onSelect: (id: string) => void;
	onToggle: (id: string, enabled: boolean) => void;
	onDelete: (id: string) => void;
	onResetFilters: () => void;
}

function MonitorTable({
	rows,
	density,
	loading,
	threshold,
	selectedId,
	onSelect,
	onToggle,
	onDelete,
	onResetFilters,
}: MonitorTableProps) {
	const columns: Array<Column<Monitor>> = [
		{
			key: 'name',
			header: 'Проверка',
			minWidth: 220,
			render: (row) => (
				<Flex direction='column' gap='xs'>
					<Flex
						align='center'
						width='auto'
						gap='xs'
					>
						<Text size='sm' weight='medium'>
							{row.name}
						</Text>
						<Badge
							position='standalone'
							size='sm'
							tone='neutral'
							label={optionLabel(REGION_OPTIONS, row.region)}
						/>
						{row.latency != null && row.latency > threshold ? (
							<Badge
								position='standalone'
								size='sm'
								tone='warning'
								label='порог'
							/>
						) : null}
					</Flex>
					<Text size='xs' color='muted'>
						{row.url}
					</Text>
				</Flex>
			),
		},
		{
			key: 'status',
			header: 'Статус',
			width: 110,
			render: (row) => (
				<StatusMark
					monitor={row}
					threshold={threshold}
				/>
			),
		},
		{
			key: 'latency',
			header: 'Отклик',
			width: 88,
			render: (row) => (
				<Text size='sm'>
					{row.latency == null ? '—' : `${row.latency} мс`}
				</Text>
			),
		},
		{
			key: 'enabled',
			header: 'Вкл',
			width: 72,
			render: (row) => (
				<Switch
					size='sm'
					checked={row.enabled}
					aria-label={`${row.name}: включить`}
					onChangeValue={(checked) => onToggle(row.id, checked)}
				/>
			),
		},
	];

	return (
		<Table
			columns={columns}
			data={rows}
			density={density}
			loading={loading}
			loadingRows={4}
			rowKey={(row) => row.id}
			selectedKeys={new Set([selectedId])}
			onSelectionChange={(keys) => {
				const next = [...keys].find((key) => String(key) !== selectedId);
				if (next == null) return;
				onSelect(String(next));
			}}
			rowActions={(row) => [
				{
					id: 'open',
					label: 'Открыть в форме',
					onSelect: () => onSelect(row.id),
				},
				{
					id: 'delete',
					label: 'Удалить',
					tone: 'danger',
					icon: <IconTrash />,
					onSelect: () => onDelete(row.id),
				},
			]}
			empty={{
				title: 'Проверки не найдены',
				description: 'Смените вкладку или сбросьте поиск.',
				action: (
					<Button
						type='button'
						size='sm'
						onClick={onResetFilters}
					>
						Сбросить
					</Button>
				),
			}}
		/>
	);
}

function NeighborhoodScreen() {
	const {notify: toast} = useNotify();
	const reduceMotion = usePrefersReducedMotion();
	const templateRef = useRef<HTMLTextAreaElement>(null);
	const tokenRef = useRef<HTMLInputElement>(null);
	const checkToken = useRef(0);
	const checkTimer = useRef<number | null>(null);
	const [pendingCheckId, setPendingCheckId] = useState<string | null>(null);
	const [monitors, setMonitors] = useState(seedMonitors);
	const [draft, setDraft] = useState<Monitor>(seedMonitors()[0]!);
	const [section, setSection] = useState('monitors');
	const [query, setQuery] = useState('');
	const [appliedQuery, setAppliedQuery] = useState('');
	const [status, setStatus] = useState<StatusFilter>('all');
	const [period, setPeriod] = useState<Period>('day');
	const [density, setDensity] = useState<Density>('compact');
	const [loading, setLoading] = useState(false);
	const [threshold, setThreshold] = useState(300);
	const [nameError, setNameError] = useState<string | undefined>();
	const [notice, setNotice] = useState('');
	const [createOpen, setCreateOpen] = useState(false);
	const [createName, setCreateName] = useState('');
	const [createUrl, setCreateUrl] = useState('https://');
	const [createType, setCreateType] = useState('http');
	const [createEvery, setCreateEvery] = useState<number | undefined>(60);
	const [createError, setCreateError] = useState<string | undefined>();
	const [sheetOpen, setSheetOpen] = useState(false);
	const [logQuery, setLogQuery] = useState('');
	const [deleteId, setDeleteId] = useState<string | null>(null);

	const saved = monitors.find((item) => item.id === draft.id);
	const dirty = saved ? !sameMonitor(saved, draft) : false;
	const shortcutLabel = formatKeyboardShortcut(SAVE_SHORTCUT);
	const shortcutAria = formatAriaKeyShortcuts(SAVE_SHORTCUT);

	const rows = monitors.map((item) => (item.id === draft.id ? draft : item));
	const filtered = rows.filter((item) => {
		const byStatus = status === 'all' || item.status === status;
		const haystack = `${item.name} ${item.url}`.toLowerCase();
		const byQuery = appliedQuery.length === 0 || haystack.includes(appliedQuery.toLowerCase());
		return byStatus && byQuery;
	});
	const upCount = rows.filter((item) => item.status === 'up').length;
	const downCount = rows.filter((item) => item.status === 'down').length;
	const pausedCount = rows.filter((item) => item.status === 'paused').length;
	const latencyValues = rows.flatMap((item) => (item.latency == null ? [] : [item.latency]));
	const latencyMedian = median(latencyValues);
	const slowCount = latencyValues.filter((value) => value > threshold).length;
	const periodEvents = EVENTS.filter((event) => eventInPeriod(event.window, period));
	const inspectorEvents = periodEvents.filter((event) => event.monitorId === draft.id);
	const sheetEvents = periodEvents.filter((event) => {
		const needle = logQuery.trim().toLowerCase();
		if (!needle) return true;
		return `${event.title} ${event.who}`.toLowerCase().includes(needle);
	});
	const deleteTarget = monitors.find((item) => item.id === deleteId);

	const persist = useCallback((id: string, patch: Partial<Monitor>) => {
		setMonitors((list) => list.map((item) => (item.id === id ? {
			...item,
			...patch,
		} : item)));
		setDraft((current) => (current.id === id ? {
			...current,
			...patch,
		} : current));
	}, []);

	const selectMonitor = useCallback((id: string) => {
		if (id === draft.id) return true;
		if (dirty) {
			toast.warning('Есть несохранённые изменения', 'Сохраните или сбросьте форму');
			return false;
		}
		const next = monitors.find((item) => item.id === id);
		if (!next) return false;
		setDraft(next);
		setNameError(undefined);
		return true;
	}, [
		dirty,
		draft.id,
		monitors,
		toast,
	]);

	const toggleEnabled = useCallback((id: string, enabled: boolean) => {
		const source = id === draft.id ? draft : monitors.find((item) => item.id === id);
		if (!source) return;
		persist(id, {
			enabled,
			status: statusAfterToggle(source.status, enabled),
		});
	}, [draft, monitors, persist,]);

	const save = useCallback(() => {
		const name = draft.name.trim();
		if (!name) {
			setNameError('Введите название');
			return;
		}
		if (draft.interval == null) {
			toast.error('Укажите интервал');
			return;
		}
		const next = {
			...draft,
			name,
		};
		setMonitors((list) => list.map((item) => (item.id === next.id ? next : item)));
		setDraft(next);
		setNameError(undefined);
		setNotice(`Сохранено: ${next.name}`);
		toast.success('Проверка сохранена', next.name);
	}, [draft, toast]);

	const resetDraft = () => {
		if (!saved) return;
		setDraft(saved);
		setNameError(undefined);
	};

	const insertVariable = (variable: string) => {
		const input = templateRef.current;
		const start = input?.selectionStart ?? draft.template.length;
		const end = input?.selectionEnd ?? start;
		const template = `${draft.template.slice(0, start)}${variable}${draft.template.slice(end)}`;
		setDraft((current) => ({
			...current,
			template,
		}));
		requestAnimationFrame(() => {
			input?.focus();
			input?.setSelectionRange(start + variable.length, start + variable.length);
		});
	};

	const runCheck = () => {
		const id = draft.id;
		const token = checkToken.current + 1;
		checkToken.current = token;
		setPendingCheckId(id);
		persist(id, {
			status: 'checking',
			enabled: true,
			latency: null,
		});
		if (checkTimer.current != null) window.clearTimeout(checkTimer.current);
		checkTimer.current = window.setTimeout(() => {
			if (checkToken.current !== token) return;
			const latency = 80 + Math.round(Math.random() * 70);
			persist(id, {
				status: 'up',
				enabled: true,
				latency,
			});
			setPendingCheckId((current) => (current === id ? null : current));
			toast.success('Проверка ответила', `${latency} мс`);
		}, 900);
	};

	const openCreate = () => {
		setCreateName('');
		setCreateUrl('https://');
		setCreateType('http');
		setCreateEvery(60);
		setCreateError(undefined);
		setCreateOpen(true);
	};

	const createMonitor = () => {
		const name = createName.trim();
		if (!name) {
			setCreateError('Введите название');
			return;
		}
		if (dirty) {
			toast.warning('Есть несохранённые изменения', 'Сохраните текущую проверку');
			return;
		}
		const created: Monitor = {
			id: `mon-${Date.now()}`,
			name,
			url: createUrl.trim() || 'https://',
			type: createType,
			interval: createEvery ?? 60,
			token: '',
			quietFrom: '22:00',
			region: 'eu',
			channels: ['email'],
			template: 'Монитор {{name}} — {{status}}',
			enabled: true,
			followRedirects: true,
			notify: true,
			latency: null,
			status: 'up',
		};
		setMonitors((list) => [created, ...list]);
		setDraft(created);
		setStatus('all');
		setCreateOpen(false);
		setNameError(undefined);
		toast.success('Проверка добавлена', created.name);
	};

	const removeMonitor = () => {
		if (!deleteId) return;
		const next = monitors.filter((item) => item.id !== deleteId);
		if (next.length === 0 || !next[0]) {
			toast.warning('Нужна хотя бы одна проверка');
			setDeleteId(null);
			return;
		}
		setMonitors(next);
		if (draft.id === deleteId) {
			setDraft(next[0]);
			setNameError(undefined);
		}
		setDeleteId(null);
		toast.info('Проверка удалена');
	};

	const scrollTo = (id: string) => {
		document.getElementById(id)?.scrollIntoView({
			behavior: reduceMotion ? 'auto' : 'smooth',
			block: 'start',
		});
	};

	const onSection = (id: string) => {
		setSection(id);
		if (id === 'journal') setSheetOpen(true);
		if (id === 'monitors') scrollTo('monitor-list');
		if (id === 'settings') scrollTo('monitor-form');
		if (id === 'secrets') {
			scrollTo('monitor-form');
			tokenRef.current?.focus();
		}
	};

	useEffect(() => () => {
		if (checkTimer.current != null) window.clearTimeout(checkTimer.current);
	}, []);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (!matchesKeyboardShortcut(event, SAVE_SHORTCUT)) return;
			if (createOpen || deleteId) return;
			event.preventDefault();
			save();
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [createOpen, deleteId, save,]);

	const tabItems = [
		{
			value: 'all',
			label: 'Все',
			badge: rows.length,
		},
		{
			value: 'up',
			label: 'UP',
			badge: upCount || undefined,
		},
		{
			value: 'down',
			label: 'DOWN',
			badge: downCount || undefined,
		},
		{
			value: 'paused',
			label: 'Пауза',
			badge: pausedCount || undefined,
		},
	];

	return (
		<Sidebar.Provider
			value={section}
			onChangeValue={onSection}
			mobileBreakpoint={1024}
			aria-label='Разделы'
		>
			<SkipLink href='#neighborhood-main'>
				К проверкам
			</SkipLink>
			<div className={styles.shell}>
				<Sidebar className={styles.sidebar}>
					<Sidebar.Header>
						<Sidebar.Title>
							Uptik
						</Sidebar.Title>
					</Sidebar.Header>
					<Sidebar.Content>
						<Sidebar.Group>
							<Sidebar.GroupLabel>
								Наблюдение
							</Sidebar.GroupLabel>
							<Sidebar.Item
								value='monitors'
								icon={<IconHome />}
								badge={downCount || undefined}
							>
								Мониторы
							</Sidebar.Item>
							<Sidebar.Item
								value='journal'
								icon={<IconList />}
								badge={periodEvents.length || undefined}
							>
								Журнал
							</Sidebar.Item>
							<Sidebar.Item
								value='settings'
								icon={<IconGear />}
							>
								Параметры
							</Sidebar.Item>
						</Sidebar.Group>
						<Sidebar.Group>
							<Sidebar.GroupLabel>
								Доступ
							</Sidebar.GroupLabel>
							<Sidebar.Item
								value='secrets'
								icon={<IconLock />}
							>
								Токен
							</Sidebar.Item>
						</Sidebar.Group>
					</Sidebar.Content>
					<Sidebar.Footer>
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							<Avatar
								name='Алексей Иванов'
								size='sm'
								status='online'
							/>
							<Flex direction='column' gap='none'>
								<Text size='sm' weight='medium'>
									Алексей Иванов
								</Text>
								<Text size='xs' color='muted'>
									Дежурный
								</Text>
							</Flex>
						</Flex>
					</Sidebar.Footer>
				</Sidebar>
				<div className={styles.main}>
					<header className={styles.top}>
						<div className={styles.titleRow}>
							<Sidebar.MobileTrigger />
							<div className={styles.titleBlock}>
								<Header className={styles.heading}>
									<Header.Title level={1} size='md'>
										Мониторы
									</Header.Title>
									<Header.Subtitle>
										Проверки, порог латентности и параметры рядом
									</Header.Subtitle>
								</Header>
								<Badge
									tone={downCount > 0 ? 'danger' : 'success'}
									label={downCount > 0 ? `${downCount} DOWN` : 'OK'}
									position='standalone'
								/>
							</div>
						</div>
						<div className={styles.toolbar}>
							<form
								onSubmit={(event) => {
									event.preventDefault();
									setAppliedQuery(query.trim());
								}}
							>
								<FieldGroup
									className={styles.search}
									aria-label='Поиск проверок'
								>
									<SearchField
										aria-label='Поиск проверок'
										placeholder='Название или URL'
										value={query}
										width='full'
										onChange={(event) => setQuery(event.target.value)}
										onClear={() => {
											setQuery('');
											setAppliedQuery('');
										}}
									/>
									<Button
										type='submit'
										tone='neutral'
										appearance='outline'
									>
										Найти
									</Button>
								</FieldGroup>
							</form>
							<SegmentedControl
								aria-label='Окно журнала'
								size='sm'
								width='auto'
								value={period}
								options={[...PERIOD_OPTIONS]}
								onChangeValue={setPeriod}
							/>
							<PopupSwitch
								aria-label='Плотность таблицы'
								size='sm'
								value={density}
								options={[...DENSITY_OPTIONS]}
								onChangeValue={setDensity}
							/>
							<Switch
								size='sm'
								label='Загрузка'
								checked={loading}
								onChangeValue={setLoading}
							/>
							<Tooltip content='Журнал событий'>
								{(props, ref) => (
									<Badge
										{...props}
										rootRef={ref}
										label={periodEvents.length}
										tone='danger'
									>
										<ButtonIcon
											tone='neutral'
											appearance='outline'
											icon={<IconBell />}
											aria-label='Журнал событий'
											onClick={() => setSheetOpen(true)}
										/>
									</Badge>
								)}
							</Tooltip>
							<Menu
								trigger={(props, ref) => (
									<Button
										{...props}
										rootRef={ref}
										type='button'
										tone='neutral'
										appearance='outline'
									>
										Ещё
									</Button>
								)}
								items={[
									{
										id: 'journal',
										label: 'Открыть журнал',
										icon: <IconList />,
										onSelect: () => setSheetOpen(true),
									},
									{
										id: 'separator',
										type: 'separator',
									},
									{
										id: 'delete',
										label: 'Удалить выбранную',
										tone: 'danger',
										icon: <IconTrash />,
										onSelect: () => setDeleteId(draft.id),
									},
								]}
							/>
							<Button
								type='button'
								prefix={<IconPlus />}
								onClick={openCreate}
							>
								Проверка
							</Button>
						</div>
					</header>
					<main id='neighborhood-main' className={styles.body}>
						{downCount > 0 ? (
							<Alert
								tone='warning'
								title={`${downCount} не отвечают`}
								actions={(
									<Button
										type='button'
										size='sm'
										tone='neutral'
										appearance='outline'
										onClick={() => setStatus('down')}
									>
										Показать
									</Button>
								)}
							>
								Недоступные проверки собраны на вкладке DOWN.
							</Alert>
						) : (
							<Alert
								tone='success'
								size='sm'
								title='Все проверки отвечают'
							>
								{`Порог латентности ${threshold} мс.`}
							</Alert>
						)}
						<div className={styles.metrics}>
							<Card>
								<Card.Body>
									<Flex direction='column' gap='xs'>
										{loading ? <Skeleton variant='text' lines={2} /> : (
											<StatBadge
												label='Доступны'
												value={upCount}
												variant='success'
											/>
										)}
										<Text {...TYPE.caption}>
											Сейчас
										</Text>
									</Flex>
								</Card.Body>
							</Card>
							<Card>
								<Card.Body>
									<Flex direction='column' gap='xs'>
										{loading ? <Skeleton variant='text' lines={2} /> : (
											<StatBadge
												label='Не отвечают'
												value={downCount}
												variant='error'
											/>
										)}
										<Text {...TYPE.caption}>
											Сейчас
										</Text>
									</Flex>
								</Card.Body>
							</Card>
							<Card>
								<Card.Body>
									<Flex direction='column' gap='xs'>
										{loading ? <Skeleton variant='text' lines={2} /> : (
											<StatBadge
												label='Отклик'
												value={latencyMedian == null ? '—' : `${latencyMedian} мс`}
											/>
										)}
										<Text {...TYPE.caption}>
											Медиана ответивших
										</Text>
									</Flex>
								</Card.Body>
							</Card>
							<Card>
								<Card.Body>
									<Flex direction='column' gap='xs'>
										{loading ? <Skeleton variant='text' lines={2} /> : (
											<StatBadge
												label='События'
												value={periodEvents.length}
												variant={slowCount > 0 ? 'warning' : 'default'}
											/>
										)}
										<Flex
											align='center'
											width='auto'
											gap='xs'
										>
											<Text {...TYPE.caption}>
												{PERIOD_CAPTION[period]}
											</Text>
											<Badge
												position='standalone'
												size='sm'
												tone={slowCount > 0 ? 'warning' : 'neutral'}
												label={slowCount > 0 ? `${slowCount} выше порога` : 'порог спокоен'}
											/>
										</Flex>
									</Flex>
								</Card.Body>
							</Card>
						</div>
						<div className={styles.workspace}>
							<Flex
								direction='column'
								gap='sm'
								className={styles.column}
							>
								<div id='monitor-list' className={styles.list}>
									<Flex direction='column' gap='sm'>
										<Flex
											gap='sm'
											width='full'
											justify='between'
											align='center'
										>
											<Title {...TYPE.card}>
												Проверки
											</Title>
											<Flex
												align='center'
												width='auto'
												gap='sm'
											>
												<Popover
													align='end'
													side='bottom'
													className={styles.threshold}
													trigger={(props, ref) => (
														<Button
															{...props}
															rootRef={ref}
															type='button'
															tone='neutral'
															appearance='outline'
															size='sm'
														>
															Порог
														</Button>
													)}
												>
													<Flex direction='column' gap='sm'>
														<NumberField
															label='Латентность, мс'
															value={threshold}
															min={0}
															max={5000}
															step={10}
															width='full'
															onChangeValue={(value) => setThreshold(value ?? 0)}
														/>
														<Listbox
															aria-label='Готовые пороги'
															showCheck
															value={[String(threshold)]}
															onSelect={(value) => setThreshold(Number(value))}
															options={[
																{
																	value: '100',
																	label: '100 мс',
																},
																{
																	value: '300',
																	label: '300 мс',
																},
																{
																	value: '1000',
																	label: '1 с',
																},
															]}
														/>
													</Flex>
												</Popover>
												<Badge
													position='standalone'
													size='sm'
													tone={slowCount > 0 ? 'warning' : 'neutral'}
													label={`${threshold} мс`}
												/>
											</Flex>
										</Flex>
										<Tabs
											variant='line'
											value={status}
											onChangeValue={(id) => setStatus(id as StatusFilter)}
											items={tabItems}
										>
											{tabItems.map((item) => (
												<Tabs.Panel key={item.value} value={item.value}>
													{status === item.value ? (
														<MonitorTable
															rows={filtered}
															density={density}
															loading={loading}
															threshold={threshold}
															selectedId={draft.id}
															onSelect={selectMonitor}
															onToggle={toggleEnabled}
															onDelete={setDeleteId}
															onResetFilters={() => {
																setQuery('');
																setAppliedQuery('');
																setStatus('all');
															}}
														/>
													) : null}
												</Tabs.Panel>
											))}
										</Tabs>
									</Flex>
								</div>
								<Card>
									<form
										id='monitor-form'
										className={styles.form}
										autoComplete='off'
										onSubmit={(event: FormEvent) => {
											event.preventDefault();
											save();
										}}
									>
										<Card.Header>
											<Flex
												gap='sm'
												width='full'
												justify='between'
												align='center'
											>
												<Title {...TYPE.card}>
													{draft.name || 'Параметры'}
												</Title>
												<Flex
													align='center'
													width='auto'
													gap='xs'
												>
													<StatusMark
														monitor={draft}
														threshold={threshold}
													/>
													{dirty ? (
														<Badge
															position='standalone'
															size='sm'
															tone='warning'
															label='не сохранено'
														/>
													) : null}
												</Flex>
											</Flex>
										</Card.Header>
										<Card.Body>
											<div className={styles.formGrid}>
												<TextField
													label='Название'
													value={draft.name}
													width='full'
													error={nameError}
													onChange={(event) => {
														const name = event.target.value;
														setDraft((current) => ({
															...current,
															name,
														}));
														if (name.trim()) setNameError(undefined);
													}}
												/>
												<TextField
													label='URL'
													type='url'
													value={draft.url}
													width='full'
													onChange={(event) => {
														const url = event.target.value;
														setDraft((current) => ({
															...current,
															url,
														}));
													}}
													onClear={() => setDraft((current) => ({
														...current,
														url: '',
													}))}
												/>
												<Select
													label='Тип проверки'
													options={TYPE_OPTIONS}
													value={draft.type}
													width='full'
													onChangeValue={(value) => {
														if (Array.isArray(value)) return;
														setDraft((current) => ({
															...current,
															type: value,
														}));
													}}
												/>
												<NumberField
													label='Интервал, сек'
													value={draft.interval}
													min={10}
													max={3600}
													step={5}
													width='full'
													onChangeValue={(interval) => setDraft((current) => ({
														...current,
														interval,
													}))}
												/>
												<AutocompleteField
													allowCustom={false}
													label='Регион'
													options={REGION_OPTIONS}
													value={draft.region}
													width='full'
													onChangeValue={(region) => setDraft((current) => ({
														...current,
														region,
													}))}
												/>
												<MultiSelect
													label='Каналы'
													options={CHANNEL_OPTIONS}
													value={draft.channels}
													width='full'
													onChangeValue={(channels) => setDraft((current) => ({
														...current,
														channels,
													}))}
													onClear={() => setDraft((current) => ({
														...current,
														channels: [],
													}))}
												/>
												<PasswordField
													label='Токен'
													value={draft.token}
													width='full'
													inputRef={tokenRef}
													autoComplete='off'
													onChange={(event) => {
														const token = event.target.value;
														setDraft((current) => ({
															...current,
															token,
														}));
													}}
												/>
												<TimeField
													label='Тихий час'
													value={draft.quietFrom}
													width='full'
													compact
													loop
													onChangeValue={(quietFrom) => setDraft((current) => ({
														...current,
														quietFrom,
													}))}
												/>
												<div className={styles.span2}>
													<div className={styles.templateRow}>
														<TextareaField
															label='Шаблон уведомления'
															value={draft.template}
															width='full'
															minRows={3}
															inputRef={templateRef}
															onChange={(event) => {
																const template = event.target.value;
																setDraft((current) => ({
																	...current,
																	template,
																}));
															}}
														/>
														<Flex direction='column' gap='sm'>
															<Text {...TYPE.label}>
																Переменные
															</Text>
															<ChipGroup
																aria-label='Переменные шаблона'
																gap='sm'
																onSelect={insertVariable}
															>
																{TEMPLATE_VARIABLES.map((variable) => (
																	<Chip
																		key={variable}
																		value={variable}
																		size='sm'
																		tone='brand'
																		preventBlur
																	>
																		{variable}
																	</Chip>
																))}
															</ChipGroup>
															<Text {...TYPE.caption}>
																Клик не забирает выделение в шаблоне.
															</Text>
														</Flex>
													</div>
												</div>
												<div className={styles.span2}>
													<Flex
														align='center'
														width='auto'
														gap='md'
													>
														<Switch
															label='Включена'
															checked={draft.enabled}
															onChangeValue={(checked) => {
																toggleEnabled(draft.id, checked);
															}}
														/>
														<Switch
															label='Уведомлять'
															checked={draft.notify}
															onChangeValue={(notify) => {
																setDraft((current) => ({
																	...current,
																	notify,
																}));
															}}
														/>
														<Checkbox
															label='Следовать редиректам'
															checked={draft.followRedirects}
															onChangeValue={(followRedirects) => {
																setDraft((current) => ({
																	...current,
																	followRedirects,
																}));
															}}
														/>
													</Flex>
												</div>
												{notice && !dirty ? (
													<div className={styles.span2}>
														<Alert tone='success' size='sm'>
															{notice}
														</Alert>
													</div>
												) : null}
											</div>
										</Card.Body>
										<Card.Footer>
											<Flex
												gap='sm'
												width='full'
												justify='between'
												align='center'
											>
												<Flex
													align='center'
													width='auto'
													gap='sm'
												>
													<Text {...TYPE.caption}>
														Сохранить
													</Text>
													<Kbd>
														{shortcutLabel}
													</Kbd>
												</Flex>
												<Flex
													align='center'
													width='auto'
													gap='sm'
												>
													<Button
														type='button'
														tone='neutral'
														appearance='ghost'
														disabled={!dirty}
														onClick={resetDraft}
													>
														Сбросить
													</Button>
													<Button
														type='submit'
														aria-keyshortcuts={shortcutAria}
													>
														Сохранить
													</Button>
												</Flex>
											</Flex>
										</Card.Footer>
									</form>
								</Card>
							</Flex>
							<Card className={styles.inspector}>
								<Card.Header>
									<Flex direction='column' gap='xs'>
										<Flex
											gap='sm'
											width='full'
											justify='between'
											align='center'
										>
											<Title {...TYPE.card}>
												{draft.name || 'Карточка'}
											</Title>
											<Badge
												tone={draft.notify ? 'info' : 'neutral'}
												label={draft.notify ? 'уведомления' : 'тихо'}
												position='standalone'
												size='sm'
											/>
										</Flex>
										<Text {...TYPE.caption}>
											{draft.url}
										</Text>
									</Flex>
								</Card.Header>
								<Card.Body>
									<Flex direction='column' gap='sm'>
										<DescriptionList
											layout='inline'
											items={[
												{
													label: 'Тип',
													value: optionLabel(TYPE_OPTIONS, draft.type),
												},
												{
													label: 'Интервал',
													value: draft.interval == null ? '—' : `${draft.interval} с`,
												},
												{
													label: 'Регион',
													value: optionLabel(REGION_OPTIONS, draft.region),
												},
												{
													label: 'Каналы',
													value: draft.channels.length
														? draft.channels.map((channel) => optionLabel(CHANNEL_OPTIONS, channel)).join(', ')
														: 'нет',
												},
												{
													label: 'Тихий час',
													value: draft.quietFrom || '—',
												},
												{
													label: 'Отклик',
													value: draft.latency == null ? '—' : `${draft.latency} мс`,
												},
											]}
										/>
										{draft.status === 'down' ? (
											<Alert
												tone='danger'
												size='sm'
												title='Нет ответа'
											>
												{`Порог ${threshold} мс, последний отклик ${draft.latency ?? '—'} мс.`}
											</Alert>
										) : draft.latency != null && draft.latency > threshold ? (
											<Alert
												tone='warning'
												size='sm'
												title='Выше порога'
											>
												{`${draft.latency} мс при пороге ${threshold} мс.`}
											</Alert>
										) : (
											<Alert
												
												size='sm'
												title='В пределах порога'
											>
												{`Порог ${threshold} мс · ${PERIOD_CAPTION[period].toLowerCase()}.`}
											</Alert>
										)}
										<ButtonGroup
											size='sm'
											
											aria-label='Действия проверки'
										>
											<Button
												type='button'
												loading={pendingCheckId === draft.id}
												onClick={runCheck}
											>
												Проверить
											</Button>
											<Button
												type='button'
												onClick={() => toggleEnabled(draft.id, !draft.enabled)}
											>
												{draft.enabled ? 'Пауза' : 'Включить'}
											</Button>
										</ButtonGroup>
										<Separator>
											События
										</Separator>
										{inspectorEvents.length === 0 ? (
											<EmptyState
												size='sm'
												icon={<IconList />}
												title='В этом окне пусто'
												description='Смените 24ч / 7д / 30д или откройте общий журнал.'
												action={(
													<Button
														type='button'
														size='sm'
														tone='neutral'
														appearance='outline'
														onClick={() => setSheetOpen(true)}
													>
														Журнал
													</Button>
												)}
											/>
										) : (
											<Flex direction='column' gap='xs'>
												{inspectorEvents.map((event) => (
													<Item
														key={event.id}
														size='sm'
														media={(
															<Avatar
																name={event.who}
																size='sm'
															/>
														)}
														title={event.title}
														description={`${event.when} · ${event.who}`}
														actions={(
															<Badge
																tone={event.tone}
																label={event.label}
																position='standalone'
																size='sm'
															/>
														)}
													/>
												))}
											</Flex>
										)}
										<Accordion
											variant='flush'
											defaultOpenIds={['hint']}
										>
											<Accordion.Item
												value='hint'
												title='Как сохранить'
											>
												<Flex
													align='center'
													width='auto'
													gap='sm'
												>
													<Text size='sm'>
														Форма сохраняется кнопкой и с клавиатуры
													</Text>
													<Kbd>
														{shortcutLabel}
													</Kbd>
												</Flex>
											</Accordion.Item>
										</Accordion>
									</Flex>
								</Card.Body>
							</Card>
						</div>
						<LiveRegion message={notice} />
					</main>
				</div>
			</div>
			<Modal
				open={createOpen}
				size='sm'
				aria-label='Новая проверка'
				onOpenChange={setCreateOpen}
			>
				<Modal.Header>
					<Modal.Header.Title>
						Новая проверка
					</Modal.Header.Title>
					<Modal.Header.Subtitle>
						Строка появится в таблице и откроется в форме
					</Modal.Header.Subtitle>
				</Modal.Header>
				<Modal.Body>
					<Flex direction='column' gap='sm'>
						<TextField
							label='Название'
							value={createName}
							width='full'
							error={createError}
							onChange={(event) => {
								setCreateName(event.target.value);
								if (event.target.value.trim()) setCreateError(undefined);
							}}
						/>
						<TextField
							label='URL'
							type='url'
							value={createUrl}
							width='full'
							onChange={(event) => setCreateUrl(event.target.value)}
						/>
						<Select
							label='Тип'
							options={TYPE_OPTIONS}
							value={createType}
							width='full'
							onChangeValue={(value) => {
								if (!Array.isArray(value)) setCreateType(value);
							}}
						/>
						<NumberField
							label='Интервал, сек'
							value={createEvery}
							min={10}
							max={3600}
							step={10}
							width='full'
							onChangeValue={setCreateEvery}
						/>
					</Flex>
				</Modal.Body>
				<Modal.Footer>
					<Flex
						align='center'
						gap='sm'
						justify='end'
						width='full'
					>
						<Button
							type='button'
							tone='neutral'
							appearance='outline'
							onClick={() => setCreateOpen(false)}
						>
							Отмена
						</Button>
						<Button type='button' onClick={createMonitor}>
							Создать
						</Button>
					</Flex>
				</Modal.Footer>
			</Modal>
			<Sheet
				open={sheetOpen}
				mode='auto'
				width={380}
				aria-label='Журнал событий'
				onOpenChange={setSheetOpen}
			>
				<Sheet.Header showClose>
					<Sheet.Header.Title>
						Журнал
					</Sheet.Header.Title>
					<Sheet.Header.Subtitle>
						{PERIOD_CAPTION[period]}
					</Sheet.Header.Subtitle>
				</Sheet.Header>
				<Sheet.Body>
					<Flex direction='column' gap='sm'>
						<SearchField
							aria-label='Поиск по журналу'
							placeholder='Событие или имя'
							value={logQuery}
							width='full'
							onChange={(event) => setLogQuery(event.target.value)}
							onClear={() => setLogQuery('')}
						/>
						{sheetEvents.length === 0 ? (
							<EmptyState
								size='sm'
								icon={<IconList />}
								title='Событий нет'
								description='Смените окно в шапке или очистите поиск.'
							/>
						) : sheetEvents.map((event) => {
							const host = monitors.find((item) => item.id === event.monitorId);
							return (
								<Item
									key={event.id}
									size='sm'
									interactive
									media={(
										<Avatar
											name={event.who}
											size='sm'
										/>
									)}
									title={event.title}
									description={`${event.when} · ${host?.name ?? event.monitorId}`}
									actions={(
										<Badge
											tone={event.tone}
											label={event.label}
											position='standalone'
											size='sm'
										/>
									)}
									onClick={() => {
										if (!selectMonitor(event.monitorId)) return;
										setSheetOpen(false);
									}}
								/>
							);
						})}
					</Flex>
				</Sheet.Body>
			</Sheet>
			<ConfirmDialog
				open={deleteId != null}
				status='danger'
				title='Удалить проверку?'
				message={deleteTarget ? `«${deleteTarget.name}» пропадёт из списка.` : 'Проверка пропадёт из списка.'}
				confirmLabel='Удалить'
				cancelLabel='Оставить'
				onConfirm={removeMonitor}
				onOpenChange={(open) => {
					if (!open) setDeleteId(null);
				}}
			/>
		</Sidebar.Provider>
	);
}

function NeighborhoodDemo() {
	return (
		<NotificationProvider position='bottom-right' maxVisible={3}>
			<NeighborhoodScreen />
		</NotificationProvider>
	);
}

export default {
	title: 'altum/Examples/Frequently Used/Соседство',
	parameters: {
		layout: 'fullscreen',
		controls: {disable: true},
		actions: {disable: true},
		docs: {
			disable: true,
			description: {
				component: 'Частые компоненты на одном экране: список, форма, карточка и оверлеи рядом, без матрицы вариантов.',
			},
		},
	},
} satisfies Meta;

export const Screen: Story<Record<string, never>> = {
	name: 'Один экран',
	render: () => <NeighborhoodDemo />,
};
