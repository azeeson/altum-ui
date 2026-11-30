import type {Meta} from '@storybook/react';
import React, {useCallback, useMemo, useRef, useState} from 'react';
import {VirtualList} from '../VirtualList/VirtualList';
import {SwipeToAction} from '../SwipeToAction/SwipeToAction';
import type {SwipeAction} from '../SwipeToAction/SwipeToAction.types';
import {ControlRow, Inline, Split, Stack} from '../Layout';
import {SearchField} from '../SearchField/SearchField';
import {Chip} from '../Chip/Chip';
import {Checkbox} from '../Checkbox/Checkbox';
import {Button} from '../Button/Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Text} from '../Text/Text';
import {Title} from '../Title/Title';
import {EmptyState} from '../EmptyState/EmptyState';
import {NotificationContainer} from '../Notification/Notification';
import type {NotificationItem} from '../Notification/Notification';
import {CalendarBoard} from '../CalendarBoard/CalendarBoard';
import type {CalendarBoardTask} from '../CalendarBoard/CalendarBoard.types';
import {Fieldset} from '../Fieldset/Fieldset';
import {FieldLabel} from '../FieldLabel/FieldLabel';
import {Switch} from '../Switch/Switch';
import {Select} from '../Select/Select';
import {MultiSelect} from '../MultiSelect/MultiSelect';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {TextField} from '../TextField/TextField';
import {SuggestField} from '../SuggestField/SuggestField';
import {Modal} from '../Modal/Modal';
import {Sheet} from '../Sheet/Sheet';
import {CommandPalette} from '../CommandPalette/CommandPalette';
import type {ActionListGroup, ActionListItem} from '../ActionList/ActionList.types';
import {Tabs} from '../Tabs/Tabs';
import {Avatar} from '../Avatar/Avatar';
import {Badge} from '../Badge/Badge';
import {addDays, getWeekStart, startOfDay} from '../Calendar/Calendar.utils';
import {IconTrash} from '../../icons/icons/IconTrash';
import {IconCheckmark} from '../../icons/icons/IconCheckmark';
import {IconToDo} from '../../icons/icons/IconToDo';
import {IconClipboard} from '../../icons/icons/IconClipboard';
import {IconPlus} from '../../icons/icons/IconPlus';
import {IconBell} from '../../icons/icons/IconBell';
import {Story} from '../../storybook/meta';
import styles from './Compositions.stories.module.css';

const storyNote = (description: string) => ({
	docs: {
		description: {story: description},
		source: {type: 'code' as const},
	},
});

/**
 * Без autodocs / dynamic source: Storybook иначе сериализует JSX+closures
 * (Tabs items, CommandPalette groups) через formatComplexDataStructure и зависает.
 */
export default {
	title: 'altum/Examples/Compositions',
	parameters: {
		layout: 'padded',
		controls: {disable: true},
		actions: {disable: true},
		docs: {
			disable: true,
			description: {
				component:
					'Сценарии взаимодействия нескольких компонентов: VirtualList + SwipeToAction, CalendarBoard, layout, forms, overlays.',
			},
		},
	},
} satisfies Meta;

/* ---------- общие хелперы ---------- */

type FilterId = 'all' | 'unread' | 'starred';

interface MailItem {
	id: string;
	from: string;
	subject: string;
	preview: string;
	when: string;
	unread: boolean;
	starred: boolean;
}

function buildMail(count: number): MailItem[] {
	const names = [
		'Анна',
		'Игорь',
		'Мария',
		'Олег',
		'Поддержка',
		'Финансы',
		'Дизайн'
	];
	const subjects = [
		'Квартальный отчёт',
		'Ревью макетов',
		'Инвойс #4821',
		'Стендап заметки',
		'Доступ к staging',
		'Отпуск: согласование',
	];
	return Array.from({length: count}, (_, index) => ({
		id: `mail-${index}`,
		from: names[index % names.length]!,
		subject: `${subjects[index % subjects.length]} · ${index + 1}`,
		preview: 'Краткое превью письма — VirtualList рендерит только видимые строки, swipe открывает действия.',
		when: `${(index % 12) + 8}:${String((index * 7) % 60).padStart(2, '0')}`,
		unread: index % 3 !== 0,
		starred: index % 5 === 0,
	}));
}

function demoCalendarTasks(anchor = new Date()): CalendarBoardTask[] {
	const weekStart = getWeekStart(anchor, 1);
	return [
		{
			id: 'vacation',
			title: 'Отпуск',
			start: startOfDay(addDays(weekStart, 2)),
			end: startOfDay(addDays(weekStart, 9)),
			allDay: true,
			color: 'var(--altum-color-status-info)',
		},
		{
			id: 'standup',
			title: 'Стендап',
			start: new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 1, 9, 0),
			end: new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 1, 9, 30),
			color: 'var(--altum-color-status-success)',
		},
		{
			id: 'design',
			title: 'Дизайн-ревью',
			start: new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 3, 14, 0),
			end: new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 3, 16, 0),
			color: 'var(--altum-color-status-warning)',
		},
	];
}

/* ---------- 1. VirtualList + SwipeToAction ---------- */

export const InboxVirtualSwipe: Story<Record<string, never>> = {
	name: 'Входящие: VirtualList + свайп',
	render: function InboxVirtualSwipeRender() {
		const [items, setItems] = useState(() => buildMail(240));
		const [query, setQuery] = useState('');
		const [filter, setFilter] = useState<FilterId>('all');
		const [toasts, setToasts] = useState<NotificationItem[]>([]);
		const [rangeLabel, setRangeLabel] = useState('—');

		const pushToast = useCallback((title: string, variant: NotificationItem['variant'] = 'info') => {
			const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
			setToasts((prev) => [
				...prev,
				{
					id,
					title,
					variant,
					duration: 2800,
				}
			]);
		}, []);

		const filtered = useMemo(() => {
			const q = query.trim().toLowerCase();
			return items.filter((item) => {
				if (filter === 'unread' && !item.unread) return false;
				if (filter === 'starred' && !item.starred) return false;
				if (!q) return true;
				return (
					item.from.toLowerCase().includes(q)
					|| item.subject.toLowerCase().includes(q)
					|| item.preview.toLowerCase().includes(q)
				);
			});
		}, [filter, items, query]);

		const patch = useCallback((id: string, next: Partial<MailItem>) => {
			setItems((prev) => prev.map((item) => (item.id === id ? {
				...item,
				...next
			} : item)));
		}, []);

		const remove = useCallback((id: string) => {
			setItems((prev) => prev.filter((item) => item.id !== id));
			pushToast('Письмо удалено', 'success');
		}, [pushToast]);

		const handleRangeChange = useCallback((range: {
			start: number;
			end: number;
			count: number
		}) => {
			setRangeLabel(`${range.start + 1}–${range.end + 1} из ${range.count}`);
		}, []);

		return (
			<div className={styles.shell}>
				<header className={styles.header}>
					<Split>
						<div>
							<Title level={3}>
								Входящие
							</Title>
							<p className={styles.subtitle}>
								VirtualList (240 писем) + SwipeToAction на каждой строке. Фильтры — Chip,
								поиск — SearchField, обратная связь — Notification.
							</p>
						</div>
						<Chip
							mode='tag'
							variant='tinted'
							size='sm'
						>
							{filtered.length}
							{' '}
							шт.
						</Chip>
					</Split>

					<ControlRow gap='sm'>
						<Chip
							variant={filter === 'all' ? 'tinted' : 'secondary'}
							mode={filter === 'all' ? 'toggle' : 'chip'}
							onClick={() => setFilter('all')}
						>
							Все
						</Chip>
						<Chip
							variant={filter === 'unread' ? 'tinted' : 'secondary'}
							mode={filter === 'unread' ? 'toggle' : 'chip'}
							onClick={() => setFilter('unread')}
						>
							Непрочитанные
						</Chip>
						<Chip
							variant={filter === 'starred' ? 'tinted' : 'secondary'}
							mode={filter === 'starred' ? 'toggle' : 'chip'}
							onClick={() => setFilter('starred')}
						>
							Избранные
						</Chip>
						<ControlRow.Item grow>
							<SearchField
								label='Поиск писем'
								value={query}
								onChange={(event) => setQuery(event.target.value)}
								width='full'
							/>
						</ControlRow.Item>
					</ControlRow>
				</header>

				{filtered.length === 0 ? (
					<EmptyState
						title='Ничего не найдено'
						description='Смените фильтр или очистите поиск — список виртуализирован, но пустое состояние то же.'
						action={(
							<Button
								variant='tinted'
								onClick={() => {
									setQuery('');
									setFilter('all');
								}}
							>
								Сбросить
							</Button>
						)}
					/>
				) : (
					<>
						<p className={styles.rangeHint}>
							Видимый диапазон:
							{' '}
							{rangeLabel}
						</p>
						<div className={styles.listViewport}>
							<VirtualList
								items={filtered}
								height='100%'
								estimateSize={88}
								gap={8}
								aria-label='Список писем'
								getItemKey={(item) => item.id}
								onRangeChange={handleRangeChange}
								renderItem={({item}) => {
									const leftActions: SwipeAction[] = [
										{
											id: 'read',
											label: item.unread ? 'Прочитано' : 'Непрочит.',
											icon: <IconToDo size={18} />,
											bg: 'var(--altum-color-status-success)',
											onClick: () => {
												patch(item.id, {unread: !item.unread});
												pushToast(item.unread ? 'Отмечено прочитанным' : 'Снова непрочитанное');
											},
										},
										{
											id: 'star',
											label: 'Избр.',
											icon: <IconCheckmark size={18} />,
											bg: 'var(--altum-color-status-warning)',
											onClick: () => {
												patch(item.id, {starred: !item.starred});
												pushToast(item.starred ? 'Убрано из избранного' : 'В избранном');
											},
										},
									];
									const rightActions: SwipeAction[] = [
										{
											id: 'archive',
											label: 'Архив',
											icon: <IconClipboard size={18} />,
											bg: 'var(--altum-color-status-info)',
											onClick: () => {
												remove(item.id);
												pushToast('В архиве', 'info');
											},
										},
										{
											id: 'delete',
											label: 'Удалить',
											icon: <IconTrash size={18} />,
											bg: 'var(--altum-color-status-error)',
											onClick: () => remove(item.id),
										},
									];

									return (
										<SwipeToAction
											leftActions={leftActions}
											rightActions={rightActions.map((action) => (
												action.id === 'delete'
													? {
														...action,
														swipeToTrigger: true
													}
													: action
											))}
										>
											<div className={`${styles.mailRow} ${item.unread ? styles.mailUnread : styles.mailRead}`}>
												<div className={styles.mailTop}>
													<span className={styles.mailFrom}>
														{item.starred ? '★ ' : ''}
														{item.from}
													</span>
													<span className={styles.mailMeta}>
														{item.when}
													</span>
												</div>
												<span className={styles.mailSubject}>
													{item.subject}
												</span>
												<p className={styles.mailPreview}>
													{item.preview}
												</p>
											</div>
										</SwipeToAction>
									);
								}}
							/>
						</div>
					</>
				)}

				<NotificationContainer
					notifications={toasts}
					onClose={(id: string) => setToasts((prev) => prev.filter((item) => item.id !== id))}
				/>
			</div>
		);
	},
	parameters: storyNote(
		'Главный пример: VirtualList + SwipeToAction + ControlRow/Chip/SearchField + EmptyState + Notification.',
	),
};

/* ---------- 2. CalendarBoard + Sheet + раскладка ---------- */

export const CalendarPlanning: Story<Record<string, never>> = {
	name: 'Планирование в CalendarBoard',
	render: function CalendarPlanningRender() {
		const [viewDate, setViewDate] = useState(() => startOfDay(new Date()));
		const [tasks] = useState(() => demoCalendarTasks());
		const [selectedId, setSelectedId] = useState<string | null>(null);
		const [drawerOpen, setDrawerOpen] = useState(false);

		const selected = tasks.find((task) => task.id === selectedId) ?? null;

		return (
			<div className={styles.shell}>
				<header className={styles.header}>
					<Title level={3}>
						Планирование
					</Title>
					<p className={styles.subtitle}>
						CalendarBoard + ControlRow фильтры + Sheet с деталями задачи. Клик по событию открывает панель.
					</p>
					<ControlRow gap='sm'>
						<Chip variant='tinted' mode='toggle'>
							Моя команда
						</Chip>
						<Chip variant='secondary'>
							Отсутствия
						</Chip>
						<Button
							variant='tinted'
							size='sm'
							prefix={<IconPlus size={16} />}
						>
							Событие
						</Button>
					</ControlRow>
				</header>

				<div className={styles.splitScreen}>
					<CalendarBoard.Provider
						tasks={tasks}
						viewDate={viewDate}
						onViewDateChange={setViewDate}
						defaultView='week'
						onTaskClick={(task) => {
							setSelectedId(task.id);
							setDrawerOpen(true);
						}}
					>
						<CalendarBoard.Root>
							<CalendarBoard.Header>
								<CalendarBoard.Nav />
								<CalendarBoard.Title />
								<CalendarBoard.ViewSwitch />
							</CalendarBoard.Header>
							<CalendarBoard.Body />
						</CalendarBoard.Root>
					</CalendarBoard.Provider>

					<aside className={styles.panel}>
						<Text size='sm'>
							Ближайшие
						</Text>
						<Stack gap='sm'>
							{tasks.map((task) => (
								<Button
									key={task.id}
									variant={selectedId === task.id ? 'tinted' : 'secondary'}
									fullWidth
									onClick={() => {
										setSelectedId(task.id);
										setDrawerOpen(true);
									}}
								>
									{task.title}
								</Button>
							))}
						</Stack>
					</aside>
				</div>

				<Sheet
					open={drawerOpen}
					onOpenChange={setDrawerOpen}
					mode='sidebar'
					direction='end'
				>
					<Sheet.Header showClose>
						<Title level={3}>
							{selected?.title ?? 'Задача'}
						</Title>
					</Sheet.Header>
					<Sheet.Body>
						{selected ? (
							<Stack gap='md'>
								<Chip mode='tag' variant='tinted'>
									{selected.allDay ? 'Весь день' : 'По времени'}
								</Chip>
								<Text size='sm'>
									id:
									{' '}
									{selected.id}
								</Text>
							</Stack>
						) : (
							<EmptyState title='Нет выбора' description='Кликните событие на доске.' />
						)}
					</Sheet.Body>
					{selected ? (
						<Sheet.Footer>
							<Button variant='primary' onClick={() => setDrawerOpen(false)}>
								Закрыть
							</Button>
						</Sheet.Footer>
					) : null}
				</Sheet>
			</div>
		);
	},
	parameters: storyNote('CalendarBoard + Sheet + ControlRow/Chip + боковая панель Stack.'),
};

/* ---------- 3. Настройки + формы раскладки ---------- */

export const SettingsStudio: Story<Record<string, never>> = {
	name: 'Студия настроек',
	render: function SettingsStudioRender() {
		const [density, setDensity] = useState<'default' | 'compact'>('default');
		const [theme, setTheme] = useState('system');
		const [digest, setDigest] = useState(true);
		const [preview, setPreview] = useState(true);
		const [accent, setAccent] = useState('slate');

		return (
			<div className={styles.shell}>
				<header className={styles.header}>
					<Split>
						<div>
							<Title level={3}>
								Студия настроек
							</Title>
							<p className={styles.subtitle}>
								Fieldset + FieldLabel + SegmentedControl tinted + Switch + Select + ControlRow.
							</p>
						</div>
						<SegmentedControl
							aria-label='Плотность'
							size='sm'
							variant='tinted'
							value={density}
							onChange={setDensity}
							options={[
								{
									label: 'Обычная',
									value: 'default'
								},
								{
									label: 'Компактная',
									value: 'compact'
								},
							]}
						/>
					</Split>
				</header>

				<Stack gap='lg'>
					<Fieldset
						variant='card'
						legend='Внешний вид'
						description='Тема и акцент интерфейса'
						hint='Токены ThemeProvider подхватят tinted-кнопки автоматически'
						gap={density === 'compact' ? 'var(--altum-g-space-3)' : 'var(--altum-g-space-4)'}
					>
						<FieldLabel
							label='Тема'
							layout='horizontal'
							justify='between'
							align='center'
						>
							<Select
								options={[
									{
										label: 'Системная',
										value: 'system'
									},
									{
										label: 'Светлая',
										value: 'light'
									},
									{
										label: 'Тёмная',
										value: 'dark'
									},
								]}
								value={theme}
								onChange={(value) => { if (!Array.isArray(value)) setTheme(value); }}
								label='Тема'
							/>
						</FieldLabel>
						<FieldLabel
							label='Акцент'
							layout='horizontal'
							justify='between'
						>
							<SegmentedControl
								aria-label='Акцент'
								size='sm'
								variant='secondary'
								value={accent}
								onChange={setAccent}
								options={[
									{
										label: 'Сланец',
										value: 'slate'
									},
									{
										label: 'Синий',
										value: 'blue'
									},
									{
										label: 'Зелёный',
										value: 'green'
									},
								]}
							/>
						</FieldLabel>
						<FieldLabel
							label='Превью анимаций'
							layout='horizontal'
							justify='between'
							align='center'
						>
							<Switch checked={preview} onCheckedChange={setPreview} />
						</FieldLabel>
					</Fieldset>

					<Fieldset
						variant='card'
						legend='Уведомления'
						description='Дайджест и каналы'
						gap={density === 'compact' ? 'var(--altum-g-space-3)' : 'var(--altum-g-space-4)'}
						footer={(
							<ControlRow justify='end'>
								<Button variant='secondary'>
									Отмена
								</Button>
								<Button variant='tinted'>
									Сохранить
								</Button>
							</ControlRow>
						)}
					>
						<FieldLabel
							label='Еженедельный дайджест'
							layout='horizontal'
							justify='between'
							align='center'
						>
							<Switch checked={digest} onCheckedChange={setDigest} />
						</FieldLabel>
						<Inline gap='sm'>
							<Chip variant='info' size='sm'>
								Эл. почта
							</Chip>
							<Chip variant='success' size='sm'>
								Пуш
							</Chip>
							<Chip
								mode='tag'
								variant='secondary'
								size='sm'
							>
								Slack позже
							</Chip>
						</Inline>
					</Fieldset>
				</Stack>
			</div>
		);
	},
	parameters: storyNote('Fieldset + FieldLabel + Switch/Select/SegmentedControl + подвал ControlRow.'),
};

/* ---------- 4. Форма в Modal + поля выбора ---------- */

export const FormComposerModal: Story<Record<string, never>> = {
	name: 'Форма в модалке',
	render: function FormComposerRender() {
		const [open, setOpen] = useState(false);
		const [title, setTitle] = useState('');
		const [city, setCity] = useState('');
		const [labels, setLabels] = useState<string[]>(['design']);
		const [assignee, setAssignee] = useState('');

		return (
			<div className={styles.shell}>
				<p className={styles.subtitle}>
					Канон: actions в Modal.Footer снаружи Body (sticky, не скроллятся с контентом).
					Stack/ControlRow + TextField + SuggestField + Select.
				</p>
				<Button variant='primary' onClick={() => setOpen(true)}>
					Открыть форму
				</Button>

				<Modal open={open} onOpenChange={setOpen}>
					<Modal.Header>
						<Title level={3}>
							Новая задача
						</Title>
					</Modal.Header>
					<Modal.Body>
						<Stack gap='md'>
							<TextField
								label='Название'
								value={title}
								onChange={(event) => setTitle(event.target.value)}
								width='full'
							/>
							<ControlRow gap='sm' align='end'>
								<ControlRow.Item grow>
									<SuggestField
										label='Исполнитель'
										options={[
											{
												label: 'Анна К.',
												value: 'anna'
											},
											{
												label: 'Игорь П.',
												value: 'igor'
											},
											{
												label: 'Мария С.',
												value: 'maria'
											},
										]}
										value={assignee}
										onChange={setAssignee}
										width='full'
									/>
								</ControlRow.Item>
								<Badge label={assignee ? 1 : undefined}>
									<Avatar name={assignee || '?'} size='md' />
								</Badge>
							</ControlRow>
							<Select
								options={[
									{
										label: 'Москва',
										value: 'msk'
									},
									{
										label: 'Казань',
										value: 'kzn'
									},
									{
										label: 'СПб',
										value: 'spb'
									},
								]}
								value={city}
								onChange={(value) => { if (!Array.isArray(value)) setCity(value); }}
								label='Город офиса'
								width='full'
								filterable
							/>
							<MultiSelect
								options={[
									{
										label: 'Дизайн',
										value: 'design'
									},
									{
										label: 'Бэкенд',
										value: 'backend'
									},
									{
										label: 'Мобайл',
										value: 'mobile'
									},
									{
										label: 'QA',
										value: 'qa'
									},
								]}
								value={labels}
								onChange={setLabels}
								label='Метки'
								width='full'
							/>
						</Stack>
					</Modal.Body>
					<Modal.Footer>
						<ControlRow justify={title ? 'end' : 'between'}>
							{title ? null : (
								<Text
									size='sm'
									color='muted'
									role='status'
								>
									Заполните название
								</Text>
							)}
							<ControlRow>
								<Button
									type='button'
									variant='secondary'
									size='sm'
									onClick={() => setOpen(false)}
								>
									Отмена
								</Button>
								<Button
									type='button'
									variant='primary'
									size='sm'
									onClick={() => setOpen(false)}
								>
									Создать
								</Button>
							</ControlRow>
						</ControlRow>
					</Modal.Footer>
				</Modal>
			</div>
		);
	},
	parameters: storyNote('Составная форма в Modal: SuggestField, Select, Avatar/Badge.'),
};

/* ---------- 5. Палитра команд + рабочее пространство вкладок ---------- */

export const CommandWorkspace: Story<Record<string, never>> = {
	name: 'Рабочее пространство с палитрой команд',
	render: function CommandWorkspaceRender() {
		const [paletteOpen, setPaletteOpen] = useState(false);
		const [tab, setTab] = useState('inbox');
		const tabsRef = useRef<HTMLDivElement>(null);
		const [todos, setTodos] = useState([
			{
				id: '1',
				title: 'Проверить InboxVirtualSwipe',
				done: false
			},
			{
				id: '2',
				title: 'Свести CalendarBoard с Sheet',
				done: true
			},
			{
				id: '3',
				title: 'Документировать композиции',
				done: false
			},
		]);
		const [lastCommand, setLastCommand] = useState('—');

		const groups: ActionListGroup[] = useMemo(() => [
			{
				id: 'nav',
				label: 'Навигация'
			},
			{
				id: 'actions',
				label: 'Действия'
			},
		], []);
		const items: ActionListItem[] = useMemo(() => [
			{
				id: 'go-inbox',
				groupId: 'nav',
				label: 'Перейти во Входящие',
				shortcut: 'G I',
				onSelect: () => {
					setTab('inbox');
					setLastCommand('inbox');
				},
			},
			{
				id: 'go-tasks',
				groupId: 'nav',
				label: 'Перейти к задачам',
				shortcut: 'G T',
				onSelect: () => {
					setTab('tasks');
					setLastCommand('tasks');
				},
			},
			{
				id: 'add',
				groupId: 'actions',
				label: 'Добавить задачу',
				onSelect: () => {
					setTodos((prev) => [
						...prev,
						{
							id: String(Date.now()),
							title: 'Новая из CommandPalette',
							done: false,
						},
					]);
					setTab('tasks');
					setLastCommand('add-task');
				},
			},
		], []);

		return (
			<div className={styles.shell}>
				<header className={styles.header}>
					<Split>
						<div>
							<Title level={3}>
								Рабочее пространство команд
							</Title>
							<p className={styles.subtitle}>
								Tabs + CommandPalette + Checkbox. Откройте палитру кнопкой или представьте ⌘K.
							</p>
						</div>
						<Inline gap='sm'>
							<Badge label={2}>
								<ButtonIcon
									aria-label='Уведомления'
									icon={<IconBell size={18} />}
								/>
							</Badge>
							<Button variant='tinted' onClick={() => setPaletteOpen(true)}>
								Палитра команд
							</Button>
						</Inline>
					</Split>
					<Chip
						mode='tag'
						variant='secondary'
						size='sm'
					>
						Последняя команда:
						{' '}
						{lastCommand}
					</Chip>
				</header>

				<Tabs
					rootRef={tabsRef}
					variant='pill'
					value={tab}
					onChange={setTab}
					items={[
						{
							value: 'inbox',
							label: 'Обзор',
						},
						{
							value: 'tasks',
							label: `Задачи (${todos.filter((item) => !item.done).length})`,
						},
					]}
				/>
				<Tabs.Panel tabsRef={tabsRef} value='inbox'>
					<div className={styles.panel}>
						<Text size='sm'>
							Здесь мог бы быть InboxVirtualSwipe. Палитра переключает табы
							и добавляет задачи.
						</Text>
						<Button variant='secondary' onClick={() => setPaletteOpen(true)}>
							Открыть ⌘K
						</Button>
					</div>
				</Tabs.Panel>
				<Tabs.Panel tabsRef={tabsRef} value='tasks'>
					<Stack gap='sm'>
						{todos.map((todo) => (
							<div key={todo.id} className={`${styles.panel} ${styles.taskItem}`}>
								<Checkbox
									mode='task'
									checked={todo.done}
									onChange={(event) => {
										const done = event.target.checked;
										setTodos((prev) => prev.map((item) => (
											item.id === todo.id ? {
												...item,
												done
											} : item
										)));
									}}
									aria-label={todo.title}
								/>
								<span className={styles.taskTitle}>
									{todo.title}
								</span>
								{todo.done && (
									<Chip
										mode='tag'
										variant='success'
										size='sm'
									>
										done
									</Chip>
								)}
							</div>
						))}
					</Stack>
				</Tabs.Panel>

				<CommandPalette
					open={paletteOpen}
					onOpenChange={setPaletteOpen}
					placeholder='Команда или переход…'
					items={items}
					groups={groups}
				/>
			</div>
		);
	},
	parameters: storyNote('Tabs (pill) + CommandPalette/ActionList + Checkbox + Badge/ButtonIcon — палитра команд и вкладки.'),
};

/**
 * Визуальный QA: ряд формы / тулбар / Modal+Select — высоты и кегль на одном baseline.
 */
export const FormHarmony: Story<Record<string, never>> = {
	name: 'Гармония формы (ряд / тулбар / модалка)',
	render: function FormHarmonyRender() {
		const [query, setQuery] = useState('');
		const [status, setStatus] = useState('open');
		const [seg, setSeg] = useState('day');
		const [modalOpen, setModalOpen] = useState(false);
		const [name, setName] = useState('');
		const [role, setRole] = useState('editor');

		return (
			<div className={styles.shell}>
				<header className={styles.header}>
					<Title>
						Гармония формы
					</Title>
					<p className={styles.subtitle}>
						Button + Field + Select + Segmented на одном `--altum-control-height-*`; description под полем.
					</p>
				</header>

				<section className={styles.panel} aria-label='Тулбар'>
					<Text
						as='p'
						size='sm'
						weight='semibold'
					>
						Тулбар
					</Text>
					<ControlRow
						gap='sm'
						align='end'
						className={styles.harmonyRow}
					>
						<TextField
							aria-label='Поиск'
							placeholder='Фильтр…'
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							onClear={() => setQuery('')}
							width='md'
							size='md'
						/>
						<Select
							options={[
								{
									value: 'open',
									label: 'Открыт'
								},
								{
									value: 'done',
									label: 'Готово'
								},
							]}
							value={status}
							onChange={(value) => { if (!Array.isArray(value)) setStatus(value); }}
							aria-label='Статус'
							placeholder='Статус'
							width='md'
							size='md'
						/>
						<SegmentedControl
							value={seg}
							onChange={setSeg}
							size='md'
							options={[
								{
									value: 'day',
									label: 'День'
								},
								{
									value: 'week',
									label: 'Неделя'
								},
							]}
						/>
						<Button size='md'>
							Применить
						</Button>
						<ButtonIcon
							size='md'
							variant='secondary'
							aria-label='Добавить'
							icon={<IconPlus />}
						/>
					</ControlRow>
				</section>

				<section className={styles.panel} aria-label='Ряд формы'>
					<Text
						as='p'
						size='sm'
						weight='semibold'
					>
						Ряд формы
					</Text>
					<Stack gap='md'>
						<TextField
							label='Эл. почта'
							description='Рабочий адрес для уведомлений'
							placeholder='name@company.com'
							width='full'
							size='md'
						/>
						<ControlRow
							gap='sm'
							align='end'
							className={styles.harmonyRow}
						>
							<TextField
								label='Имя'
								width='md'
								size='md'
							/>
							<Select
								options={[
									{
										value: 'editor',
										label: 'Редактор'
									},
									{
										value: 'admin',
										label: 'Админ'
									},
								]}
								value={role}
								onChange={(value) => { if (!Array.isArray(value)) setRole(value); }}
								label='Роль'
								width='md'
								size='md'
							/>
							<Button size='md'>
								Сохранить
							</Button>
						</ControlRow>
						<Inline gap='md'>
							<Chip
								size='sm'
								mode='tag'
								variant='info'
							>
								sm тег
							</Chip>
							<Chip
								size='sm'
								mode='tag'
								variant='success'
								onRemove={() => undefined}
							>
								sm
							</Chip>
							<Chip
								size='md'
								mode='toggle'
								onClick={() => undefined}
							>
								md чип
							</Chip>
							<Chip size='lg' disabled>
								lg отключён
							</Chip>
						</Inline>
					</Stack>
				</section>

				<section className={styles.panel}>
					<Button onClick={() => setModalOpen(true)}>
						Открыть Modal + Select
					</Button>
					<Modal open={modalOpen} onOpenChange={setModalOpen}>
						<Modal.Header>
							<Title level={3}>
								Новый участник
							</Title>
						</Modal.Header>
						<Modal.Body>
							<Stack gap='md'>
								<TextField
									label='Имя'
									value={name}
									onChange={(event) => setName(event.target.value)}
									description='Отображается в списке команды'
									width='full'
								/>
								<Select
									options={[
										{
											value: 'editor',
											label: 'Редактор'
										},
										{
											value: 'admin',
											label: 'Админ'
										},
										{
											value: 'viewer',
											label: 'Наблюдатель'
										},
									]}
									value={role}
									onChange={(value) => { if (!Array.isArray(value)) setRole(value); }}
									label='Роль'
									width='full'
								/>
							</Stack>
						</Modal.Body>
						<Modal.Footer>
							<ControlRow justify='end'>
								<Button
									type='button'
									variant='secondary'
									size='md'
									onClick={() => setModalOpen(false)}
								>
									Отмена
								</Button>
								<Button
									type='button'
									variant='primary'
									size='md'
									onClick={() => setModalOpen(false)}
								>
									Добавить
								</Button>
							</ControlRow>
						</Modal.Footer>
					</Modal>
				</section>
			</div>
		);
	},
	parameters: storyNote(
		'Визуальный QA light/dark: высоты Button/Field/Select/Segmented; размеры Chip; Modal+Select z/focus.',
	),
};
