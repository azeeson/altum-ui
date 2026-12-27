/* eslint-disable @stylistic/jsx-closing-bracket-location -- Существующее форматирование фикстуры Storybook сохранено для читаемого вложенного JSX. */
import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Accordion} from '../Accordion/Accordion';
import {Alert} from '../Alert/Alert';
import {AspectRatio} from '../AspectRatio/AspectRatio';
import {Attachment} from '../Attachment/Attachment';
import {Avatar} from '../Avatar/Avatar';
import {Badge} from '../Badge/Badge';
import {BarChart} from '../BarChart/BarChart';
import {Box} from '../Box/Box';
import {Bubble} from '../Bubble/Bubble';
import {Button} from '../Button/Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Calendar} from '../Calendar/Calendar';
import {Card} from '../Card/Card';
import {Checkbox, CheckboxGroup} from '../Checkbox/Checkbox';
import {Chip} from '../Chip/Chip';
import {ColorSwatchGroup} from '../ColorSwatchGroup/ColorSwatchGroup';
import {CommandPalette} from '../CommandPalette/CommandPalette';
import {ConfirmDialog} from '../ConfirmDialog/ConfirmDialog';
import {DateField} from '../DateField/DateField';
import {DateRangeField} from '../DateRangeField/DateRangeField';
import {DescriptionList} from '../DescriptionList/DescriptionList';
import {DonutChart} from '../DonutChart/DonutChart';
import {Menu} from '../Menu/Menu';
import {Dropdown} from '../Dropdown/Dropdown';
import {EmptyState} from '../EmptyState/EmptyState';
import {FieldLabel} from '../FieldLabel/FieldLabel';
import {Fieldset} from '../Fieldset/Fieldset';
import {FileList, type FileListItemProps} from '../FileList/FileList';
import {FormMessage} from '../FormMessage/FormMessage';
import {Grid} from '../Grid/Grid';
import {ImageGallery} from '../ImageGallery/ImageGallery';
import {ImageLightbox} from '../ImageLightbox/ImageLightbox';
import {Item} from '../Item/Item';
import {Kbd, KbdGroup} from '../Kbd/Kbd';
import {LineChart} from '../LineChart/LineChart';
import {Link} from '../Link/Link';
import {SortableList, type SortableItem} from '../SortableList/SortableList';
import {Marker} from '../Marker/Marker';
import {MaskedField} from '../MaskedField/MaskedField';
import {Media} from '../Media/Media';
import {Modal} from '../Modal/Modal';
import {NotificationContainer} from '../Notification/Notification';
import type {NotificationItem} from '../Notification/Notification';
import {NumberField} from '../NumberField/NumberField';
import {Pagination} from '../Pagination/Pagination';
import {PasswordField} from '../PasswordField/PasswordField';
import {PinInput} from '../PinInput/PinInput';
import {Popover} from '../Popover/Popover';
import {Progress} from '../Progress/Progress';
import {RadioGroup} from '../Radio/Radio';
import {Slider, type RangeValue} from '../Slider/Slider';
import {Rating} from '../Rating/Rating';
import {RelativeTime} from '../RelativeTime/RelativeTime';
import {SearchField} from '../SearchField/SearchField';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {Select} from '../Select/Select';
import {Separator} from '../Separator/Separator';
import {Sheet} from '../Sheet/Sheet';
import {Sidebar} from '../Sidebar/Sidebar';
import {Skeleton} from '../Skeleton/Skeleton';
import {Spinner} from '../Spinner/Spinner';
import {StatBadge} from '../StatBadge/StatBadge';
import {Steps} from '../Steps/Steps';
import {Switch} from '../Switch/Switch';
import {Table} from '../Table/Table';
import {Tabs} from '../Tabs/Tabs';
import {Text} from '../Text/Text';
import {TextField} from '../TextField/TextField';
import {TextareaField} from '../TextareaField/TextareaField';
import {TimeField} from '../TimeField/TimeField';
import {Timeline} from '../Timeline/Timeline';
import {Title} from '../Title/Title';
import {Tooltip} from '../Tooltip/Tooltip';
import {UploadZone} from '../UploadZone/UploadZone';
import {IconDocument} from '../../icons/icons/IconDocument';
import {IconGraphBar} from '../../icons/icons/IconGraphBar';
import {IconPlus} from '../../icons/icons/IconPlus';
import {demoImage} from '../../storybook/demoImages';
import {componentParameters, story, Story} from '../../storybook/meta';
import styles from './ComponentShowcase.stories.module.css';
import {Flex} from '../Flex';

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
		<Flex direction='column' gap='xs'>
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
			<Flex direction='column' gap='xs'>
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
	filters = [],
	onFilterChange,
	onClear,
}: {
	query?: string;
	onQueryChange?: (query: string) => void;
	filters?: DemoFilterChip[];
	onFilterChange?: (id: string, active: boolean) => void;
	onClear?: () => void;
}) {
	const hasActiveFilters = filters.some((item) => item.active);
	const canClear = onClear && (Boolean(query?.length) || hasActiveFilters);

	return (
		<Flex direction='column' gap='sm'>
			<SearchField
				label='Поиск'
				placeholder='Фильтр…'
				value={query ?? ''}
				width='full'
				size='sm'
				onChange={(event) => onQueryChange?.(event.target.value)}
				onClear={query ? () => onQueryChange?.('') : undefined}
			/>
			{(filters.length > 0 || canClear) && (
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
				</Flex>
			)}
		</Flex>
	);
}

const SWATCH_COLORS = [
	'#64748b',
	'#3b82f6',
	'#22c55e',
	'#f59e0b',
	'#ef4444',
];

const TABLE_ROWS = [
	{
		id: '1',
		name: 'Альфа',
		role: 'Админ',
		status: 'Активен'
	},
	{
		id: '2',
		name: 'Бета',
		role: 'Редактор',
		status: 'В ожидании'
	},
];

const COMMAND_GROUPS = [
	{
		id: 'nav',
		label: 'Навигация',
	},
];
const COMMAND_ITEMS = [
	{
		id: 'forms',
		groupId: 'nav',
		label: 'Формы'
	},
	{
		id: 'data',
		groupId: 'nav',
		label: 'Данные'
	},
	{
		id: 'feedback',
		groupId: 'nav',
		label: 'Состояния'
	},
];

const ComponentShowcaseDemo = () => {
	const [activeTab, setActiveTab] = useState('layout');
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [sheetOpen, setSheetOpen] = useState(false);
	const [confirmOpen, setConfirmOpen] = useState(false);
	const [lightboxOpen, setLightboxOpen] = useState(false);
	const [paletteOpen, setPaletteOpen] = useState(false);
	const [detailsOpen, setDetailsOpen] = useState(true);
	const [notifications, setNotifications] = useState<NotificationItem[]>([]);
	const [selectedKeys, setSelectedKeys] = useState<Set<string | number>>(new Set());
	const [page, setPage] = useState(1);
	const [segment, setSegment] = useState('all');
	const [color, setColor] = useState(SWATCH_COLORS[0]);
	const [checkboxes, setCheckboxes] = useState(['a']);
	const [radio, setRadio] = useState('one');
	const [switchOn, setSwitchOn] = useState(true);
	const [slider, setSlider] = useState(40);
	const [range, setRange] = useState<RangeValue>([200, 800]);
	const [rating, setRating] = useState(4);
	const [pin, setPin] = useState('');
	const [password, setPassword] = useState('');
	const [taskDone, setTaskDone] = useState(false);
	const [alertVisible, setAlertVisible] = useState(true);
	const [listItems, setListItems] = useState<SortableItem[]>([
		{
			id: '1',
			content: 'Первый элемент списка'
		},
		{
			id: '2',
			content: 'Второй элемент списка'
		},
		{
			id: '3',
			content: 'Третий элемент списка'
		},
	]);
	const [calendarDate, setCalendarDate] = useState(new Date());
	const [pickerDate, setPickerDate] = useState<Date | undefined>(new Date());
	const [dateRange, setDateRange] = useState<{
		start?: Date;
		end?: Date
	}>({});
	const [time, setTime] = useState('09:30');
	const [selectVal, setSelectVal] = useState('opt1');
	const [sidebarId, setSidebarId] = useState('forms');
	const [showSkeleton, setShowSkeleton] = useState(false);
	const [filterQuery, setFilterQuery] = useState('');
	const [filters, setFilters] = useState<DemoFilterChip[]>([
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
			id: 'arch',
			label: 'Архив',
			active: false
		},
	]);
	const [composerText, setComposerText] = useState('');
	const [files, setFiles] = useState<FileListItemProps[]>([
		{
			id: '1',
			name: 'brief.pdf',
			size: 120_000,
			status: 'done'
		},
		{
			id: '2',
			name: 'cover.png',
			size: 48_000,
			progress: 62,
			status: 'uploading'
		},
	]);

	const pushNotification = (variant: NotificationItem['variant'] = 'info') => {
		const id = String(Date.now());
		setNotifications((prev) => [
			...prev,
			{
				id,
				variant,
				title: variant === 'success' ? 'Сохранено' : 'Демо-уведомление',
				description: 'Пример NotificationContainer',
				duration: 4000,
			},
		]);
	};

	const tabItems = [
		{
			id: 'layout',
			label: 'Макет',
			content: (
				<div className={styles.section}>
					<Box variant='outlined' style={{padding: 'var(--altum-g-space-2)'}}>
						<Flex justify='between' align='center'>
							<Flex
								align='center'
								width='auto'
								gap='sm'
							>
								<Button size='sm'>
									Создать
								</Button>
								<Button
									tone='neutral'
									appearance='outline'
									size='sm'>
									Импорт
								</Button>
							</Flex>
							<Button
								tone='neutral'
								appearance='ghost'
								size='sm'>
								Ещё
							</Button>
						</Flex>
					</Box>
					<div className={styles.grid3}>
						<DemoKpiCard
							label='Выручка'
							value='₽1.2M'
							delta='+8.4%'
							description='30 дней'
						/>
						<DemoKpiCard
							label='Заказы'
							value='428'
							delta='-2.1%'
							deltaColor='error'
						/>
						<DemoKpiCard
							label='NPS'
							value='72'
							delta='+1.0'
						/>
					</div>
					<Flex
						align='center'
						width='auto'
						gap='lg'
					>
						<Card>
							<Card.Header>
								<Title level={4}>
									Flex + Grid
								</Title>
							</Card.Header>
							<Card.Body>
								<Grid columns={3} gap={12}>
									<div className={styles.panel}>
										A
									</div>
									<div className={styles.panel}>
										B
									</div>
									<div className={styles.panel}>
										C
									</div>
								</Grid>
								<Separator />
								<Flex justify='between' align='center'>
									<Text size='sm'>
										Separator выше
									</Text>
									<Link href='#'>
										Link
									</Link>
								</Flex>
							</Card.Body>
						</Card>
						<Card>
							<Card.Header>
								<Title level={4}>
									Sidebar
								</Title>
							</Card.Header>
							<Card.Body>
								<div className={styles.sidebarPreview}>
									<Sidebar
										value={sidebarId}
										onChangeValue={setSidebarId}
									>
										<Sidebar.Header>
											<Sidebar.Title>
												altum
											</Sidebar.Title>
										</Sidebar.Header>
										<Sidebar.Content>
											<Sidebar.Item value='forms' icon={<IconDocument size={18} />}>
												Формы
											</Sidebar.Item>
											<Sidebar.Item value='data' icon={<IconGraphBar size={18} />}>
												Данные
											</Sidebar.Item>
										</Sidebar.Content>
									</Sidebar>
								</div>
							</Card.Body>
						</Card>
					</Flex>
					<div className={styles.grid2}>
						<AspectRatio ratio={16 / 9}>
							<div
								className={styles.panel}
								style={{
									height: '100%',
									display: 'grid',
									placeItems: 'center',
								}}
							>
								16:9 AspectRatio
							</div>
						</AspectRatio>
						<div style={{
							overflow: 'auto',
							maxHeight: 120,
							scrollbarWidth: 'thin',
							scrollbarColor: 'var(--altum-color-border) transparent',
						}}
						>
							{Array.from({length: 12}, (_, i) => (
								<div key={i} style={{padding: '4px 8px'}}>
									Строка
									{' '}
									{i + 1}
								</div>
							))}
						</div>
					</div>
					<Accordion>
						<Accordion.Item value='acc1' title='Accordion'>
							<Text>
								Раскрывающийся блок на нативном details.
							</Text>
						</Accordion.Item>
					</Accordion>
					<details
						open={detailsOpen}
						onToggle={(event) => setDetailsOpen(event.currentTarget.open)}
					>
						<summary style={{cursor: 'pointer'}}>
							Переключить details
						</summary>
						<div className={styles.panel}>
							<Text>
								Отдельный нативный details
							</Text>
						</div>
					</details>
				</div>
			),
		},
		{
			id: 'forms',
			label: 'Формы',
			content: (
				<form className={styles.section} onSubmit={(event) => event.preventDefault()}>
					<div className={styles.grid2}>
						<TextField label='TextField' />
						<TextareaField label='TextareaField' />
						<SearchField
							label='SearchField'
							value=''
							onChange={() => undefined}
						/>
						<NumberField
							label='NumberField'
							value={12}
							min={0}
							max={100}
						/>
						<MaskedField
							label='MaskedField'
							mask='99.99.9999'
							value=''
							onChangeValue={() => undefined}
						/>
						<PasswordField
							label='PasswordField'
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							showStrength
						/>
						<Select
							options={[
								{
									label: 'Опция 1',
									value: 'opt1'
								},
								{
									label: 'Опция 2',
									value: 'opt2'
								},
							]}
							value={selectVal}
							onChangeValue={(value) => { if (!Array.isArray(value)) setSelectVal(value); }}
							label='Select'
							filterable
						/>
						<DateField
							label='DateField'
							value={pickerDate}
							onChangeValue={setPickerDate}
						/>
						<DateRangeField
							label='DateRangeField'
							value={dateRange}
							onChangeValue={setDateRange}
						/>
						<TimeField
							label='TimeField'
							value={time}
							onChangeValue={setTime}
						/>
					</div>
					<Fieldset
						variant='card'
						legend='Код и оценка'
						description='PinInput + Rating'
					>
						<Flex direction='column' gap='md'>
							<PinInput
								length={4}
								value={pin}
								onChangeValue={setPin}
							/>
							<Rating value={rating} onChangeValue={setRating} />
							<FormMessage variant='hint'>
								Подсказка FormMessage / FieldError
							</FormMessage>
						</Flex>
					</Fieldset>
					<CheckboxGroup
						label='CheckboxGroup'
						options={[
							{
								label: 'A',
								value: 'a'
							},
							{
								label: 'B',
								value: 'b'
							},
						]}
						value={checkboxes}
						onChangeValue={setCheckboxes}
						orientation='horizontal'
					/>
					<RadioGroup
						name='demo-radio'
						label='RadioGroup'
						options={[
							{
								label: 'Один',
								value: 'one'
							},
							{
								label: 'Два',
								value: 'two'
							},
						]}
						value={radio}
						onChangeValue={setRadio}
						orientation='horizontal'
					/>
					<Flex
						width='auto'
						gap='xl'
						align='center'
					>
						<Switch
							label='Switch'
							checked={switchOn}
							onChangeValue={setSwitchOn}
						/>
						<Slider value={slider} onChangeValue={setSlider} />
						<div style={{
							minWidth: 200,
							flex: 1
						}}
						>
							<Text size='sm' color='secondary'>
								Диапазон Slider:
								{' '}
								{range[0]}
								–
								{range[1]}
							</Text>
							<Slider
								value={range}
								onChangeValue={setRange}
								min={0}
								max={1000}
								step={10}
							/>
						</div>
						<ColorSwatchGroup
							colors={SWATCH_COLORS}
							value={color}
							onChangeValue={setColor}
							label='ColorSwatchGroup'
						/>
					</Flex>
					<FieldLabel
						label='Уведомления'
						layout='horizontal'
						justify='between'
						align='center'
					>
						<Switch checked={switchOn} onChangeValue={setSwitchOn} />
					</FieldLabel>
					<UploadZone>
						{(open) => (
							<Flex
								direction='column'
								gap='sm'
								align='center'
							>
								<Text size='sm'>
									UploadZone — перетащите файлы
								</Text>
								<Button
									tone='neutral'
									appearance='outline'
									size='sm'
									onClick={open}
								>
									Выбрать файл
								</Button>
							</Flex>
						)}
					</UploadZone>
				</form>
			),
		},
		{
			id: 'actions',
			label: 'Действия',
			content: (
				<div className={styles.section}>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button >
							Основная
						</Button>
						<Button tone='brand' appearance='soft'>
							Тонированная
						</Button>
						<Button tone='neutral' appearance='outline'>
							Вторичная
						</Button>
						<Button tone='danger'>
							Опасная
						</Button>
						<Button tone='danger' appearance='soft'>
							Опасная втор.
						</Button>
						<Button loading>
							Загрузка
						</Button>
						<ButtonIcon
							icon={<IconPlus size={18} />}
							aria-label='Добавить'
							
						/>
					</Flex>
					<Flex
						align='center'
						width='auto'
						gap='sm'
						wrap
					>
						<KbdGroup>
							<Kbd>
								⌘
							</Kbd>
							<Kbd>
								K
							</Kbd>
						</KbdGroup>
						<Text size='sm' color='secondary'>
							Палитра команд
						</Text>
					</Flex>
					<SegmentedControl
						options={[
							{
								label: 'Все',
								value: 'all'
							},
							{
								label: 'Активные',
								value: 'active'
							},
							{
								label: 'Архив',
								value: 'archive'
							},
						]}
						value={segment}
						onChangeValue={setSegment}
						variant='tinted'
					/>
					<Flex
						width='auto'
						gap='sm'
						align='center'
					>
						<Dropdown
							trigger={(props, ref) => (
								<Button
									tone='neutral'
									appearance='outline'
									{...props}
									rootRef={ref}>
									Dropdown
								</Button>
							)}
						>
							<Flex
								direction='column'
								gap='xs'
								style={{padding: 8}}
							>
								<Button
									tone='neutral'
									appearance='outline'
									size='sm'>
									Пункт 1
								</Button>
								<Button
									tone='neutral'
									appearance='outline'
									size='sm'>
									Пункт 2
								</Button>
							</Flex>
						</Dropdown>
						<Menu
							trigger={(props, ref) => (
								<Button
									{...props}
									rootRef={ref}
									tone='neutral'
									appearance='outline'
									size='sm'
								>
									Menu
								</Button>
							)}
							items={[
								{
									id: 'edit',
									label: 'Редактировать'
								},
								{
									id: 'delete',
									label: 'Удалить'
								},
							]}
						/>
						<Popover
							trigger={(props, ref) => (
								<Button
									tone='neutral'
									appearance='outline'
									size='sm'
									{...props}
									rootRef={ref}>
									Popover
								</Button>
							)}
						>
							<Text size='sm'>
								Контент Popover
							</Text>
						</Popover>
					</Flex>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button size='sm' onClick={() => setModalOpen(true)}>
							Modal
						</Button>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
							onClick={() => setSidebarOpen(true)}
						>
							Боковая Sheet
						</Button>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
							onClick={() => setSheetOpen(true)}
						>
							Sheet
						</Button>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
							onClick={() => setConfirmOpen(true)}
						>
							ConfirmDialog
						</Button>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
							onClick={() => pushNotification('success')}
						>
							Notification
						</Button>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
							onClick={() => setLightboxOpen(true)}
						>
							ImageLightbox
						</Button>
						<Button
							size='sm'
							tone='brand'
							appearance='soft'
							onClick={() => setPaletteOpen(true)}
						>
							CommandPalette
						</Button>
					</Flex>
					<Flex
						width='auto'
						gap='md'
						align='center'
					>
						<Checkbox
							mode='task'
							checked={taskDone}
							aria-label='Задача'
							onChangeValue={setTaskDone}
						/>
						<Text>
							Checkbox mode=«task»
						</Text>
					</Flex>
				</div>
			),
		},
		{
			id: 'data',
			label: 'Данные',
			content: (
				<div className={styles.section}>
					<DemoFilterBar
						query={filterQuery}
						onQueryChange={setFilterQuery}
						filters={filters}
						onFilterChange={(id, active) => {
							setFilters((prev) => prev.map((f) => (f.id === id ? {
								...f,
								active
							} : f)));
						}}
						onClear={() => {
							setFilterQuery('');
							setFilters((prev) => prev.map((f) => ({
								...f,
								active: false
							})));
						}}
					/>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<StatBadge label='По умолч.' value={42} />
						<StatBadge
							label='Успех'
							value={12}
							variant='success'
						/>
						<StatBadge
							label='Внимание'
							value={3}
							variant='warning'
						/>
						<StatBadge
							label='Опасность'
							value={1}
							variant='error'
						/>
					</Flex>
					<Flex
						width='auto'
						gap='sm'
						align='center'
					>
						<Badge label={5}>
							<Button
								tone='neutral'
								appearance='outline'
								size='sm'>
								Badge
							</Button>
						</Badge>
						<Badge
							position='standalone'
							size='sm'
							tone='neutral'
							label='Тег' />
						<Chip selected onClick={() => undefined}>
							Chip
						</Chip>
						<Badge
							position='standalone'
							tone='success'
							size='sm'
							label='as=tag'
						/>
						<Avatar name='Набор UI' size='md' />
						<Text size='sm' color='secondary'>
							Обновлено
							{' '}
							<RelativeTime date={1_700_000_000_000 - 1000 * 60 * 95} />
						</Text>
					</Flex>
					<Item
						media={<IconDocument size={18} />}
						mediaVariant='icon'
						title='Составной Item'
						description='Медиа / Заголовок / Описание / Действия'
						actions={(
							<Button
								size='sm'
								tone='neutral'
								appearance='outline'>
								Открыть
							</Button>
						)}
					/>
					<DescriptionList
						layout='inline'
						items={[
							{
								label: 'Эл. почта',
								value: 'alex@altum.dev'
							},
							{
								label: 'Роль',
								value: 'Админ'
							},
							{
								label: 'План',
								value: 'Pro'
							},
						]}
					/>
					<Table
						columns={[
							{
								key: 'name',
								header: 'Имя',
								sortable: true
							},
							{
								key: 'role',
								header: 'Роль'
							},
							{
								key: 'status',
								header: 'Статус'
							},
						]}
						data={TABLE_ROWS}
						rowKey={(r) => r.id}
						selectedKeys={selectedKeys}
						onSelectionChange={setSelectedKeys}
					/>
					<Pagination
						page={page}
						totalPages={5}
						onPageChange={setPage}
					>
						<Pagination.Controls />
					</Pagination>
					<SortableList
						items={listItems}
						onOrderChange={setListItems}
					/>
					<FileList.Root>
						{files.map((item) => (<FileList.Item
							key={item.id}
							{...item}
							onRemove={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))}
							onRetry={(id) => setFiles((prev) => prev.map((f) => (
								f.id === id ? {
									...f,
									status: 'uploading',
									progress: 10,
									error: undefined
								} : f
							)))}
						/>))}
					</FileList.Root>
					<div className={styles.grid2}>
						<div className={styles.chartWrap}>
							<LineChart
								categories={[
									'Пн',
									'Вт',
									'Ср',
									'Чт',
									'Пт'
								]}
								datasets={[
									{
										name: 'A',
										color: '#64748b',
										data: [
											12,
											19,
											14,
											22,
											18
										]
									},
									{
										name: 'B',
										color: '#3b82f6',
										data: [
											8,
											11,
											16,
											13,
											20
										]
									},
								]}
								height={200}
							/>
						</div>
						<div className={styles.chartWrap}>
							<BarChart
								height={200}
								categories={[
									'Пн',
									'Вт',
									'Ср',
									'Чт',
									'Пт'
								]}
								datasets={[
									{
										name: 'Заказы',
										data: [
											12,
											18,
											9,
											22,
											15
										]
									}
								]}
							/>
						</div>
					</div>
					<DonutChart
						segments={[
							{
								label: 'Готово',
								value: 42
							},
							{
								label: 'В работе',
								value: 18
							},
							{
								label: 'Новые',
								value: 9
							},
						]}
						centerValue='69'
						centerLabel='задач'
					/>
					<Box
						variant='outlined'
						border
						radius='md'
						style={{padding: 'var(--altum-g-space-3)'}}
					>
						<Text size='xs' color='muted'>
							bash
						</Text>
						<Text
							as='pre'
							size='sm'
							style={{
								margin: 0,
								whiteSpace: 'pre-wrap'
							}}>
							{'npm i altum\nnpx storybook'}
						</Text>
					</Box>
				</div>
			),
		},
		{
			id: 'feedback',
			label: 'Состояния',
			content: (
				<div className={styles.section}>
					{alertVisible && (
						<Alert
							tone='warning'
							title='Alert'
							onClose={() => setAlertVisible(false)}
						>
							Inline status-блок (бывший Callout).
						</Alert>
					)}
					<Steps
						value={1}
						items={[{title: 'Шаг 1'}, {title: 'Шаг 2'}, {title: 'Шаг 3'},]}
					/>
					<Timeline
						value='2'
						items={[
							{
								id: '1',
								title: 'Создан',
								time: '09:00',
								status: 'success'
							},
							{
								id: '2',
								title: 'В работе',
								time: '11:20',
								status: 'info'
							},
							{
								id: '3',
								title: 'Ревью',
								time: '—'
							},
						]}
					/>
					<Progress percentage={65} />
					<Flex
						width='auto'
						gap='lg'
						align='center'
					>
						<Spinner size={24} />
						<Spinner variant='dots' label='Печатает…' />
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
							onClick={() => {
								setShowSkeleton(true);
								window.setTimeout(() => setShowSkeleton(false), 1500);
							}}
						>
							Показать Skeleton
						</Button>
					</Flex>
					{showSkeleton ? (
						<Flex direction='column' gap='sm'>
							<Skeleton variant='text' lines={2} />
							<Skeleton variant='avatar' />
							<Skeleton variant='card' />
						</Flex>
					) : (
						<EmptyState
							title='Пусто'
							description='Нет данных для отображения'
							action={(
								<Button size='sm'>
									Добавить
								</Button>
							)}
						/>
					)}
					<Tooltip content='Tooltip подсказка'>
						{(props, ref) => (
							<Button
								{...props}
								rootRef={ref}
								tone='neutral'
								appearance='outline'
								size='sm'
							>
								Наведите
							</Button>
						)}
					</Tooltip>
				</div>
			),
		},
		{
			id: 'chat',
			label: 'Чат / AI',
			content: (
				<div className={styles.section}>
					<Flex
						direction='column'
						gap='md'
						style={{maxWidth: 480}}
					>
						<Bubble variant='incoming'>
							Привет! Чем помочь?
						</Bubble>
						<Bubble variant='outgoing' align='end'>
							Нужен краткий статус по релизу
						</Bubble>
						<Spinner
							variant='dots'
							size='sm'
							label='Ассистент печатает'
						/>
						<Marker variant='note'>
							Marker: системная заметка
						</Marker>
						<Attachment
							size='sm'
							status='done'
							media={<IconDocument size={18} />}
							title='spec.pdf'
							description='124 KB'
						/>
						<TextareaField
							label='Сообщение'
							value={composerText}
							onChange={(event) => setComposerText(event.target.value)}
							placeholder='Сообщение…'
							width='full'
							rows={3}
						/>
						<Button
							
							size='sm'
							onClick={() => setComposerText('')}
							disabled={!composerText.trim()}
						>
							Отправить
						</Button>
					</Flex>
				</div>
			),
		},
		{
			id: 'media',
			label: 'Медиа и календарь',
			content: (
				<div className={styles.section}>
					<div className={styles.grid2}>
						<Calendar.Provider
							value={calendarDate}
							onChangeValue={(next) => {
								if (next instanceof Date) setCalendarDate(next);
							}}
						>
							<Calendar.Root>
								<Calendar.Header>
									<Calendar.Nav direction='prev' />
									<Calendar.Title />
									<Calendar.Nav direction='next' />
								</Calendar.Header>
								<Calendar.Body />
							</Calendar.Root>
						</Calendar.Provider>
						<div>
							<Text size='sm' color='secondary'>
								Выбрано:
								{' '}
								{calendarDate.toLocaleDateString('ru-RU')}
							</Text>
							{color && (
								<Badge
									position='standalone'
									size='sm'
									tone='info'
									label='Событие'
								/>
							)}
							<Separator start='md' end='md' />
							<Media
								src={demoImage(1)}
								alt='Превью'
								ratio={16 / 9}
							/>
						</div>
					</div>
					<div className={styles.galleryWrap}>
						<ImageGallery images={[demoImage(2), demoImage(3)]} />
					</div>
					<TimeField
						label='Время'
						value={time}
						onChangeValue={setTime} />
				</div>
			),
		},
	];

	return (
		<div className={styles.shell}>
			<DemoHeader
				crumbs='Примеры / Витрина компонентов'
				title='Витрина компонентов'
				description='Витрина компонентов altum, включая недавние добавления'
				actions={(
					<Button
						size='sm'
						tone='brand'
						appearance='soft'
						onClick={() => setPaletteOpen(true)}
					>
						⌘K
					</Button>
				)}
			/>

			<div style={{padding: '0 var(--altum-g-space-5) var(--altum-g-space-5)'}}>
				<Tabs.Root value={activeTab} onChangeValue={setActiveTab}>
					<Tabs
						variant='pill'
						items={tabItems.map((item) => ({
							value: item.id,
							label: item.label,
						}))}
					/>
					{tabItems.map((item) => (
						<Tabs.Panel
							key={item.id}
							value={item.id}>
							{item.content}
						</Tabs.Panel>
					))}
				</Tabs.Root>
			</div>

			<Sheet
				open={sidebarOpen}
				onOpenChange={setSidebarOpen}
				mode='sidebar'
				direction='start'
			>
				<Sheet.Header showClose>
					<Title level={3}>
						Боковая Sheet
					</Title>
				</Sheet.Header>
				<Sheet.Body>
					<Text>
						Пример боковой панели
					</Text>
				</Sheet.Body>
			</Sheet>

			<Sheet
				open={sheetOpen}
				onOpenChange={setSheetOpen}
				mode='sheet'
				showHandle
			>
				<Sheet.Header>
					<Title level={3}>
						Sheet
					</Title>
				</Sheet.Header>
				<Sheet.Body>
					<Text>
						Универсальная панель (sheet / sidebar)
					</Text>
				</Sheet.Body>
			</Sheet>

			<Modal
				open={modalOpen}
				onOpenChange={setModalOpen}
			>
				<Modal.Header>
					<Title level={3}>
						Modal
					</Title>
				</Modal.Header>
				<Modal.Body>
					<Text>
						Содержимое модального окна
					</Text>
				</Modal.Body>
				<Modal.Footer>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button
							tone='neutral'
							appearance='outline'
							onClick={() => setModalOpen(false)}>
							Отмена
						</Button>
						<Button onClick={() => setModalOpen(false)}>
							ОК
						</Button>
					</Flex>
				</Modal.Footer>
			</Modal>

			<ConfirmDialog
				open={confirmOpen}
				title='Подтвердить действие?'
				message='Это демонстрация ConfirmDialog'
				confirmLabel='Да'
				onOpenChange={setConfirmOpen}
				onConfirm={() => setConfirmOpen(false)}
			/>

			<CommandPalette
				open={paletteOpen}
				onOpenChange={setPaletteOpen}
				items={COMMAND_ITEMS}
				groups={COMMAND_GROUPS}
			/>

			<ImageLightbox
				open={lightboxOpen}
				onOpenChange={setLightboxOpen}
				images={[demoImage(4)]}
			/>

			<NotificationContainer
				notifications={notifications}
				onClose={(id) => setNotifications((n) => n.filter((item) => item.id !== id))}
			/>
		</div>
	);
};

export default {
	title: 'altum/Examples/Component Showcase',
	component: ComponentShowcaseDemo,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Витрина компонентов altum: макет, формы, действия, данные, состояния, чат/AI, медиа.',
	),
	argTypes: {},
} satisfies Meta<typeof ComponentShowcaseDemo>;

export const Playground: Story<Record<string, never>> = {
	parameters: story('Полная витрина: макет, формы, действия, данные, состояния, чат/AI, медиа.'),
};
