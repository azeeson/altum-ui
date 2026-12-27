/* eslint-disable @stylistic/jsx-closing-bracket-location -- Вложенные матрицы JSX используют тот же формат, что ComponentShowcase. */
import type {Meta} from '@storybook/react';
import {
	useEffect,
	useMemo,
	useRef,
	useState,
	type FormEvent,
	type ReactNode,
} from 'react';
import {Accordion} from '../Accordion/Accordion';
import {Alert} from '../Alert/Alert';
import {Attachment} from '../Attachment/Attachment';
import {Avatar} from '../Avatar/Avatar';
import {Badge} from '../Badge/Badge';
import {Button} from '../Button/Button';
import {ButtonGroup} from '../ButtonGroup/ButtonGroup';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Calendar} from '../Calendar/Calendar';
import type {DateRangeValue} from '../Calendar/Calendar.types';
import {Card} from '../Card/Card';
import {Checkbox} from '../Checkbox/Checkbox';
import {Chip, ChipGroup} from '../Chip/Chip';
import {CommandPalette} from '../CommandPalette/CommandPalette';
import {ConfirmDialog} from '../ConfirmDialog/ConfirmDialog';
import {DescriptionList} from '../DescriptionList/DescriptionList';
import {Dropdown} from '../Dropdown/Dropdown';
import {EmptyState} from '../EmptyState/EmptyState';
import {FieldGroup} from '../FieldGroup/FieldGroup';
import {FileList, type FileListItemProps} from '../FileList/FileList';
import {Header} from '../Header/Header';
import {ImageCrop} from '../ImageCrop/ImageCrop';
import {ImageLightbox} from '../ImageLightbox/ImageLightbox';
import {Item} from '../Item/Item';
import {Kbd, KbdGroup} from '../Kbd/Kbd';
import {Listbox, type ListboxOption} from '../Listbox/Listbox';
import {LiveRegion} from '../LiveRegion/LiveRegion';
import {LocaleProvider} from '../LocaleProvider/LocaleProvider';
import {Menu} from '../Menu/Menu';
import {Modal} from '../Modal/Modal';
import {MultiSelect} from '../MultiSelect/MultiSelect';
import {NotificationProvider, notify, useNotify} from '../Notification/toast';
import {NumberField} from '../NumberField/NumberField';
import {PasswordField} from '../PasswordField/PasswordField';
import {Popover} from '../Popover/Popover';
import {PopupSwitch} from '../PopupSwitch/PopupSwitch';
import {SafeArea} from '../SafeArea/SafeArea';
import {SearchField} from '../SearchField/SearchField';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {Select} from '../Select/Select';
import {Separator} from '../Separator/Separator';
import {Sheet} from '../Sheet/Sheet';
import {Sidebar} from '../Sidebar/Sidebar';
import {Skeleton} from '../Skeleton/Skeleton';
import {SkipLink} from '../SkipLink/SkipLink';
import {SortableList} from '../SortableList/SortableList';
import {Spinner} from '../Spinner/Spinner';
import {StatBadge} from '../StatBadge/StatBadge';
import {AutocompleteField} from '../AutocompleteField/AutocompleteField';
import {SwipeToAction} from '../SwipeToAction/SwipeToAction';
import {Switch} from '../Switch/Switch';
import {Table, type Column} from '../Table/Table';
import {Tabs} from '../Tabs/Tabs';
import {Text} from '../Text/Text';
import {TextField} from '../TextField/TextField';
import {TextareaField} from '../TextareaField/TextareaField';
import {ThemeProvider} from '../ThemeProvider/ThemeProvider';
import {TimeField} from '../TimeField/TimeField';
import {Title} from '../Title/Title';
import {Tooltip} from '../Tooltip/Tooltip';
import {TYPE} from '../Type/Type';
import {UploadZone} from '../UploadZone/UploadZone';
import {VirtualList} from '../VirtualList/VirtualList';
import {VisuallyHidden} from '../VisuallyHidden/VisuallyHidden';
import {WheelTimePicker} from '../WheelTimePicker/WheelTimePicker';
import type {TimeValue} from '../WheelTimePicker/WheelTimePicker.types';
import {useFormContext, useFormProvider} from '../../hooks/useFormProvider';
import {useIsMobile, useMediaQuery} from '../../hooks/useMediaQuery';
import {useOutsideClick} from '../../hooks/useOutsideClick';
import {usePrefersReducedMotion} from '../../hooks/usePrefersReducedMotion';
import {useStickyChrome} from '../../hooks/useStickyChrome';
import {compose, required} from '../../shared/form/formRules';
import {cn} from '../../core/utils/cn';
import {
	addToDate,
	formatLocalDate,
	getWeekDays,
	getWeekStart,
	parseLocalDate,
} from '../../core/utils/date';
import {DAY_SECONDS, secondsToUnit, unitToSeconds} from '../../core/utils/duration';
import {
	formatAriaKeyShortcuts,
	formatKeyboardShortcut,
	matchesKeyboardShortcut,
} from '../../core/utils/keyboardShortcut';
import {clamp} from '../../core/utils/math';
import {getBrowserTimezone, getZonedParts} from '../../core/utils/timezone';
import {en} from '../../locales/en';
import {ru} from '../../locales/ru';
import {useLocale} from '../../locales/localeContext';
import {translate} from '../../locales/translate';
import {demoGalleryItem, demoImage, demoThumb} from '../../storybook/demoImages';
import type {Story} from '../../storybook/meta';
import {IconBell} from '../../icons/icons/IconBell';
import {IconCalendar} from '../../icons/icons/IconCalendar';
import {IconCheckmark} from '../../icons/icons/IconCheckmark';
import {IconClipboard} from '../../icons/icons/IconClipboard';
import {IconClock} from '../../icons/icons/IconClock';
import {IconCross} from '../../icons/icons/IconCross';
import {IconDocument} from '../../icons/icons/IconDocument';
import {IconDots3} from '../../icons/icons/IconDots3';
import {IconGear} from '../../icons/icons/IconGear';
import {IconGraphLine} from '../../icons/icons/IconGraphLine';
import {IconHome} from '../../icons/icons/IconHome';
import {IconList} from '../../icons/icons/IconList';
import {IconLock} from '../../icons/icons/IconLock';
import {IconMenu} from '../../icons/icons/IconMenu';
import {IconNetwork3} from '../../icons/icons/IconNetwork3';
import {IconPlus} from '../../icons/icons/IconPlus';
import {IconSearch} from '../../icons/icons/IconSearch';
import {IconToDo} from '../../icons/icons/IconToDo';
import {IconTrash} from '../../icons/icons/IconTrash';
import {IconUser} from '../../icons/icons/IconUser';
import styles from './FrequentlyUsed.stories.module.css';
import {Flex} from '../Flex';
import {Link} from '../Link/Link';

const SECTION_LINKS = [
	['actions', 'Действия'],
	['typography', 'Типографика'],
	['forms', 'Формы'],
	['feedback', 'Состояния'],
	['data', 'Данные'],
	['navigation', 'Навигация'],
	['dates', 'Дата и время'],
	['files', 'Файлы и медиа'],
	['lists', 'Списки'],
	['overlays', 'Оверлеи'],
	['system', 'Провайдеры и хуки'],
] as const;

const BUTTON_VARIANTS = [
	{
		name: 'brand-solid',
		tone: 'brand',
		appearance: 'solid'
	},
	{
		name: 'brand-soft',
		tone: 'brand',
		appearance: 'soft'
	},
	{
		name: 'neutral-outline',
		tone: 'neutral',
		appearance: 'outline'
	},
	{
		name: 'neutral-ghost',
		tone: 'neutral',
		appearance: 'ghost'
	},
	{
		name: 'danger-solid',
		tone: 'danger',
		appearance: 'solid'
	},
	{
		name: 'danger-soft',
		tone: 'danger',
		appearance: 'soft'
	},
	{
		name: 'success-soft',
		tone: 'success',
		appearance: 'soft'
	},
] as const;
const CONTROL_SIZES = ['sm', 'md', 'lg'] as const;
const CHIP_VARIANTS = [
	{
		name: 'brand-soft',
		tone: 'brand',
		appearance: 'soft'
	},
	{
		name: 'neutral-soft',
		tone: 'neutral',
		appearance: 'soft'
	},
	{
		name: 'neutral-outline',
		tone: 'neutral',
		appearance: 'outline'
	},
	{
		name: 'success-soft',
		tone: 'success',
		appearance: 'soft'
	},
	{
		name: 'info-soft',
		tone: 'info',
		appearance: 'soft'
	},
	{
		name: 'warning-soft',
		tone: 'warning',
		appearance: 'soft'
	},
	{
		name: 'danger-soft',
		tone: 'danger',
		appearance: 'soft'
	},
] as const;
const BADGE_VARIANTS = [
	{
		name: 'brand',
		tone: 'brand',
		appearance: 'soft'
	},
	{
		name: 'neutral',
		tone: 'neutral',
		appearance: 'soft'
	},
	{
		name: 'success',
		tone: 'success',
		appearance: 'soft'
	},
	{
		name: 'info',
		tone: 'info',
		appearance: 'soft'
	},
	{
		name: 'warning',
		tone: 'warning',
		appearance: 'soft'
	},
	{
		name: 'danger',
		tone: 'danger',
		appearance: 'soft'
	},
] as const;
const TEXT_COLORS = [
	'primary',
	'secondary',
	'tertiary',
	'muted',
	'info',
	'success',
	'warning',
	'error',
	'disabled'
] as const;
const FIXTURE_DATE = new Date(2026, 8, 8, 12, 30);
const GALLERY_IMAGES = [demoGalleryItem(1, 'Горный пейзаж'), demoGalleryItem(2, 'Лесная тропа'), demoGalleryItem(3, 'Вид на океан'),];
const SELECT_OPTIONS = [
	{
		value: 'http',
		label: 'HTTP / HTTPS'
	},
	{
		value: 'tcp',
		label: 'TCP-порт'
	},
	{
		value: 'icmp',
		label: 'ICMP ping'
	},
	{
		value: 'ssh',
		label: 'SSH-команда'
	},
];
const CHANNEL_OPTIONS = [
	{
		value: 'email',
		label: 'Эл. почта'
	},
	{
		value: 'slack',
		label: 'Slack'
	},
	{
		value: 'telegram',
		label: 'Telegram'
	},
	{
		value: 'webhook',
		label: 'Webhook'
	},
];
const SHORTCUT = 'mod+k';
type InspectionOption = ListboxOption & {description?: string};

interface DemoSectionProps {
	id: string;
	index: string;
	title: string;
	description: string;
	children: ReactNode;
}

function DemoSection({id, index, title, description, children}: DemoSectionProps) {
	return (
		<section
			id={id}
			className={styles.section}
			aria-labelledby={`${id}-title`}
		>
			<div className={styles.sectionHeader}>
				<Flex
					width='auto'
					gap='sm'
					align='center'
				>
					<Badge
						position='standalone'
						size='sm'
						tone='brand'
						label={index}
					/>
					<Title {...TYPE.section} id={`${id}-title`}>
						{title}
					</Title>
				</Flex>
				<Text {...TYPE.caption}>
					{description}
				</Text>
			</div>
			{children}
		</section>
	);
}

interface SpecimenProps {
	title: string;
	hint?: string;
	children: ReactNode;
	className?: string;
}

function Specimen({title, hint, children, className}: SpecimenProps) {
	return (
		<div className={cn(styles.specimen, className)}>
			<div className={styles.specimenHeader}>
				<Title {...TYPE.card}>
					{title}
				</Title>
				{hint ? <Text {...TYPE.caption}>
					{hint}
				</Text> : null}
			</div>
			{children}
		</div>
	);
}

type MonitorStatus = 'up' | 'down' | 'pending' | 'maintenance';

function StatusBadge({status}: {status: MonitorStatus}) {
	const config = {
		up: {
			tone: 'success',
			label: 'UP'
		},
		down: {
			tone: 'danger',
			label: 'DOWN'
		},
		pending: {
			tone: 'warning',
			label: 'PENDING'
		},
		maintenance: {
			tone: 'neutral',
			label: 'PAUSED'
		},
	} as const;
	const current = config[status];
	return (<Badge
		tone={current.tone}
		label={current.label}
		position='standalone'
		size='sm'
	/>);
}

function ActionsSection() {
	const [active, setActive] = useState(true);
	const [period, setPeriod] = useState('week');
	const [segment, setSegment] = useState('all');
	const periodOptions = [
		{
			value: 'day',
			label: 'День',
			icon: <IconClock />
		},
		{
			value: 'week',
			label: 'Неделя',
			icon: <IconCalendar />
		},
		{
			value: 'month',
			label: 'Месяц',
			icon: <IconCalendar />
		},
	];

	return (
		<DemoSection
			id='actions'
			index='01'
			title='Действия и компактные контролы'
			description='Button, ButtonIcon, Tooltip, ButtonGroup, PopupSwitch, SegmentedControl, Kbd — размеры, варианты и типичные соседства.'
		>
			<Specimen title='Button: tone × appearance × size' hint='Ортогональная матрица brand/neutral/danger × solid/soft/outline/ghost.'>
				<div className={styles.matrix}>
					{BUTTON_VARIANTS.map((item) => (
						<div className={styles.matrixRow} key={item.name}>
							<Text size='xs' color='muted'>
								{item.name}
							</Text>
							<Flex
								width='auto'
								gap='sm'
								align='center'
							>
								{CONTROL_SIZES.map((size) => (
									<Button
										key={size}
										tone={item.tone}
										appearance={item.appearance}
										size={size}
									>
										{size}
									</Button>
								))}
							</Flex>
						</div>
					))}
				</div>
			</Specimen>

			<div className={styles.grid2}>
				<Specimen title='Button: реальные состояния' hint='Иконки, toggle, loading, disabled, ссылка и полная ширина.'>
					<Flex direction='column' gap='md'>
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							<Button prefix={<IconPlus />}>
								Создать
							</Button>
							<Button
								tone='neutral'
								appearance='outline'
								postfix={<IconDots3 />}>
								Действия
							</Button>
							<Button
								tone='brand'
								appearance='soft'
								active={active}
								onClick={() => setActive(!active)}
							>
								{active ? 'Выбрано' : 'Не выбрано'}
							</Button>
							<Button loading>
								Сохранение
							</Button>
							<Button disabled>
								Недоступно
							</Button>
						</Flex>
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							<Link
								as='a'
								href='#forms'
								
							>
								Перейти к формам
							</Link>
							<Button
								iconOnly
								shape='square'
								prefix={<IconPlus />}
								aria-label='Квадратная кнопка'
							/>
							<Button
								iconOnly
								shape='circle'
								tone='neutral'
								appearance='outline'
								prefix={<IconBell />}
								aria-label='Круглая кнопка'
							/>
							<Button
								data-icon-only
								tone='neutral'
								appearance='ghost'
								prefix={<IconMenu />}
								aria-label='Меню через data-icon-only'
							/>
						</Flex>
						<Button
							fullWidth
							tone='neutral'
							appearance='outline'
							prefix={<IconDocument />}
						>
							Действие на всю ширину
						</Button>
					</Flex>
				</Specimen>

				<Specimen title='ButtonIcon + Badge + Tooltip' hint='Частая связка для уведомлений, таблиц и компактных тулбаров.'>
					<Flex direction='column' gap='md'>
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							{CONTROL_SIZES.map((size) => (
								<ButtonIcon
									key={size}
									size={size}
									tone='neutral'
									appearance='outline'
									icon={<IconPlus />}
									aria-label={`Добавить ${size}`}
								/>
							))}
							<ButtonIcon
								tone='brand'
								appearance='soft'
								icon={<IconSearch />}
								aria-label='Поиск'
							/>
							<ButtonIcon
								tone='danger'
								appearance='soft'
								icon={<IconTrash />}
								aria-label='Удалить'
							/>
							<ButtonIcon
								tone='neutral'
								appearance='ghost'
								icon={<IconDots3 />}
								aria-label='Ещё'
							/>
							<ButtonIcon
								tone='neutral'
								appearance='outline'
								icon={(
									<span>
										RU
									</span>
								)}
								aria-label='Язык: русский'
							/>
						</Flex>
						<Flex
							align='center'
							width='auto'
							gap='lg'
						>
							<Tooltip content='3 непрочитанных уведомления'>
								{(props, ref) => (
									<Badge
										{...props}
										rootRef={ref}
										label={3}
										tone='danger'
									>
										<ButtonIcon
											tone='neutral'
											appearance='outline'
											icon={<IconBell />}
											aria-label='Уведомления'
										/>
									</Badge>
								)}
							</Tooltip>
							<Badge
								label={128}
								max={99}
								tone='info'
							>
								<Button
									size='sm'
									tone='neutral'
									appearance='outline'>
									Входящие
								</Button>
							</Badge>
							<Badge dot tone='success'>
								<Avatar name='Alex Ivanov' status='online' />
							</Badge>
						</Flex>
						<Flex
							align='center'
							width='auto'
							gap='md'
						>
							{([
								'top',
								'bottom',
								'left',
								'right'
							] as const).map((side) => (
								<Tooltip
									key={side}
									content={`side=${side}`}
									side={side}
									openDelay={100}
								>
									{(props, ref) => (
										<Button
											{...props}
											rootRef={ref}
											size='sm'
											tone='neutral'
											appearance='ghost'
										>
											{side}
										</Button>
									)}
								</Tooltip>
							))}
						</Flex>
					</Flex>
				</Specimen>
			</div>

			<div className={styles.grid3}>
				<Specimen title='ButtonGroup' hint='Склейка кнопок: размеры, ширина и вертикальная ось.'>
					<Flex direction='column' gap='md'>
						{CONTROL_SIZES.map((size) => (
							<ButtonGroup
								key={size}
								size={size}
								aria-label={`Группа ${size}`}
							>
								<Button>
									Слева
								</Button>
								<Button>
									Центр
								</Button>
								<Button>
									Справа
								</Button>
							</ButtonGroup>
						))}
						<ButtonGroup
							width='full'
							itemFit='content'
							tone='brand'
							appearance='soft'
							aria-label='Полнотекстовая группа'
						>
							<Button active>
								Список
							</Button>
							<Button>
								Доска
							</Button>
							<Button>
								Календарь
							</Button>
						</ButtonGroup>
						<ButtonGroup
							orientation='vertical'
							width='full'
							aria-label='Вертикальная группа'
						>
							<Button>
								Первый
							</Button>
							<Button>
								Второй
							</Button>
						</ButtonGroup>
					</Flex>
				</Specimen>

				<Specimen title='PopupSwitch' hint='Выбор периода: tone × appearance, стабильная ширина и disabled.'>
					<Flex direction='column' gap='md'>
						{([
							{
								name: 'neutral-outline',
								tone: 'neutral',
								appearance: 'outline'
							},
							{
								name: 'brand-soft',
								tone: 'brand',
								appearance: 'soft'
							},
							{
								name: 'neutral-ghost',
								tone: 'neutral',
								appearance: 'ghost'
							},
						] as const).map((item) => (
							<Flex
								align='center'
								width='auto'
								key={item.name}
								gap='sm'
							>
								<Text size='xs' color='muted'>
									{item.name}
								</Text>
								<PopupSwitch
									aria-label={`Период ${item.name}`}
									tone={item.tone}
									appearance={item.appearance}
									width='options'
									value={period}
									options={periodOptions}
									onChangeValue={setPeriod}
								/>
							</Flex>
						))}
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							{CONTROL_SIZES.map((size) => (
								<PopupSwitch
									key={size}
									aria-label={`Размер ${size}`}
									size={size}
									value={period}
									options={periodOptions}
									onChangeValue={setPeriod}
								/>
							))}
						</Flex>
						<PopupSwitch
							aria-label='Отключённый период'
							disabled
							value={period}
							options={periodOptions}
							onChangeValue={setPeriod}
						/>
					</Flex>
				</Specimen>

				<Specimen title='SegmentedControl + Kbd' hint='Популярные переключатели фильтров, темы и языка.'>
					<Flex direction='column' gap='md'>
						{(['secondary', 'tinted'] as const).map((variant) => (
							<SegmentedControl
								key={variant}
								aria-label={`Фильтр ${variant}`}
								variant={variant}
								itemFit='content'
								value={segment}
								onChangeValue={setSegment}
								options={[
									{
										value: 'all',
										label: 'Все'
									},
									{
										value: 'active',
										label: 'Активные'
									},
									{
										value: 'archive',
										label: 'Архив',
										disabled: variant === 'tinted'
									},
								]}
							/>
						))}
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							<Text size='sm' color='secondary'>
								Командная палитра
							</Text>
							<KbdGroup>
								<Kbd>
									{formatKeyboardShortcut(SHORTCUT)}
								</Kbd>
							</KbdGroup>
							<KbdGroup>
								<Kbd>
									Shift
								</Kbd>
								<Kbd symbol>
									↑
								</Kbd>
							</KbdGroup>
						</Flex>
					</Flex>
				</Specimen>
			</div>
			<ChipBadgeMatrix />
		</DemoSection>
	);
}

function ChipBadgeMatrix() {
	return (
		<div className={styles.grid2}>
			<Specimen title='Chip: tone × appearance × size + modes' hint='Метки, фильтры, removable и preventBlur — отдельно от вставки переменных в формах.'>
				<div className={styles.matrix}>
					{CHIP_VARIANTS.map((item) => (
						<div className={styles.matrixRow} key={item.name}>
							<Text size='xs' color='muted'>
								{item.name}
							</Text>
							<Flex
								align='center'
								width='auto'
								gap='sm'
							>
								{CONTROL_SIZES.map((size) => (<Chip
									key={size}
									tone={item.tone}
									appearance={item.appearance}
									size={size}
								>
									{size}
								</Chip>))}
							</Flex>
						</div>
					))}
				</div>
				<ChipGroup gap='sm' aria-label='Режимы Chip'>
					<Chip tone='info'>
						tag
					</Chip>
					<Chip
						selected
						tone='brand'
						onClick={() => undefined}
					>
						toggle
					</Chip>
					<Chip onRemove={() => undefined}>
						removable
					</Chip>
					<Chip preventBlur onClick={() => undefined}>
						preventBlur
					</Chip>
					<Chip disabled>
						disabled
					</Chip>
				</ChipGroup>
			</Specimen>
			<Specimen title='Badge: tones, sizes, dot и max' hint='Standalone и overlay, включая двузначные и 99+ счётчики.'>
				<div className={styles.matrix}>
					{BADGE_VARIANTS.map((item) => (
						<div className={styles.matrixRow} key={item.name}>
							<Text size='xs' color='muted'>
								{item.name}
							</Text>
							<Flex
								align='center'
								width='auto'
								gap='sm'
							>
								<Badge
									tone={item.tone}
									appearance={item.appearance}
									position='standalone'
									label={8}
									size='sm'
								/>
								<Badge
									tone={item.tone}
									appearance={item.appearance}
									position='standalone'
									label={99}
								/>
							</Flex>
						</div>
					))}
				</div>
				<Flex
					align='center'
					width='auto'
					gap='md'
				>
					<Badge
						dot
						position='standalone'
						tone='success'
					/>
					<Badge label={150} max={99}>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'>
							99+ overlay
						</Button>
					</Badge>
					<Badge label={120} max={false}>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'>
							max=false
						</Button>
					</Badge>
					<Badge dot tone='warning'>
						<Avatar icon={<IconUser />} status='away' />
					</Badge>
				</Flex>
			</Specimen>
		</div>
	);
}

function TypographySection() {
	const textPresets = [
		'lead',
		'body',
		'subtitle',
		'label',
		'caption'
	] as const;
	return (
		<DemoSection
			id='typography'
			index='02'
			title='Типографика и композиция текста'
			description='TYPE, Title, Text, Header, Separator: ролевая типографика рядом с самостоятельными размерами, цветами и весами.'
		>
			<div className={styles.grid2}>
				<Specimen title='TYPE: роли из Uptik и web-ui' hint='page / lead / section / card / label / caption / body / subtitle / modal.'>
					<Flex direction='column' gap='sm'>
						<Title {...TYPE.page}>
							TYPE.page
						</Title>
						<Text {...TYPE.lead}>
							TYPE.lead — основной поясняющий текст страницы.
						</Text>
						<Title {...TYPE.section}>
							TYPE.section
						</Title>
						<Title {...TYPE.card}>
							TYPE.card
						</Title>
						<Title {...TYPE.modal}>
							TYPE.modal
						</Title>
						{textPresets.map((preset) => (
							<Text key={preset} {...TYPE[preset]}>
								{`TYPE.${preset} — текстовая роль компонента.`}
							</Text>
						))}
					</Flex>
				</Specimen>

				<Specimen title='Title: семантика и независимый кегль' hint='Уровни h1–h4 и size без смены HTML-тега.'>
					<Flex direction='column' gap='sm'>
						{([
							1,
							2,
							3,
							4
						] as const).map((level) => (<Title key={level} level={level}>
							Title level=
							{level}
						</Title>))}
						<Separator />
						<Title
							level={4}
							size='xl'
							weight='semibold'
						>
							level=4 + size=xl
						</Title>
						<Title
							level={2}
							size='xs'
							weight='medium'
						>
							level=2 + size=xs
						</Title>
					</Flex>
				</Specimen>
			</div>

			<div className={styles.grid2}>
				<Specimen title='Text: размеры и веса' hint='span по умолчанию; блочный текст через as=p.'>
					<Flex direction='column' gap='sm'>
						{([
							'xs',
							'sm',
							'md',
							'lg',
							'xl'
						] as const).map((size) => (
							<Text
								key={size}
								as='p'
								size={size}
							>
								size=
								{size}
								{' '}
								— параметры мониторинга
							</Text>
						))}
						<Flex
							align='center'
							width='auto'
							gap='md'
						>
							{([
								'normal',
								'medium',
								'semibold',
								'bold'
							] as const).map((weight) => (
								<Text key={weight} weight={weight}>
									{weight}
								</Text>
							))}
						</Flex>
					</Flex>
				</Specimen>
				<Specimen title='Text: семантические цвета' hint='Проверка контраста в light/dark и сочетания с Badge.'>
					<div className={styles.tagCloud}>
						{TEXT_COLORS.map((color) => (<Text
							key={color}
							size='sm'
							color={color}
						>
							{color}
						</Text>))}
					</div>
					<Separator start='md' end='md'>
						Статус в тексте
					</Separator>
					<Text as='p' size='sm'>
						Последняя проверка завершена 
						{' '}
						<Text
							size='sm'
							color='success'
							weight='semibold'
						>
							успешно
						</Text>
						; следующая через 5 минут.
					</Text>
				</Specimen>
			</div>
		</DemoSection>
	);
}

function FormsSection() {
	const {notify: toast} = useNotify();
	const [name, setName] = useState('Production API');
	const [url, setUrl] = useState('https://api.example.com/health');
	const [method, setMethod] = useState('http');
	const [interval, setInterval] = useState<number | undefined>(60);
	const [timeout, setTimeout] = useState<number | undefined>(10);
	const [port, setPort] = useState<number | undefined>(443);
	const [password, setPassword] = useState('AltumSecret1!');
	const [enabled, setEnabled] = useState(true);
	const [tls, setTls] = useState(false);
	const [redirects, setRedirects] = useState(true);
	const [payload, setPayload] = useState('{\n  "status": "ok",\n  "latency": 124\n}');
	const [query, setQuery] = useState('');
	const [provider, setProvider] = useState('slack');
	const [channels, setChannels] = useState(['email', 'slack']);
	const [template, setTemplate] = useState('Monitor {{name}} is {{status}}');
	const templateRef = useRef<HTMLTextAreaElement>(null);
	const monitorValues = {
		name,
		url,
		method,
		interval,
		timeout,
		port,
		payload,
		enabled,
		tls,
		redirects
	};
	const [savedMonitor, setSavedMonitor] = useState(monitorValues);
	const [monitorSaved, setMonitorSaved] = useState(false);
	const monitorDirty = Object.entries(monitorValues).some(([key, value]) => (
		value !== savedMonitor[key as keyof typeof savedMonitor]
	));

	const insertVariable = (variable: string) => {
		const input = templateRef.current;
		if (!input) {
			setTemplate((current) => `${current}${variable}`);
			return;
		}
		const start = input.selectionStart ?? template.length;
		const end = input.selectionEnd ?? start;
		setTemplate(`${template.slice(0, start)}${variable}${template.slice(end)}`);
		requestAnimationFrame(() => {
			input.focus();
			input.setSelectionRange(start + variable.length, start + variable.length);
		});
	};

	const submitMonitor = (event: FormEvent) => {
		event.preventDefault();
		setSavedMonitor(monitorValues);
		setMonitorSaved(true);
	};

	return (
		<DemoSection
			id='forms'
			index='03'
			title='Формы: редакторы мониторинга и каналов'
			description='TextField, Select, NumberField, PasswordField, TextareaField, Switch, SearchField, AutocompleteField, MultiSelect, FieldGroup и Chip в реальных сочетаниях.'
		>
			<Specimen title='Форма монитора в CSS Grid' hint='Широкие поля обёрнуты в .wide — паттерн, встретившийся более 35 раз в Uptik.'>
				<form onSubmit={submitMonitor}>
					<div className={styles.formGrid}>
						<TextField
							label='Название'
							value={name}
							onChange={(event) => setName(event.target.value)}
							width='full'
							description='Отображается в таблице и уведомлениях'
						/>
						<TextField
							label='URL проверки'
							type='url'
							value={url}
							onChange={(event) => setUrl(event.target.value)}
							width='full'
							prefix={<IconNetwork3 />}
							onClear={() => setUrl('')}
						/>
						<Select
							label='Тип проверки'
							options={SELECT_OPTIONS}
							value={method}
							onChangeValue={(value) => { if (!Array.isArray(value)) setMethod(value); }}
							width='full'
							filterable
							onClear={() => setMethod('')}
						/>
						<NumberField
							label='Интервал, сек.'
							value={interval}
							onChangeValue={setInterval}
							min={10}
							max={3600}
							step={10}
							width='full'
							description='Минимум 10 секунд'
						/>
						<NumberField
							label='Таймаут, сек.'
							value={timeout}
							onChangeValue={setTimeout}
							min={1}
							max={120}
							width='full'
						/>
						<NumberField
							label='Порт'
							value={port}
							onChangeValue={setPort}
							min={1}
							max={65535}
							width='full'
							onClear={() => setPort(undefined)}
						/>
						<div className={styles.wide}>
							<TextareaField
								label='Ожидаемый JSON'
								value={payload}
								onChange={(event) => setPayload(event.target.value)}
								minRows={3}
								maxHeight={180}
								width='full'
								description='TextareaField с авто-ростом и ограничением высоты'
							/>
						</div>
						<Card>
							<Card.Body>
								<Flex direction='column' gap='sm'>
									<Switch
										label='Мониторинг включён'
										checked={enabled}
										onChangeValue={setEnabled}
									/>
									<Switch
										label='Разрешить небезопасный TLS'
										checked={tls}
										onChangeValue={setTls}
										size='sm'
									/>
									<Switch
										label='Следовать редиректам'
										checked={redirects}
										onChangeValue={setRedirects}
									/>
								</Flex>
							</Card.Body>
						</Card>
						<Alert tone={enabled ? 'info' : 'warning'} title={enabled ? 'Проверка активна' : 'Проверка на паузе'}>
							{enabled ? `Запрос каждые ${interval ?? '—'} сек., таймаут ${timeout ?? '—'} сек.` : 'Расписание сохранено, но запросы не выполняются.'}
						</Alert>
						{monitorSaved && !monitorDirty ? <div className={styles.wide}>
							<Alert
								tone='success'
								size='sm'
								title='Монитор сохранён'>
								{`${name} · проверка каждые ${interval ?? 0} сек.`}
							</Alert>
						</div> : null}
						<div className={cn(styles.wide, styles.formActions)}>
							<Flex justify='between' align='center'>
								<Text size='sm' color='muted'>
									{monitorDirty ? 'Есть несохранённые изменения' : 'Все изменения сохранены'}
								</Text>
								<Flex
									align='center'
									gap='sm'
									width='auto'
								>
									<Button
										type='button'
										tone='neutral'
										appearance='outline'
										onClick={() => setPayload('')}
									>
										Очистить JSON
									</Button>
									<Button type='submit' prefix={<IconCheckmark />}>
										Сохранить монитор
									</Button>
								</Flex>
							</Flex>
						</div>
					</div>
				</form>
			</Specimen>

			<div className={styles.grid2}>
				<Specimen title='Размеры и состояния полей' hint='sm / md / lg, description, error, readOnly, disabled и очистка.'>
					<Flex direction='column' gap='md'>
						{CONTROL_SIZES.map((size) => (
							<TextField
								key={size}
								label={`Название · ${size}`}
								size={size}
								defaultValue={`Контрол ${size}`}
								width='full'
								description={size === 'md' ? 'Базовый размер' : undefined}
							/>
						))}
						<TextField
							label='Regex с ошибкой'
							defaultValue='^https://['
							error='Проверьте синтаксис регулярного выражения'
							width='full'
						/>
						<TextField
							label='Только чтение'
							readOnly
							defaultValue='production / api'
							width='full'
						/>
						<TextField
							label='Отключённое поле'
							disabled
							defaultValue='Наследуется от проекта'
							width='full'
						/>
						<FieldGroup width='full' aria-label='Поисковый запрос'>
							<SearchField
								aria-label='Поисковый запрос'
								value={query}
								onChange={(event) => setQuery(event.target.value)}
								onClear={() => setQuery('')}
								placeholder='Домен или адрес'
								width='full'
							/>
							<Button
								tone='neutral'
								appearance='outline'
								onClick={() => toast.info('Поисковый запрос', query || 'Пустой запрос')}>
								Найти
							</Button>
						</FieldGroup>
					</Flex>
				</Specimen>

				<Specimen title='Секреты, выбор и автоподсказки' hint='PasswordField + strength; Select + ошибка; AutocompleteField + MultiSelect.'>
					<Flex direction='column' gap='md'>
						<PasswordField
							label='Токен доступа'
							value={password}
							onChange={(event) => setPassword(event.target.value)}
							showStrength
							width='full'
							description='Видимость и оценка сложности'
						/>
						<Select
							label='Канал с ошибкой'
							options={CHANNEL_OPTIONS}
							value=''
							onChangeValue={() => undefined}
							error='Выберите хотя бы один канал'
							width='full'
							placeholder='Канал'
						/>
						<Select
							label='Отключённый Select'
							options={CHANNEL_OPTIONS}
							value='email'
							disabled
							width='full'
						/>
						<AutocompleteField
							allowCustom={false}
							label='Провайдер интеграции'
							options={CHANNEL_OPTIONS}
							value={provider}
							onChangeValue={setProvider}
							width='full'
							placeholder='Начните вводить…'
							description='Выбор только из справочника'
						/>
						<MultiSelect
							label='Каналы доставки'
							options={CHANNEL_OPTIONS}
							value={channels}
							onChangeValue={setChannels}
							width='full'
							filterable
							showCheck
							onClear={() => setChannels([])}
						/>
					</Flex>
				</Specimen>
			</div>

			<Specimen title='Chip как быстрая вставка переменных' hint='preventBlur сохраняет фокус и selection в TextareaField; клик реально вставляет переменную.'>
				<div className={styles.formGrid}>
					<TextareaField
						inputRef={templateRef}
						label='Шаблон уведомления'
						value={template}
						onChange={(event) => setTemplate(event.target.value)}
						minRows={3}
						width='full'
					/>
					<Card variant='outlined'>
						<Card.Body>
							<Flex direction='column' gap='sm'>
								<Text size='sm' weight='medium'>
									Переменные
								</Text>
								<ChipGroup
									aria-label='Переменные шаблона'
									gap='sm'
									onSelect={insertVariable}
								>
									{[
										'{{name}}',
										'{{status}}',
										'{{url}}',
										'{{latency}}',
										'{{timestamp}}'
									].map((variable) => (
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
								<Text size='xs' color='muted'>
									Выделите часть текста и нажмите переменную — selection сохранится.
								</Text>
							</Flex>
						</Card.Body>
					</Card>
				</div>
			</Specimen>

			<ValidatedForm />
		</DemoSection>
	);
}

type ValidationValues = {
	name: string;
	email: string;
};

function ValidationFields() {
	const {errors, register} = useFormContext<ValidationValues>();
	const nameRule = compose<ValidationValues>(
		required('Введите имя'),
		(value) => String(value).trim() ? undefined : 'Имя не может состоять из пробелов',
	);
	const emailRule = compose<ValidationValues>(
		required('Введите email'),
		(value) => String(value).includes('@') ? undefined : 'Нужен адрес с @',
	);
	return (
		<Flex direction='column' gap='md'>
			<TextField
				label='Имя'
				width='full'
				{...register('name', {validate: nameRule})}
				error={errors.name}
			/>
			<TextField
				label='Email'
				width='full'
				{...register('email', {validate: emailRule})}
				error={errors.email}
			/>
		</Flex>
	);
}

function ValidatedForm() {
	const [saved, setSaved] = useState('');
	const [pending, setPending] = useState(false);
	const [saveError, setSaveError] = useState('');
	const pendingRef = useRef(false);
	const pendingValuesRef = useRef<ValidationValues | null>(null);
	const focusInvalidRef = useRef(false);
	const formRef = useRef<HTMLFormElement>(null);
	const {FormProvider, errors, handleSubmit, isDirty, reset} = useFormProvider<ValidationValues>({
		name: '',
		email: ''
	});
	const save = (values: ValidationValues) => {
		if (pendingRef.current) return;
		pendingRef.current = true;
		pendingValuesRef.current = values;
		setSaveError('');
		setPending(true);
	};
	const submit = handleSubmit(save);
	const submitForm = (event: FormEvent<HTMLFormElement>) => {
		if (pendingRef.current) {
			event.preventDefault();
			return;
		}
		focusInvalidRef.current = true;
		submit(event);
	};
	useEffect(() => {
		if (!focusInvalidRef.current) return;
		focusInvalidRef.current = false;
		formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
	}, [errors]);
	const resolveSave = () => {
		const values = pendingValuesRef.current;
		if (!pendingRef.current || !values) return;
		pendingRef.current = false;
		pendingValuesRef.current = null;
		setPending(false);
		reset(values);
		setSaved(`Сохранено: ${values.name} · ${values.email}`);
	};
	const rejectSave = () => {
		if (!pendingRef.current) return;
		pendingRef.current = false;
		pendingValuesRef.current = null;
		setPending(false);
		setSaveError('Сервер не сохранил изменения. Проверьте значения и повторите отправку.');
	};
	const resetForm = () => {
		reset();
		setSaved('');
		setSaveError('');
	};
	return (
		<Specimen title='useFormProvider + required + compose' hint='Submit фокусирует первое invalid поле; pending завершается явной кнопкой success или server error, затем доступен retry.'>
			<FormProvider>
				<form ref={formRef} onSubmit={submitForm}>
					<Flex direction='column' gap='md'>
						<ValidationFields />
						<Flex
							align='center'
							width='auto'
							gap='sm'
							justify='between'
						>
							<Text size='sm' color='muted'>
								{isDirty ? 'Есть несохранённые изменения' : saved ? 'Все изменения сохранены' : 'Начальные значения'}
							</Text>
							<Flex
								align='center'
								gap='sm'
								width='auto'
							>
								<Button
									type='button'
									tone='neutral'
									appearance='ghost'
									disabled={pending}
									onClick={resetForm}
								>
									Сбросить
								</Button>
								<Button type='submit' loading={pending}>
									Проверить и сохранить
								</Button>
							</Flex>
						</Flex>
						{pending ? <Alert
							
							size='sm'
							title='Сохранение выполняется'
							actions={(
								<Flex
									align='center'
									gap='sm'
									width='auto'
								>
									<Button size='sm' onClick={resolveSave}>
										Завершить сохранение успешно
									</Button>
									<Button
										size='sm'
										tone='neutral'
										appearance='outline'
										onClick={rejectSave}
									>
										Завершить ошибкой сервера
									</Button>
								</Flex>
							)}
						>
							Server error не сбрасывает введённые значения;
							повторная отправка начинает новый pending.
						</Alert> : null}
						{saveError ? <Alert
							tone='danger'
							size='sm'
							title='Ошибка сохранения'
						>
							{saveError}
						</Alert> : null}
						{saved ? <Alert tone='success' size='sm'>
							{saved}
						</Alert> : null}
					</Flex>
				</form>
			</FormProvider>
		</Specimen>
	);
}

function CheckboxSwitchMatrix() {
	const [taskDone, setTaskDone] = useState(false);
	const [checked, setChecked] = useState(true);
	const [switches, setSwitches] = useState([true, false, true]);
	return (
		<div className={styles.grid2}>
			<Specimen title='Checkbox: default / task / mixed' hint='Размеры, скрытая подпись, readOnly и disabled.'>
				<Flex direction='column' gap='md'>
					<Checkbox
						label='Обычный Checkbox'
						checked={checked}
						onChangeValue={setChecked}
					/>
					<Checkbox
						mode='task'
						label='Задача выполнена'
						checked={taskDone}
						onChangeValue={setTaskDone}
					/>
					<Checkbox
						label='Частичный выбор'
						indeterminate
						checked={false}
						onChangeValue={() => undefined}
					/>
					<Checkbox
						labelVisibility='hidden'
						aria-label='Скрытая подпись'
						checked={checked}
						onChangeValue={setChecked}
					/>
					<Flex
						align='center'
						width='auto'
						gap='md'
					>
						<Checkbox
							label='readOnly'
							readOnly
							checked
						/>
						<Checkbox
							label='disabled'
							disabled
							checked
						/>
					</Flex>
				</Flex>
			</Specimen>
			<Specimen title='Switch: sizes и положение label'>
				<Flex direction='column' gap='md'>
					{CONTROL_SIZES.map((size, index) => (
						<Switch
							key={size}
							size={size}
							label={`Switch ${size}`}
							checked={switches[index]}
							onChangeValue={(value) => setSwitches((current) => current.map(
								(item, itemIndex) => itemIndex === index ? value : item,
							))}
						/>
					))}
					<Switch
						label='Label слева'
						labelSide='start'
						checked={switches[0]}
						onChangeValue={(value) => setSwitches((current) => [value, ...current.slice(1)])}
					/>
					<Switch
						label='Disabled checked'
						disabled
						checked
					/>
					<Switch
						label='Readonly'
						readOnly
						checked
					/>
				</Flex>
			</Specimen>
		</div>
	);
}

function FeedbackSection() {
	const [alertVisible, setAlertVisible] = useState(true);
	const [expanded, setExpanded] = useState(true);
	const [loading, setLoading] = useState(false);
	const [liveMessage, setLiveMessage] = useState('');
	return (
		<DemoSection
			id='feedback'
			index='04'
			title='Статусы, загрузка и пустые состояния'
			description='Alert, метрики на Card + StatBadge, Skeleton, Spinner, EmptyState, нативный details и LiveRegion — включая составные и компактные варианты.'
		>
			<Specimen title='Alert: тона и содержимое' hint='info / success / warning / danger; title + body, действия и inline layout.'>
				<div className={styles.grid2}>
					{([
						'info',
						'success',
						'warning',
						'danger'
					] as const).map((tone) => (
						<Alert
							key={tone}
							tone={tone}
							title={{
								info: 'Проверка запущена',
								success: 'Проверка успешна',
								warning: 'Превышен порог',
								danger: 'Монитор недоступен'
							}[tone]}
							actions={tone === 'danger' ? (
								<Flex
									align='center'
									width='auto'
									gap='sm'
								>
									<Button
										size='sm'
										tone='neutral'
										appearance='outline'>
										Повторить
									</Button>
									<Button
										size='sm'
										tone='neutral'
										appearance='ghost'>
										Подробнее
									</Button>
								</Flex>
							) : undefined}
						>
							{{
								info: 'Следующий запрос через 60 секунд.',
								success: 'HTTP 200 · 124 мс · TLS valid.',
								warning: 'Ответ занял 2,4 секунды.',
								danger: 'ECONNREFUSED · попытка 3 из 3.'
							}[tone]}
						</Alert>
					))}
				</div>
				<Separator start='md' end='md' />
				<Flex direction='column' gap='sm'>
					<Alert
						
						size='sm'
						layout='inline'
						title='Compact sm + inline'
					>
						Короткий статус внутри карточки.
					</Alert>
					<Alert
						tone='success'
						size='lg'
						icon={null}
						title='Без иконки'
					>
						Крупный алерт только с типографикой.
					</Alert>
					{alertVisible ? (
						<Alert
							tone='warning'
							title='Закрываемый Alert'
							onClose={() => setAlertVisible(false)}
						>
							Его можно вернуть кнопкой справа.
						</Alert>
					) : (
						<Button
							tone='neutral'
							appearance='outline'
							size='sm'
							onClick={() => setAlertVisible(true)}
						>
							Вернуть Alert
						</Button>
					)}
				</Flex>
			</Specimen>

			<Specimen title='Метрики: Card + StatBadge' hint='Готовая композиция Card + StatBadge без одинаковых обёрток.'>
				<div className={styles.grid4}>
					<Card style={{gap: 'var(--altum-g-space-2)'}}>
						<StatBadge
							label='Доступность'
							value='99,98%'
							variant='success'
						/>
						<Text size='xs' color='muted'>
							за 30 дней
						</Text>
					</Card>
					<Card
						style={{gap: 'var(--altum-g-space-2)'}}
						variant='elevated'
					>
						<StatBadge
							label='Средний ответ'
							value='124 мс'
						/>
						<Text size='xs' color='muted'>
							−12 мс к прошлой неделе
						</Text>
					</Card>
					<Card
						style={{gap: 'var(--altum-g-space-2)'}}
						hoverable
					>
						<StatBadge
							label='Инциденты'
							value={3}
							variant='warning'
						/>
						<Text size='xs' color='muted'>
							hoverable
						</Text>
					</Card>
					<Card
						style={{gap: 'var(--altum-g-space-2)'}}
						loading={loading}
					>
						<StatBadge
							label='Ошибки'
							value={1}
							variant='error'
						/>
						<Text size='xs' color='muted'>
							loading overlay
						</Text>
					</Card>
				</div>
				<Switch
					label='Загрузка последней карточки'
					checked={loading}
					onChangeValue={setLoading}
					size='sm'
				/>
			</Specimen>

			<div className={styles.grid3}>
				<Specimen title='Skeleton' hint='block / text / avatar / card / table.'>
					<Flex direction='column' gap='md'>
						<Skeleton width='72%' height={20} />
						<Skeleton
							variant='text'
							lines={3}
							lastWidth='55%'
						/>
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							<Skeleton variant='avatar' size={48} />
							<Skeleton variant='text' lines={2} />
						</Flex>
						<Skeleton variant='card' lines={2} />
						<Skeleton
							variant='table'
							rows={2}
							columns={3}
						/>
					</Flex>
				</Specimen>
				<Specimen title='Spinner' hint='spin / dots и числовой размер.'>
					<Flex direction='column' gap='lg'>
						<Flex
							align='center'
							width='auto'
							gap='lg'
						>
							<Spinner size='sm' />
							<Spinner size='md' />
							<Spinner size='lg' />
							<Spinner size={40} />
						</Flex>
						<Spinner variant='dots' label='Проверяем ответ…' />
						<Spinner
							variant='dots'
							label='Фоновая синхронизация'
							size='sm'
						/>
					</Flex>
				</Specimen>
				<Specimen title='details + LiveRegion' hint='Раскрытие деталей нативным details и доступное объявление результата.'>
					<details
						open={expanded}
						onToggle={(event) => setExpanded(event.currentTarget.open)}
					>
						<summary style={{cursor: 'pointer'}}>
							{expanded ? 'Скрыть' : 'Показать'}
							{' '}
							детали
						</summary>
						<Alert
							
							size='sm'
							title='Детали запуска'
						>
							DNS 18 мс · TLS 42 мс · TTFB 64 мс.
						</Alert>
					</details>
					<Button size='sm' onClick={() => setLiveMessage(`Объявление обновлено: ${expanded ? 'детали видны' : 'детали скрыты'}`)}>
						Обновить LiveRegion
					</Button>
					<Text size='xs' color='muted'>
						Сообщение доступно screen reader, но не занимает место на странице.
					</Text>
					<LiveRegion message={liveMessage} />
				</Specimen>
			</div>

			<CheckboxSwitchMatrix />
			<div className={styles.grid2}>
				<Specimen title='EmptyState + action'>
					<EmptyState
						icon={<IconSearch />}
						title='Ничего не найдено'
						description='Измените запрос или сбросьте фильтры.'
						action={(
							<Button size='sm' prefix={<IconPlus />}>
								Создать монитор
							</Button>
						)}
					/>
				</Specimen>
				<Specimen title='EmptyState size=sm'>
					<EmptyState
						size='sm'
						title='Нет событий'
						description='За выбранный период событий нет.'
						action={(
							<Button
								size='sm'
								tone='neutral'
								appearance='ghost'>
								Обновить
							</Button>
						)}
					/>
				</Specimen>
			</div>
		</DemoSection>
	);
}

interface MonitorRow {
	id: string;
	name: string;
	endpoint: string;
	status: MonitorStatus;
	latency: number;
	interval: number;
	channels: string[];
}

const MONITOR_ROWS: MonitorRow[] = [
	{
		id: 'api',
		name: 'Production API',
		endpoint: 'api.example.com/health',
		status: 'up',
		latency: 124,
		interval: 60,
		channels: ['email', 'slack']
	},
	{
		id: 'web',
		name: 'Web frontend',
		endpoint: 'example.com',
		status: 'up',
		latency: 238,
		interval: 30,
		channels: ['email']
	},
	{
		id: 'db',
		name: 'Database TCP',
		endpoint: 'db.internal:5432',
		status: 'down',
		latency: 0,
		interval: 15,
		channels: ['slack', 'webhook']
	},
	{
		id: 'queue',
		name: 'Queue worker',
		endpoint: 'queue.internal:6379',
		status: 'pending',
		latency: 0,
		interval: 60,
		channels: ['telegram']
	},
	{
		id: 'backup',
		name: 'Backup SSH',
		endpoint: 'backup.internal:22',
		status: 'maintenance',
		latency: 0,
		interval: 300,
		channels: []
	},
];

function DataSection() {
	const {notify: toast} = useNotify();
	const [query, setQuery] = useState('');
	const [status, setStatus] = useState('all');
	const [density, setDensity] = useState('default');
	const [selectedKeys, setSelectedKeys] = useState<Set<string | number>>(new Set());
	const [expandedKeys, setExpandedKeys] = useState<Set<string | number>>(new Set(['api']));
	const [loading, setLoading] = useState(false);
	const [page, setPage] = useState(1);
	const pageSize = 2;
	const filteredRows = useMemo(() => MONITOR_ROWS.filter((row) => {
		const matchesQuery = `${row.name} ${row.endpoint}`.toLowerCase().includes(query.trim().toLowerCase());
		return matchesQuery && (status === 'all' || row.status === status);
	}), [query, status]);
	const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
	const pagedRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);
	const clearRowState = () => {
		setSelectedKeys(new Set());
		setExpandedKeys(new Set());
	};
	const changeQuery = (value: string) => {
		setQuery(value);
		setPage(1);
		clearRowState();
	};
	const changeStatus = (value: string) => {
		setStatus(value);
		setPage(1);
		clearRowState();
	};
	const changePage = (nextPage: number) => {
		setPage(nextPage);
		clearRowState();
	};
	const columns: Column<MonitorRow>[] = [
		{
			key: 'name',
			header: 'Монитор',
			sortable: true,
			sticky: 'left',
			minWidth: 180,
			render: (row) => (
				<Flex
					align='center'
					width='auto'
					gap='sm'
					wrap={false}
				>
					<Avatar name={row.name} size='sm' />
					<Flex direction='column' gap='xs'>
						<Text size='sm' weight='medium'>
							{row.name}
						</Text>
						<Text size='xs' color='muted'>
							{row.endpoint}
						</Text>
					</Flex>
				</Flex>
			)
		},
		{
			key: 'status',
			header: 'Статус',
			sortable: true,
			render: (row) => <StatusBadge status={row.status} />
		},
		{
			key: 'latency',
			header: 'Ответ',
			sortable: true,
			render: (row) => (<Text size='sm' color={row.latency > 200 ? 'warning' : 'primary'}>
				{row.latency ? `${row.latency} мс` : '—'}
			</Text>)
		},
		{
			key: 'interval',
			header: 'Интервал',
			sortable: true,
			render: (row) => `${row.interval} сек.`
		},
		{
			key: 'channels',
			header: 'Каналы',
			minWidth: 170,
			render: (row) => row.channels.length ? (
				<ChipGroup
					gap='sm'
					aria-label={`Каналы ${row.name}`}>
					{row.channels.map((channel) => (
						<Chip
							key={channel}
							size='sm'
						>
							{channel}
						</Chip>
					))}
				</ChipGroup>
			) : (
				<Text size='sm' color='muted'>
					Нет
				</Text>
			)
		},
	];
	return (
		<DemoSection
			id='data'
			index='05'
			title='Фильтры, таблица и параметры сущности'
			description='SearchField + ChipGroup + Select + Table + Badge + DescriptionList. Все контролы влияют на реальные строки и состояние.'
		>
			<Specimen title='Таблица мониторов' hint='Клиентская сортировка, multi-select, expandable rows, row actions, loading, empty и footer.'>
				<Flex direction='column' gap='md'>
					<Flex
						role='group'
						gap='sm'
						align='end'
					>
						<Flex.Item grow>
							<SearchField
								aria-label='Поиск мониторов'
								placeholder='Название или endpoint…'
								value={query}
								onChange={(event) => changeQuery(event.target.value)}
								onClear={() => changeQuery('')}
								width='full'
							/>
						</Flex.Item>
						<Select
							aria-label='Статус монитора'
							options={[
								{
									value: 'all',
									label: 'Все статусы'
								},
								{
									value: 'up',
									label: 'UP'
								},
								{
									value: 'down',
									label: 'DOWN'
								},
								{
									value: 'pending',
									label: 'PENDING'
								},
								{
									value: 'maintenance',
									label: 'PAUSED'
								}
							]}
							value={status}
							onChangeValue={(value) => { if (!Array.isArray(value)) changeStatus(value); }}
							width='md'
						/>
						<SegmentedControl
							aria-label='Плотность таблицы'
							width='auto'
							itemFit='content'
							value={density}
							onChangeValue={setDensity}
							options={[
								{
									value: 'default',
									label: 'Обычная'
								},
								{
									value: 'compact',
									label: 'Компактная'
								}
							]}
						/>
						<Tooltip content='Переключить Skeleton внутри Table'>
							{(props, ref) => (
								<Switch
									{...props}
									rootRef={ref}
									aria-label='Загрузка таблицы'
									checked={loading}
									onChangeValue={setLoading}
								/>
							)}
						</Tooltip>
					</Flex>
					<Flex justify='between' align='center'>
						<ChipGroup
							aria-label='Быстрый фильтр статуса'
							gap='sm'
							onSelect={changeStatus}
						>
							{[
								'all',
								'up',
								'down',
								'pending'
							].map((value) => (
								<Chip
									key={value}
									value={value}
									selected={status === value}
									
									size='sm'
								>
									{value}
								</Chip>
							))}
						</ChipGroup>
						<Text size='sm' color='muted'>
							{`Найдено: ${filteredRows.length} · Выбрано: ${selectedKeys.size}`}
						</Text>
					</Flex>
					<Table
						columns={columns}
						data={pagedRows}
						rowKey={(row) => row.id}
						density={density === 'compact' ? 'compact' : 'default'}
						selectedKeys={selectedKeys}
						onSelectionChange={setSelectedKeys}
						expandedKeys={expandedKeys}
						onExpandedChange={setExpandedKeys}
						renderExpandedRow={(row) => (
							<DescriptionList
								layout='inline'
								columns={2}
								items={[
									{
										label: 'Endpoint',
										value: row.endpoint
									},
									{
										label: 'Интервал',
										value: `${row.interval} сек.`
									},
									{
										label: 'Последний ответ',
										value: row.latency ? `${row.latency} мс` : 'Нет данных'
									},
									{
										label: 'ID',
										value: row.id
									},
								]}
							/>
						)}
						rowActions={(row) => [
							{
								id: 'open',
								label: 'Открыть детали',
								onSelect: () => {
									setExpandedKeys(new Set([row.id]));
									toast.info(row.name, 'Строка раскрыта');
								}
							},
							{
								id: 'pause',
								label: row.status === 'maintenance' ? 'Возобновить' : 'Поставить на паузу',
								onSelect: () => toast.success(row.name, 'Действие применено')
							},
							{
								id: 'delete',
								label: 'Удалить',
								onSelect: () => toast.warning('Демо', `Удаление ${row.name} не меняет фикстуру`)
							},
						]}
						loading={loading}
						loadingRows={3}
						empty={{
							title: 'Мониторы не найдены',
							description: 'Очистите поиск или выберите другой статус.',
							action: (
								<Button
									size='sm'
									onClick={() => {
										changeQuery('');
										changeStatus('all');
									}}
								>
									Сбросить фильтры
								</Button>
							)
						}}
						footer={{
							page,
							totalPages,
							pageSize,
							totalItems: filteredRows.length,
							onPageChange: changePage
						}}
						toolbar={(
							<Flex justify='between' align='center'>
								<Text size='sm' weight='semibold'>
									Мониторы
								</Text>
								<Flex
									align='center'
									gap='sm'
									width='auto'
								>
									<Button
										size='sm'
										tone='neutral'
										appearance='outline'
										onClick={() => {
											setSelectedKeys(new Set());
											setExpandedKeys(new Set());
										}}
									>
										Сбросить выбор
									</Button>
									<Button size='sm' prefix={<IconPlus />}>
										Добавить
									</Button>
								</Flex>
							</Flex>
						)}
					/>
				</Flex>
			</Specimen>
			<div className={styles.grid2}>
				<Specimen title='DescriptionList: stacked + columns' hint='Параметры конфигурации в read-only виде.'>
					<DescriptionList
						columns={2}
						items={[
							{
								label: 'Метод',
								value: 'GET'
							},
							{
								label: 'Таймаут',
								value: '10 сек.'
							},
							{
								label: 'Редиректы',
								value: 'Разрешены'
							},
							{
								label: 'TLS',
								value: <Badge
									position='standalone'
									tone='success'
									label='verified' />
							},
						]}
					/>
				</Specimen>
				<Specimen title='DescriptionList: inline + компоненты'>
					<DescriptionList
						layout='inline'
						items={[
							{
								label: 'Владелец',
								value: (
									<Flex
										align='center'
										width='auto'
										gap='sm'
									>
										<Avatar name='Anna Petrova' size='xs' />
										<Text size='sm'>
											Anna Petrova
										</Text>
									</Flex>
								)
							},
							{
								label: 'Состояние',
								value: <StatusBadge status='up' />
							},
							{
								label: 'Обновлено',
								value: formatLocalDate(FIXTURE_DATE)
							},
						]}
					/>
				</Specimen>
			</div>
		</DemoSection>
	);
}

function NavigationSection() {
	const [sidebarId, setSidebarId] = useState('monitors');
	const [headerTab, setHeaderTab] = useState('general');
	const [pillTab, setPillTab] = useState('active');
	const sidebarItems = (
		<>
			<Sidebar.Item value='dashboard' icon={<IconHome />}>
				Дашборд
			</Sidebar.Item>
			<Sidebar.Item
				value='monitors'
				icon={<IconGraphLine />}
				badge={5}>
				Мониторы
			</Sidebar.Item>
			<Sidebar.Item
				value='workflows'
				icon={<IconNetwork3 />}
				badgeDot>
				Сценарии
			</Sidebar.Item>
			<Sidebar.Item value='activity' icon={<IconList />}>
				Журнал событий
			</Sidebar.Item>
		</>
	);

	return (
		<DemoSection
			id='navigation'
			index='06'
			title='Навигация и структурные шапки'
			description='Header + Tabs, Sidebar со всеми слотами, line/pill/vertical Tabs и их связь с содержимым.'
		>
			<Specimen title='Header.Title + Subtitle + Tabs' hint='Реальный паттерн модальных настроек и страниц разделов.'>
				<Tabs.Root value={headerTab} onChangeValue={setHeaderTab}>
					<Header>
						<Header.Title level={2}>
							Настройки мониторинга
						</Header.Title>
						<Header.Subtitle>
							Общие параметры, уведомления и доступ.
						</Header.Subtitle>
						<Header.Tabs
							items={[
								{
									value: 'general',
									label: 'Общие'
								},
								{
									value: 'notifications',
									label: 'Уведомления',
									badge: 3
								},
								{
									value: 'access',
									label: 'Доступ',
									badgeDot: true
								},
								{
									value: 'disabled',
									label: 'Недоступно',
									disabled: true
								},
							]}
						/>
					</Header>
					<Tabs.Panel value='general'>
						<Alert  size='sm'>
							Общие настройки: название, URL и расписание.
						</Alert>
					</Tabs.Panel>
					<Tabs.Panel value='notifications'>
						<Alert tone='success' size='sm'>
							Каналы доставки и пороги уведомлений.
						</Alert>
					</Tabs.Panel>
					<Tabs.Panel value='access'>
						<Text size='sm'>
							Роли и права команды.
						</Text>
					</Tabs.Panel>
				</Tabs.Root>
			</Specimen>
			<Specimen title='Sidebar: полный и collapsed' hint='Header / Title / Content / Group / GroupLabel / Item / Footer; badges и tooltips в узком режиме.'>
				<div className={styles.sidebarGrid}>
					<div className={styles.sidebarFrame}>
						<Sidebar
							value={sidebarId}
							onChangeValue={setSidebarId}
							mobileDrawer={false}
							aria-label='Основная навигация'
						>
							<Sidebar.Header>
								<Sidebar.Title>
									UPTIK
								</Sidebar.Title>
							</Sidebar.Header>
							<Sidebar.Content>
								<Sidebar.Group>
									<Sidebar.GroupLabel>
										Мониторинг
									</Sidebar.GroupLabel>
									{sidebarItems}
								</Sidebar.Group>
								<Sidebar.Group>
									<Sidebar.GroupLabel>
										Конфигурация
									</Sidebar.GroupLabel>
									<Sidebar.Item value='secrets' icon={<IconLock />}>
										Секреты
									</Sidebar.Item>
									<Sidebar.Item value='settings' icon={<IconGear />}>
										Настройки
									</Sidebar.Item>
								</Sidebar.Group>
							</Sidebar.Content>
							<Sidebar.Footer>
								<Text size='xs' color='muted'>
									{`Активно: ${sidebarId}`}
								</Text>
							</Sidebar.Footer>
						</Sidebar>
					</div>
					<div className={styles.sidebarFrame}>
						<Sidebar
							defaultValue='monitors'
							defaultCollapsed
							mobileDrawer={false}
							aria-label='Свёрнутая навигация'
						>
							<Sidebar.Header>
								<Sidebar.Title>
									U
								</Sidebar.Title>
							</Sidebar.Header>
							<Sidebar.Content>
								<Sidebar.Group>
									{sidebarItems}
								</Sidebar.Group>
							</Sidebar.Content>
							<Sidebar.Footer>
								<Avatar
									name='Alex Ivanov'
									size='sm'
									status='online' />
							</Sidebar.Footer>
						</Sidebar>
					</div>
				</div>
			</Specimen>
			<div className={styles.grid2}>
				<Specimen title='Tabs: pill + badges'>
					<Tabs.Root value={pillTab} onChangeValue={setPillTab}>
						<Tabs
							variant='pill'
							items={[
								{
									value: 'active',
									label: 'Активные',
									badge: 12
								},
								{
									value: 'paused',
									label: 'На паузе',
									badge: 2
								},
								{
									value: 'archive',
									label: 'Архив'
								},
							]}
						/>
						<Tabs.Panel value='active'>
							<Flex direction='column' gap='sm'>
								<StatusBadge status='up' />
								<Text size='sm'>
									12 активных проверок.
								</Text>
							</Flex>
						</Tabs.Panel>
						<Tabs.Panel value='paused'>
							<StatusBadge status='maintenance' />
						</Tabs.Panel>
						<Tabs.Panel value='archive'>
							<EmptyState size='sm' title='Архив пуст' />
						</Tabs.Panel>
					</Tabs.Root>
				</Specimen>
				<Specimen title='Tabs: vertical + line'>
					<div className={styles.verticalTabs}>
						<Tabs.Root defaultValue='request'>
							<Tabs
								orientation='vertical'
								items={[
									{
										value: 'request',
										label: 'Запрос'
									},
									{
										value: 'assertions',
										label: 'Проверки'
									},
									{
										value: 'alerts',
										label: 'Алерты'
									},
								]}
							/>
							<Tabs.Panel value='request'>
								<Text size='sm'>
									Метод, URL, заголовки и тело.
								</Text>
							</Tabs.Panel>
							<Tabs.Panel value='assertions'>
								<Text size='sm'>
									Status code, JSONPath и regex.
								</Text>
							</Tabs.Panel>
							<Tabs.Panel value='alerts'>
								<Text size='sm'>
									Пороги и каналы доставки.
								</Text>
							</Tabs.Panel>
						</Tabs.Root>
					</div>
				</Specimen>
			</div>
		</DemoSection>
	);
}

function DatesSection() {
	const [date, setDate] = useState(FIXTURE_DATE);
	const [range, setRange] = useState<DateRangeValue>({
		start: FIXTURE_DATE,
		end: addToDate(FIXTURE_DATE, 4, 'day'),
	});
	const [time, setTime] = useState('09:30');
	const [wheelTime, setWheelTime] = useState<TimeValue>({
		hours: 9,
		minutes: 30,
	});
	const timezone = getBrowserTimezone();
	const zoned = getZonedParts(FIXTURE_DATE, timezone);
	const parsed = parseLocalDate('2026-09-08');
	const calendarChrome = (
		<Calendar.Root>
			<Calendar.Header>
				<Calendar.Nav direction='prev' />
				<Calendar.Title />
				<Calendar.Nav direction='next' />
			</Calendar.Header>
			<Calendar.Body />
		</Calendar.Root>
	);

	return (
		<DemoSection
			id='dates'
			index='07'
			title='Календарь, время и утилиты дат'
			description='Calendar compound single/range, TimeField, WheelTimePicker и реальные format/parse/timezone/duration хелперы из рейтинга.'
		>
			<div className={styles.grid2}>
				<Specimen title='Calendar: single' hint={`Выбрано: ${formatLocalDate(date)}`}>
					<Calendar.Provider value={date} onChangeValue={(next) => { if (next instanceof Date) setDate(next); }}>
						{calendarChrome}
					</Calendar.Provider>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Badge
							position='standalone'
							tone='info'
							label={formatLocalDate(date)} />
						<Badge
							position='standalone'
							tone='neutral'
							label={`+1 месяц: ${formatLocalDate(addToDate(date, 1, 'month'))}`}
						/>
					</Flex>
				</Specimen>
				<Specimen title='Calendar: range' hint={`${range.start ? formatLocalDate(range.start) : '—'} → ${range.end ? formatLocalDate(range.end) : '—'}`}>
					<Calendar.Provider
						selectionMode='range'
						value={range}
						onChangeValue={(next) => { if (!(next instanceof Date)) setRange(next); }}
					>
						{calendarChrome}
					</Calendar.Provider>
				</Specimen>
			</div>
			<div className={styles.grid2}>
				<Specimen title='TimeField + WheelTimePicker' hint='Маска HH:MM, loop, compact и minuteStep=5.'>
					<div className={styles.timeLayout}>
						<Flex direction='column' gap='md'>
							{CONTROL_SIZES.map((size) => (<TimeField
								key={size}
								label={`Время · ${size}`}
								size={size}
								value={time}
								onChangeValue={setTime}
								loop
								compact
								minuteStep={5}
								width='full'
							/>))}
							<Text size='sm' color='secondary'>
								{`Текущее значение: ${time}`}
							</Text>
						</Flex>
						<WheelTimePicker
							value={wheelTime}
							onChangeValue={setWheelTime}
							loop
							compact
							minuteStep={5}
							aria-label='Время в барабанном пикере'
						/>
					</div>
				</Specimen>
				<Specimen title='Утилиты: локальная дата, неделя и длительность' hint='Значения вычислены на стабильной фикстуре 2026-09-08 12:30.'>
					<DescriptionList
						layout='inline'
						items={[
							{
								label: 'formatLocalDate',
								value: formatLocalDate(FIXTURE_DATE)
							},
							{
								label: 'parseLocalDate',
								value: parsed ? formatLocalDate(parsed) : 'null'
							},
							{
								label: 'addToDate(+1 week)',
								value: formatLocalDate(addToDate(FIXTURE_DATE, 1, 'week'))
							},
							{
								label: 'getWeekStart',
								value: formatLocalDate(getWeekStart(FIXTURE_DATE))
							},
							{
								label: 'getWeekDays',
								value: getWeekDays(FIXTURE_DATE).map(formatLocalDate).join(' · ')
							},
							{
								label: 'getBrowserTimezone',
								value: timezone
							},
							{
								label: 'getZonedParts',
								value: zoned ? `${zoned.year}-${zoned.month}-${zoned.day} ${zoned.hour}:${zoned.minute}` : 'null'
							},
							{
								label: 'DAY_SECONDS',
								value: DAY_SECONDS
							},
							{
								label: 'secondsToUnit',
								value: `${secondsToUnit(5400, 'hour')} ч.`
							},
							{
								label: 'unitToSeconds',
								value: `${unitToSeconds(2, 'day')} сек.`
							},
							{
								label: 'clamp(140, 0, 100)',
								value: clamp(140, 0, 100)
							},
						]}
					/>
				</Specimen>
			</div>
		</DemoSection>
	);
}

function FilesSection() {
	const {notify: toast} = useNotify();
	const [files, setFiles] = useState<FileListItemProps[]>([
		{
			id: 'spec',
			name: 'monitoring-spec.pdf',
			size: 248_000,
			status: 'done'
		},
		{
			id: 'cover',
			name: 'dashboard-cover.png',
			size: 84_000,
			status: 'uploading',
			progress: 62,
			previewUrl: demoThumb(1)
		},
		{
			id: 'log',
			name: 'failed-import.csv',
			size: 12_000,
			status: 'error',
			error: 'Ошибка сети'
		},
		{
			id: 'notes',
			name: 'notes.txt',
			size: 2_400,
			status: 'idle'
		},
	]);
	const [cropOpen, setCropOpen] = useState(false);
	const [cropShape, setCropShape] = useState<'circle' | 'square'>('circle');
	const [cropped, setCropped] = useState('');
	const [lightboxOpen, setLightboxOpen] = useState(false);
	const [lightboxIndex, setLightboxIndex] = useState(0);
	const removeFile = (id: string) => setFiles((current) => current.filter((file) => file.id !== id));
	const retryFile = (id: string) => setFiles((current) => current.map((file) => file.id === id ? {
		...file,
		status: 'uploading',
		progress: 12,
		error: undefined
	} : file));
	const addFiles = (list: FileList) => {
		const additions = Array.from(list).map((file, index): FileListItemProps => ({
			id: `${file.name}-${file.lastModified}-${index}`,
			name: file.name,
			size: file.size,
			status: 'done'
		}));
		setFiles((current) => [...current, ...additions]);
		toast.success('Файлы добавлены', `Количество: ${additions.length}`);
	};
	return (
		<DemoSection
			id='files'
			index='08'
			title='Файлы, вложения и изображения'
			description='UploadZone + FileList + Attachment, ImageCrop и ImageLightbox: реальные статусы, действия, превью и обе формы обрезки.'
		>
			<div className={styles.grid2}>
				<Specimen title='UploadZone: default и accept' hint='Нативный input получает accept; выбранные файлы добавляются в FileList ниже.'>
					<Flex direction='column' gap='md'>
						<UploadZone accept='image/*,.pdf,.txt,.csv' onChangeValue={addFiles} />
						<UploadZone
							accept='image/*'
							multiple={false}
							onChangeValue={addFiles}
						>
							{(open) => (<Button
								tone='neutral'
								appearance='outline'
								prefix={<IconPlus />}
								onClick={open}
							>
								Выбрать одно изображение
							</Button>)}
						</UploadZone>
						<UploadZone disabled>
							Недоступная зона загрузки
						</UploadZone>
					</Flex>
				</Specimen>
				<Specimen title='Attachment: размеры, статусы и preview'>
					<Flex direction='column' gap='sm'>
						<Attachment
							size='xs'
							status='done'
							media={<IconDocument />}
							title='short-note.txt'
							description='2 KB'
						/>
						<Attachment
							size='sm'
							status='uploading'
							media={<IconDocument />}
							title='uploading.pdf'
							description='64%'
							actions={(
								<ButtonIcon
									size='sm'
									tone='neutral'
									appearance='ghost'
									icon={<IconCross />}
									aria-label='Отменить загрузку'
								/>
							)}
						/>
						<Attachment
							size='md'
							status='error'
							media={<IconDocument />}
							title='error.csv'
							description='Не удалось загрузить'
							actions={(
								<Button
									size='sm'
									tone='neutral'
									appearance='ghost'>
									Повторить
								</Button>
							)}
						/>
						<div className={styles.attachmentPreview}>
							<Attachment
								variant='preview'
								status='done'
								media={<img src={demoImage(2)} alt='Лесная тропа' />}
								title='forest.jpg'
								description='1,2 MB'
								actions={(
									<ButtonIcon
										tone='neutral'
										appearance='outline'
										size='sm'
										icon={<IconTrash />}
										aria-label='Удалить изображение'
									/>
								)}
							/>
						</div>
					</Flex>
				</Specimen>
			</div>
			<Specimen title='FileList.Item: compound + действия' hint='done / uploading / error / idle. Крестик удаляет строку, retry меняет статус.'>
				<FileList.Root>
					{files.map((file) => (<FileList.Item
						key={file.id}
						{...file}
						onRemove={removeFile}
						onRetry={retryFile}
					/>))}
				</FileList.Root>
				{files.length === 0 ? (
					<EmptyState
						size='sm'
						title='Файлы удалены'
						action={(
							<Button size='sm' onClick={() => window.location.reload()}>
								Перезагрузить пример
							</Button>
						)}
					/>
				) : null}
			</Specimen>
			<div className={styles.grid2}>
				<Specimen title='Upload → ImageCrop → Avatar' hint='Откройте круглую или квадратную обрезку демо-фото; результат появится рядом.'>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button onClick={() => { setCropShape('circle'); setCropOpen(true); }}>
							Circle crop
						</Button>
						<Button
							tone='neutral'
							appearance='outline'
							onClick={() => { setCropShape('square'); setCropOpen(true); }}>
							Square crop
						</Button>
						{cropped ? (
							<Avatar
								src={cropped}
								size={64}
								name='Результат обрезки' />
						) : (
							<Avatar name='Preview' size={64} />
						)}
					</Flex>
					<ImageCrop
						open={cropOpen}
						src={demoImage(1)}
						shape={cropShape}
						title={cropShape === 'circle' ? 'Фото профиля' : 'Обложка'}
						onOpenChange={setCropOpen}
						onCrop={(result) => setCropped(result.dataUrl)}
					/>
				</Specimen>
				<Specimen title='Thumbnails → ImageLightbox' hint='Клик по превью открывает нужный индекс; стрелки переключают фото.'>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						{GALLERY_IMAGES.map((image, index) => (
							<button
								key={image.src}
								type='button'
								className={styles.thumbnail}
								onClick={() => { setLightboxIndex(index); setLightboxOpen(true); }}
								aria-label={`Открыть: ${image.alt}`}
							>
								<img
									src={image.thumbnail}
									alt={image.alt}
									width={120}
									height={90}
								/>
							</button>
						))}
					</Flex>
					<ImageLightbox
						open={lightboxOpen}
						images={GALLERY_IMAGES}
						index={lightboxIndex}
						onIndexChange={setLightboxIndex}
						onOpenChange={setLightboxOpen}
					/>
				</Specimen>
			</div>
		</DemoSection>
	);
}

const VIRTUAL_ITEMS = Array.from({length: 120}, (_, index) => ({
	id: `event-${index + 1}`,
	title: `Проверка #${index + 1}`,
	status: index % 11 === 0 ? 'down' as const : 'up' as const,
	latency: 70 + (index * 37) % 420,
}));

function ListsSection() {
	const {notify: toast} = useNotify();
	const [sortableItems, setSortableItems] = useState([
		{
			id: 'http',
			title: 'HTTP-проверка',
			enabled: true
		},
		{
			id: 'json',
			title: 'JSON assertion',
			enabled: true
		},
		{
			id: 'notify',
			title: 'Отправка уведомления',
			enabled: false
		},
	]);
	const [listboxValue, setListboxValue] = useState(['http']);
	const [multipleValue, setMultipleValue] = useState(['email', 'slack']);
	const [range, setRange] = useState('—');
	const [swiped, setSwiped] = useState('Свайп ещё не выполнен');
	return (
		<DemoSection
			id='lists'
			index='09'
			title='Строки, списки и раскрывающиеся секции'
			description='Item, Listbox, Accordion, SortableList, VirtualList и SwipeToAction — с вложенными Badge, Avatar, Switch и действиями.'
		>
			<div className={styles.grid2}>
				<Specimen title='Item: media / body / actions' hint='ghost / outlined, независимые действия и перенос длинного содержимого.'>
					<Flex direction='column' gap='sm'>
						<Item
							appearance='outline'
							media={(
								<Avatar
									name='Anna Petrova'
									size='sm'
									status='online'
								/>
							)}
							mediaVariant='avatar'
							title='Anna Petrova'
							description='Владелец · ответственная за Production API'
							actions={(
								<Flex
									align='center'
									gap='xs'
									width='auto'
								>
									<ButtonIcon
										size='sm'
										tone='neutral'
										appearance='ghost'
										icon={<IconUser />}
										aria-label='Открыть профиль Anna'
										onClick={() => toast.info('Item', 'Открыт профиль Anna')}
									/>
									<Badge label={3}>
										<ButtonIcon
											size='sm'
											tone='neutral'
											appearance='ghost'
											icon={<IconBell />}
											aria-label='Уведомления Anna'
											onClick={() => toast.info('Уведомления Anna', 'Открыт список уведомлений')}
										/>
									</Badge>
								</Flex>
							)}
						/>
						<Item
							
							media={<IconCheckmark />}
							title='Проверка завершена'
							description='HTTP 200 · 124 мс · только что'
							actions={(
								<Badge
									position='standalone'
									size='sm'
									tone='success'
									label='done'
								/>
							)}
						/>
						<Item
							wrap
							appearance='outline'
							media={<IconDocument />}
							title='Очень длинное название сущности для проверки переноса'
							description='wrap=true позволяет тексту занять несколько строк и не ломает действия.'
							actions={(
								<Button
									size='sm'
									tone='neutral'
									appearance='outline'>
									Открыть
								</Button>
							)}
						/>
					</Flex>
				</Specimen>
				<Specimen title='Accordion: flush и bordered' hint='Compound items, эксклюзивный и multiple режимы.'>
					<Flex direction='column' gap='md'>
						<Accordion defaultOpenIds={['request']}>
							<Accordion.Item value='request' title='1. HTTP-запрос'>
								<Text size='sm'>
									GET https://api.example.com/health
								</Text>
							</Accordion.Item>
							<Accordion.Item value='assertion' title='2. Проверка ответа'>
								<Text size='sm'>
									status === 200 и JSON содержит status=ok.
								</Text>
							</Accordion.Item>
							<Accordion.Item
								value='disabled'
								title='Недоступный шаг'
								disabled
							>
								<Text>
									Не монтируется в tab-order.
								</Text>
							</Accordion.Item>
						</Accordion>
						<Accordion
							variant='bordered'
							multiple
							defaultOpenIds={['email', 'slack']}
						>
							<Accordion.Item value='email' title='Email'>
								<Text size='sm'>
									ops@example.com
								</Text>
							</Accordion.Item>
							<Accordion.Item value='slack' title='Slack'>
								<Text size='sm'>
									#alerts-production
								</Text>
							</Accordion.Item>
						</Accordion>
					</Flex>
				</Specimen>
			</div>

			<div className={styles.grid2}>
				<Specimen title='Listbox: single + groups' hint='Roving focus, disabled option, separator и кастомное содержимое.'>
					<Listbox<InspectionOption>
						aria-label='Тип проверки'
						value={listboxValue}
						onSelect={(value) => setListboxValue([value])}
						groups={[
							{
								id: 'network',
								label: 'Сеть'
							},
							{
								id: 'system',
								label: 'Система'
							}
						]}
						options={[
							{
								value: 'http',
								label: 'HTTP / HTTPS',
								groupId: 'network',
								description: 'Статус, текст и JSON'
							},
							{
								value: 'tcp',
								label: 'TCP-порт',
								groupId: 'network',
								description: 'Доступность сокета'
							},
							{
								type: 'separator',
								groupId: 'network'
							},
							{
								value: 'ssh',
								label: 'SSH',
								groupId: 'system',
								description: 'Удалённая команда'
							},
							{
								value: 'icmp',
								label: 'ICMP',
								groupId: 'system',
								disabled: true
							},
						]}
						customRenderOption={(option) => (<Flex direction='column' gap='xs'>
							<Text size='sm'>
								{option.label}
							</Text>
							{'description' in option ? <Text size='xs' color='muted'>
								{String(option.description)}
							</Text> : null}
						</Flex>)}
						multiline
					/>
					<Text size='xs' color='muted'>
						{`Выбрано: ${listboxValue.join(', ')}`}
					</Text>
				</Specimen>
				<Specimen title='Listbox: multiple + showCheck'>
					<Listbox
						aria-label='Каналы'
						multiple
						showCheck
						value={multipleValue}
						onSelect={(value) => setMultipleValue((current) => (
							current.includes(value)
								? current.filter((item) => item !== value)
								: [...current, value]
						))}
						options={CHANNEL_OPTIONS}
					/>
					<ChipGroup gap='sm'>
						{multipleValue.map((value) => (
							<Chip
								key={value}
								size='sm'
								tone='info'
								onRemove={() => setMultipleValue((current) => current.filter((item) => item !== value))}
							>
								{value}
							</Chip>
						))}
					</ChipGroup>
				</Specimen>
			</div>

			<Specimen title='SortableList + интерактивный контент' hint='handleOnly, кнопки ↑/↓ и клавиатурное переставление; Switch остаётся кликабельным.'>
				<SortableList
					items={sortableItems}
					onOrderChange={setSortableItems}
					handleOnly
					showMoveButtons
					renderItem={(item) => (
						<Flex justify='between' align='center'>
							<Flex
								align='center'
								width='auto'
								gap='sm'
							>
								<IconClipboard />
								<Text size='sm'>
									{item.title}
								</Text>
							</Flex>
							<Switch
								aria-label={`${item.title}: включить`}
								checked={item.enabled}
								onChangeValue={(enabled) => setSortableItems((current) => current.map(
									(entry) => entry.id === item.id ? {
										...entry,
										enabled
									} : entry,
								))}
							/>
						</Flex>
					)}
				/>
			</Specimen>

			<div className={styles.grid2}>
				<Specimen title='VirtualList: 120 событий' hint={`Видимый диапазон: ${range}. Высота scrollport ограничена.`}>
					<div className={styles.virtualFrame}>
						<VirtualList
							items={VIRTUAL_ITEMS}
							height='100%'
							estimateSize={58}
							gap={4}
							getItemKey={(item) => item.id}
							onRangeChange={(next) => setRange(`${next.start + 1}–${next.end + 1} из ${next.count}`)}
							renderItem={({item}) => (<Item
								size='sm'
								
								media={<IconGraphLine />}
								title={item.title}
								description={`${item.latency} мс`}
								actions={<StatusBadge status={item.status} />}
							/>)}
						/>
					</div>
				</Specimen>
				<Specimen title='SwipeToAction + Item' hint='Touch: свайп вправо — прочитано, влево — удалить. На desktop доступны обычные действия.'>
					<SwipeToAction
						leftActions={[
							{
								id: 'read',
								label: 'Прочитано',
								icon: <IconToDo />,
								bg: 'var(--altum-color-status-success)',
								onClick: () => { setSwiped('Отмечено прочитанным'); toast.success('Готово'); }
							}
						]}
						rightActions={[
							{
								id: 'delete',
								label: 'Удалить',
								icon: <IconTrash />,
								bg: 'var(--altum-color-status-error)',
								swipeToTrigger: true,
								onClick: () => { setSwiped('Действие удаления вызвано'); toast.warning('Демо удаления'); }
							}
						]}
					>
						<Item
							appearance='outline'
							media={<IconBell />}
							title='Production API снова доступен'
							description='Инцидент закрыт · 12:30'
							actions={(
								<ButtonIcon
									size='sm'
									tone='neutral'
									appearance='ghost'
									icon={<IconDots3 />}
									aria-label='Действия уведомления'
								/>
							)}
						/>
					</SwipeToAction>
					<Alert  size='sm'>
						{swiped}
					</Alert>
				</Specimen>
			</div>
		</DemoSection>
	);
}

type SheetFixture = 'start' | 'end' | 'top' | 'bottom';

function OverlaysSection() {
	const {notify: toast} = useNotify();
	const [modalOpen, setModalOpen] = useState(false);
	const [modalSize, setModalSize] = useState<'sm' | 'md' | 'lg'>('md');
	const [modalName, setModalName] = useState('Production API');
	const modalInputRef = useRef<HTMLInputElement>(null);
	const [sheetFixture, setSheetFixture] = useState<SheetFixture | null>(null);
	const [confirmOpen, setConfirmOpen] = useState(false);
	const [confirmDanger, setConfirmDanger] = useState(true);
	const [confirmLoading, setConfirmLoading] = useState(false);
	const [confirmError, setConfirmError] = useState(false);
	const confirmPendingRef = useRef(false);
	const confirmErrorRef = useRef<HTMLDivElement>(null);
	const [popoverOpen, setPopoverOpen] = useState(false);
	const [dropdownOpen, setDropdownOpen] = useState(false);
	const [dropdownValue, setDropdownValue] = useState('60');
	const [paletteOpen, setPaletteOpen] = useState(false);
	const [lastCommand, setLastCommand] = useState('—');

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (!matchesKeyboardShortcut(event, SHORTCUT)) return;
			event.preventDefault();
			setPaletteOpen(true);
		};
		document.addEventListener('keydown', onKeyDown);
		return () => document.removeEventListener('keydown', onKeyDown);
	}, []);

	const openConfirm = (danger: boolean) => {
		confirmPendingRef.current = false;
		setConfirmDanger(danger);
		setConfirmLoading(false);
		setConfirmError(false);
		setConfirmOpen(true);
	};
	const startConfirm = () => {
		if (confirmPendingRef.current) return;
		confirmPendingRef.current = true;
		setConfirmError(false);
		setConfirmLoading(true);
	};
	const resolveConfirm = () => {
		if (!confirmPendingRef.current) return;
		confirmPendingRef.current = false;
		setConfirmLoading(false);
		setConfirmOpen(false);
		toast.success(confirmDanger ? 'Демо удаления завершено' : 'Изменения сохранены');
	};
	const rejectConfirm = () => {
		if (!confirmPendingRef.current) return;
		confirmPendingRef.current = false;
		setConfirmLoading(false);
		setConfirmError(true);
	};
	useEffect(() => {
		if (confirmOpen && confirmError) confirmErrorRef.current?.focus({preventScroll: true});
	}, [confirmError, confirmOpen]);
	const sheetMode = sheetFixture === 'top' || sheetFixture === 'bottom' ? 'sheet' : 'sidebar';
	const sheetDirection = sheetFixture === 'start' || sheetFixture === 'top' ? 'start' : 'end';

	return (
		<DemoSection
			id='overlays'
			index='10'
			title='Оверлеи и обратная связь'
			description='Modal, Sheet, ConfirmDialog, Dropdown, Menu, Popover, CommandPalette и Notification — управляемые состояния и составное содержимое.'
		>
			<div className={styles.grid3}>
				<Specimen title='Modal: sm / md / lg' hint='Header.Title + Subtitle, Body с формой, Footer с Flex и initialFocusRef.'>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						{(['sm', 'md', 'lg'] as const).map((size) => (<Button
							key={size}
							tone={size === 'md' ? 'brand' : 'neutral'}
							appearance={size === 'md' ? 'solid' : 'outline'}
							onClick={() => { setModalSize(size); setModalOpen(true); }}
						>
							Modal
							{' '}
							{size}
						</Button>))}
					</Flex>
				</Specimen>
				<Specimen title='Sheet: направления и режимы' hint='sidebar start/end и sheet top/bottom; showHandle у нижних панелей.'>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button
							tone='neutral'
							appearance='outline'
							onClick={() => setSheetFixture('start')}>
							Sidebar start
						</Button>
						<Button
							tone='neutral'
							appearance='outline'
							onClick={() => setSheetFixture('end')}>
							Sidebar end
						</Button>
						<Button
							tone='neutral'
							appearance='outline'
							onClick={() => setSheetFixture('top')}>
							Sheet top
						</Button>
						<Button
							tone='neutral'
							appearance='outline'
							onClick={() => setSheetFixture('bottom')}>
							Sheet bottom
						</Button>
					</Flex>
				</Specimen>
				<Specimen title='ConfirmDialog' hint='default / danger, secondary action и ручные success / server error во время loading; после ошибки подтверждение повторяет операцию.'>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button
							tone='neutral'
							appearance='outline'
							onClick={() => openConfirm(false)}>
							Подтвердить сохранение
						</Button>
						<Button
							tone='danger'
							appearance='soft'
							prefix={<IconTrash />}
							onClick={() => openConfirm(true)}
						>
							Удалить монитор
						</Button>
					</Flex>
				</Specimen>
			</div>

			<Specimen title='Tooltip + Dropdown / Popover / Menu' hint='Физический span разделяет anchor-name; Tooltip отключается, пока открыта панель.'>
				<Flex
					align='center'
					width='auto'
					gap='md'
				>
					<Tooltip content='Интервал проверки' disabled={dropdownOpen}>
						{(props, ref) => (
							<span
								{...props}
								ref={ref}
								className={styles.tooltipAnchor}
							>
								<Dropdown
									onOpenChange={setDropdownOpen}
									popupRole='listbox'
									mobileTitle='Интервал'
									trigger={(props, ref) => (<Button
										{...props}
										rootRef={ref}
										tone='neutral'
										appearance='outline'
										postfix={<IconClock />}
									>
										{dropdownValue}
										{' '}
										сек.
									</Button>)}
								>
									<Listbox
										aria-label='Интервал проверки'
										value={[dropdownValue]}
										onSelect={(value) => setDropdownValue(value)}
										options={[
											'15',
											'30',
											'60',
											'300'
										].map((value) => ({
											value,
											label: `${value} секунд`
										}))}
									/>
								</Dropdown>
							</span>
						)}
					</Tooltip>
					<Tooltip content='Быстрые действия' disabled={popoverOpen}>
						{(props, ref) => (
							<span
								{...props}
								ref={ref}
								className={styles.tooltipAnchor}
							>
								<Popover
									open={popoverOpen}
									onOpenChange={setPopoverOpen}
									align='start'
									trigger={(props, ref) => (<Button
										{...props}
										rootRef={ref}
										tone='brand'
										appearance='soft'
										postfix={<IconDots3 />}
									>
										Перенести уведомление
									</Button>)}
								>
									<Flex direction='column' gap='sm'>
										<Text size='sm' weight='semibold'>
											Отложить проверку
										</Text>
										{[15, 30, 60].map((minutes) => (<Button
											key={minutes}
											size='sm'
											tone='neutral'
											appearance='ghost'
											fullWidth
											onClick={() => { setPopoverOpen(false); toast.success('Напоминание отложено', `${minutes} минут`); }}
										>
											{`На ${minutes} минут`}
										</Button>))}
									</Flex>
								</Popover>
							</span>
						)}
					</Tooltip>
					<Menu
						trigger={(props, ref) => (
							<ButtonIcon
								{...props}
								rootRef={ref}
								tone='neutral'
								appearance='outline'
								icon={<IconDots3 />}
								aria-label='Меню монитора'
							/>
						)}
						items={[
							{
								id: 'open',
								label: 'Открыть',
								icon: <IconDocument />,
								onSelect: () => toast.info('Открыть')
							},
							{
								id: 'pause',
								label: 'Пауза',
								icon: <IconClock />,
								onSelect: () => toast.warning('Пауза')
							},
							{
								id: 'delete',
								label: 'Удалить',
								icon: <IconTrash />,
								onSelect: () => openConfirm(true)
							}
						]}
					/>
					<Menu
						trigger='context'
						items={[
							{
								id: 'copy',
								label: 'Копировать endpoint',
								onSelect: () => toast.success('Скопировано')
							},
							{
								id: 'test',
								label: 'Запустить проверку',
								onSelect: () => toast.info('Проверка запущена')
							}
						]}
					>
						<Card className={styles.contextCard}>
							<Card.Body>
								<Flex
									align='center'
									width='auto'
									gap='sm'
								>
									<IconNetwork3 />
									<Text size='sm'>
										ПКМ или Shift+F10: контекстное Menu
									</Text>
								</Flex>
							</Card.Body>
						</Card>
					</Menu>
				</Flex>
			</Specimen>

			<div className={styles.grid2}>
				<Specimen title='CommandPalette + shortcut' hint={`Последняя команда: ${lastCommand}. Нажмите ${formatKeyboardShortcut(SHORTCUT)}.`}>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button prefix={<IconSearch />} onClick={() => setPaletteOpen(true)}>
							Открыть палитру
						</Button>
						<KbdGroup>
							<Kbd>
								{formatKeyboardShortcut(SHORTCUT)}
							</Kbd>
						</KbdGroup>
						<Badge
							position='standalone'
							size='sm'
							tone='neutral'
							label={`aria: ${formatAriaKeyShortcuts(SHORTCUT)}`}
						/>
					</Flex>
				</Specimen>
				<Specimen title='NotificationProvider + useNotify + notify' hint='Все четыре варианта toast; императивный и контекстный вызовы.'>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button size='sm' onClick={() => toast.success('Сохранено', 'Изменения применены')}>
							Success
						</Button>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
							onClick={() => toast.info('Синхронизация', 'Данные обновлены')}
						>
							Info
						</Button>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
							onClick={() => notify.warning('Высокая задержка', '1240 мс')}
						>
							notify.warning
						</Button>
						<Button
							size='sm'
							tone='danger'
							appearance='soft'
							onClick={() => toast.error('Ошибка', 'Сервер недоступен')}
						>
							Error
						</Button>
					</Flex>
				</Specimen>
			</div>

			<Modal
				open={modalOpen}
				onOpenChange={setModalOpen}
				size={modalSize}
				initialFocusRef={modalInputRef}
			>
				<Modal.Header>
					<Modal.Header.Title>
						{`Редактор монитора · ${modalSize}`}
					</Modal.Header.Title>
					<Modal.Header.Subtitle>
						Modal + TextField + Select + Alert
					</Modal.Header.Subtitle>
				</Modal.Header>
				<Modal.Body>
					<Flex direction='column' gap='md'>
						<TextField
							inputRef={modalInputRef}
							label='Название'
							value={modalName}
							onChange={(event) => setModalName(event.target.value)}
							width='full'
						/>
						<Select
							label='Тип'
							options={SELECT_OPTIONS}
							value='http'
							width='full'
						/>
						<Alert  size='sm'>
							Фокус открывается на TextField, а не на кнопке закрытия.
						</Alert>
					</Flex>
				</Modal.Body>
				<Modal.Footer>
					<Flex justify='between' align='center'>
						<Text size='sm' color='muted'>
							Постоянно смонтирован при open=false
						</Text>
						<Flex
							align='center'
							gap='sm'
							width='auto'
						>
							<Button
								tone='neutral'
								appearance='outline'
								onClick={() => setModalOpen(false)}>
								Отмена
							</Button>
							<Button onClick={() => { setModalOpen(false); toast.success('Монитор сохранён', modalName); }}>
								Сохранить
							</Button>
						</Flex>
					</Flex>
				</Modal.Footer>
			</Modal>

			<Sheet
				open={sheetFixture !== null}
				onOpenChange={(open) => { if (!open) setSheetFixture(null); }}
				mode={sheetMode}
				direction={sheetDirection}
				showHandle={sheetFixture === 'bottom'}
				width={360}
			>
				<Sheet.Header showClose>
					<Flex direction='column' gap='xs'>
						<Title {...TYPE.modal}>
							Журнал запуска
						</Title>
						<Text {...TYPE.caption}>
							{`Sheet ${sheetFixture} · ${sheetMode}`}
						</Text>
					</Flex>
				</Sheet.Header>
				<Sheet.Body>
					<Flex direction='column' gap='sm'>
						<Alert tone='success' size='sm'>
							Последний запуск успешен
						</Alert>
						{VIRTUAL_ITEMS.slice(0, 8).map((item) => (<Item
							key={item.id}
							size='sm'
							appearance='outline'
							media={<IconGraphLine />}
							title={item.title}
							description={`${item.latency} мс`}
							actions={<StatusBadge status={item.status} />}
						/>))}
					</Flex>
				</Sheet.Body>
				<Sheet.Footer align='end'>
					<Button onClick={() => setSheetFixture(null)}>
						Закрыть панель
					</Button>
				</Sheet.Footer>
			</Sheet>

			<ConfirmDialog
				open={confirmOpen}
				onOpenChange={setConfirmOpen}
				status={confirmDanger ? 'danger' : 'default'}
				loading={confirmLoading}
				title={confirmDanger ? 'Удалить Production API?' : 'Сохранить изменения?'}
				aria-describedby='frequently-used-confirm-description'
				message={(
					<Flex direction='column' gap='sm'>
						<Text id='frequently-used-confirm-description'>
							{confirmDanger ? 'История проверок останется, но новые запросы прекратятся.' : 'Новые параметры будут применены к следующему запуску.'}
						</Text>
						{confirmLoading ? <Alert
							
							size='sm'
							title='Операция выполняется'
							actions={(
								<Flex
									align='center'
									gap='sm'
									width='auto'
								>
									<Button size='sm' onClick={resolveConfirm}>
										Завершить операцию успешно
									</Button>
									<Button
										size='sm'
										tone='neutral'
										appearance='outline'
										onClick={rejectConfirm}
									>
										Завершить ошибкой сервера
									</Button>
								</Flex>
							)}
						>
							Выберите результат без сети и таймеров. Действия диалога и dismiss
							заблокированы до завершения.
						</Alert> : null}
						{confirmError ? <Alert
							rootRef={confirmErrorRef}
							tabIndex={-1}
							tone='danger'
							size='sm'
							title='Ошибка сервера'
						>
							{`Действие не выполнено. Нажмите «${confirmDanger ? 'Удалить' : 'Сохранить'}» ещё раз для повтора.`}
						</Alert> : null}
					</Flex>
				)}
				confirmLabel={confirmDanger ? 'Удалить' : 'Сохранить'}
				secondaryAction={confirmDanger ? undefined : {
					label: 'Сохранить черновик',
					tone: 'neutral',
					appearance: 'ghost',
					onClick: () => toast.info('Черновик сохранён')
				}}
				onConfirm={startConfirm}
			/>

			<CommandPalette
				open={paletteOpen}
				onOpenChange={setPaletteOpen}
				groups={[
					{
						id: 'navigation',
						label: 'Навигация'
					},
					{
						id: 'actions',
						label: 'Действия'
					}
				]}
				items={[
					{
						id: 'forms',
						groupId: 'navigation',
						label: 'Перейти к формам',
						onSelect: () => { setLastCommand('Формы'); document.getElementById('forms')?.scrollIntoView(); }
					},
					{
						id: 'data',
						groupId: 'navigation',
						label: 'Перейти к таблице',
						onSelect: () => { setLastCommand('Таблица'); document.getElementById('data')?.scrollIntoView(); }
					},
					{
						id: 'notify',
						groupId: 'actions',
						label: 'Показать успешный toast',
						onSelect: () => { setLastCommand('Toast'); toast.success('Команда выполнена'); }
					},
					{
						id: 'modal',
						groupId: 'actions',
						label: 'Открыть Modal',
						onSelect: () => { setLastCommand('Modal'); queueMicrotask(() => setModalOpen(true)); }
					},
				]}
				footer={(
					<Text size='xs' color='muted'>
						Enter — выбрать · Esc — закрыть
					</Text>
				)}
			/>
		</DemoSection>
	);
}

function LocalizedPreview({locale}: {locale: 'ru' | 'en'}) {
	const current = useLocale();
	return (
		<LocaleProvider locale={locale}>
			<LocalizedPreviewContent localeLabel={current.locale} />
		</LocaleProvider>
	);
}

function LocalizedPreviewContent({localeLabel}: {localeLabel: string}) {
	const {locale, t} = useLocale();
	return (
		<Flex direction='column' gap='sm'>
			<Flex
				align='center'
				width='auto'
				gap='sm'
			>
				<Badge
					position='standalone'
					tone='info'
					label={locale}
				/>
				<Text size='sm'>
					{`useLocale: ${localeLabel} → ${locale}`}
				</Text>
			</Flex>
			<Text size='sm'>
				{'t("common.close"): '}
				<Text weight='semibold'>
					{t('common.close')}
				</Text>
			</Text>
			<UploadZone multiple={false} />
		</Flex>
	);
}

function SystemSection() {
	const isMobile = useIsMobile();
	const compactViewport = useMediaQuery('(max-width: 1100px)');
	const reducedMotion = usePrefersReducedMotion();
	const [outsideOpen, setOutsideOpen] = useState(false);
	const outsideRef = useRef<HTMLDivElement>(null);
	const stickyViewportRef = useRef<HTMLDivElement>(null);
	const stickyHeaderRef = useRef<HTMLDivElement>(null);
	const stickyScrolled = useStickyChrome(stickyHeaderRef, {
		scrollRef: stickyViewportRef,
		offset: 4,
		progress: {
			cssVar: '--frequent-scroll-progress',
			rangePx: 120,
			easing: 'smoothstep'
		},
	});
	useOutsideClick(outsideRef, () => setOutsideOpen(false), {enabled: outsideOpen});
	return (
		<DemoSection
			id='system'
			index='11'
			title='Провайдеры, локализация и технические хуки'
			description='ThemeProvider, LocaleProvider, translate/useLocale, media hooks, useStickyChrome, useOutsideClick, cn и доступность.'
		>
			<div className={styles.grid2}>
				<Specimen title='ThemeProvider + LocaleProvider' hint='Вложенные light/dark поверхности и встроенные ru/en словари не меняют глобальную тему Storybook.'>
					<div className={styles.grid2}>
						<ThemeProvider theme='light' className={styles.themePreview}>
							<LocalizedPreview locale='ru' />
						</ThemeProvider>
						<ThemeProvider theme='dark' className={styles.themePreview}>
							<LocalizedPreview locale='en' />
						</ThemeProvider>
					</div>
					<Separator />
					<Text size='sm'>
						{`translate(ru): ${translate(ru, 'common.close')} · translate(en): ${translate(en, 'common.close')}`}
					</Text>
					<Text size='sm'>
						{`Интерполяция: ${translate({demo: {saved: 'Сохранено: {name}'}}, 'demo.saved', {name: 'Altum'})}`}
					</Text>
				</Specimen>
				<Specimen title='useIsMobile / useMediaQuery / reduced motion' hint='Значения пересчитываются при изменении viewport Storybook.'>
					<DescriptionList
						layout='inline'
						items={[
							{
								label: 'useIsMobile()',
								value: String(isMobile)
							},
							{
								label: '(max-width: 1100px)',
								value: String(compactViewport)
							},
							{
								label: 'usePrefersReducedMotion()',
								value: String(reducedMotion)
							},
							{
								label: 'formatKeyboardShortcut',
								value: formatKeyboardShortcut(SHORTCUT)
							},
							{
								label: 'formatAriaKeyShortcuts',
								value: formatAriaKeyShortcuts(SHORTCUT)
							}
						]}
					/>
					<Alert tone={reducedMotion ? 'success' : 'info'} size='sm'>
						{reducedMotion ? 'Анимации должны быть минимальными.' : 'Обычный motion-режим.'}
					</Alert>
				</Specimen>
			</div>
			<div className={styles.grid2}>
				<Specimen title='useStickyChrome' hint={`Прокрутите внутренний список: data-scrolled=${stickyScrolled}; progress пишется в CSS без ререндера на пиксель.`}>
					<div ref={stickyViewportRef} className={styles.stickyViewport}>
						<div ref={stickyHeaderRef} className={styles.stickyHeader}>
							<Flex justify='between' align='center'>
								<Text size='sm' weight='semibold'>
									Липкая шапка
								</Text>
								<Badge
									position='standalone'
									tone={stickyScrolled ? 'success' : 'neutral'}
									label={stickyScrolled ? 'scrolled' : 'top'}
								/>
							</Flex>
						</div>
						{VIRTUAL_ITEMS.slice(0, 16).map((item) => (<Item
							key={item.id}
							size='sm'
							title={item.title}
							description={`${item.latency} мс`}
						/>))}
					</div>
				</Specimen>
				<Specimen title='useOutsideClick + cn + VisuallyHidden' hint='Клик снаружи нижней карточки закрывает её; cn объединяет условные классы.'>
					<div ref={outsideRef} className={styles.outsideDemo}>
						<details
							open={outsideOpen}
							onToggle={(event) => setOutsideOpen(event.currentTarget.open)}
						>
							<summary style={{cursor: 'pointer'}}>
								{outsideOpen ? 'Панель открыта' : 'Открыть inline-панель'}
							</summary>
							<Card>
								<Card.Body>
									<Text size='sm'>
										Клик вне этой карточки вызовет useOutsideClick.
									</Text>
									<Button size='sm' onClick={() => setOutsideOpen(false)}>
										Закрыть изнутри
									</Button>
								</Card.Body>
							</Card>
						</details>
					</div>
					<Button tone='neutral' appearance='ghost'>
						<IconCheckmark />
						<VisuallyHidden>
							Операция успешно завершена
						</VisuallyHidden>
						<span aria-hidden>
							VisuallyHidden внутри Button
						</span>
					</Button>
				</Specimen>
			</div>
		</DemoSection>
	);
}

function FrequentlyUsedContent() {
	return (
		<SafeArea edges='all' className={styles.safeArea}>
			<SkipLink href='#frequent-content'>
				Перейти к примерам
			</SkipLink>
			<div className={styles.page}>
				<header className={styles.hero}>
					<Text size='sm' color='muted'>
						altum / Examples / Frequently used
					</Text>
					<Title {...TYPE.page}>
						Частые компоненты: реальные сочетания
					</Title>
					<Text {...TYPE.lead}>
						Единая демо-страница по сводке реального использования web-ui и Uptik.
					</Text>
					<Alert  title='Это витрина, а не макет приложения'>
						Каждая панель — самостоятельный пример. Все секции видны одновременно;
						варианты можно сравнивать между собой, а контролы и оверлеи — проверять в работе.
					</Alert>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Badge
							position='standalone'
							tone='brand'
							label='2 реальных проекта' />
						<Badge
							position='standalone'
							tone='neutral'
							label='11 секций' />
						<Badge
							position='standalone'
							tone='neutral'
							label='light / dark' />
						<Badge
							position='standalone'
							tone='neutral'
							label='desktop / mobile' />
					</Flex>
				</header>
				<nav className={styles.toc} aria-label='Разделы частых компонентов'>
					{SECTION_LINKS.map(([id, label], index) => (<a key={id} href={`#${id}`}>
						<span>
							{String(index + 1).padStart(2, '0')}
						</span>
						{label}
					</a>))}
				</nav>
				<main id='frequent-content' className={styles.content}>
					<ActionsSection />
					<TypographySection />
					<FormsSection />
					<FeedbackSection />
					<DataSection />
					<NavigationSection />
					<DatesSection />
					<FilesSection />
					<ListsSection />
					<OverlaysSection />
					<SystemSection />
				</main>
				<footer className={styles.footer}>
					<Flex justify='between' align='center'>
						<Text size='sm' color='muted'>
							Конец витрины · проверяйте обе темы и узкий viewport.
						</Text>
						<Button
							as='a'
							href='#actions'
							tone='neutral'
							appearance='ghost'
							size='sm'
						>
							К началу ↑
						</Button>
					</Flex>
				</footer>
			</div>
		</SafeArea>
	);
}

function FrequentlyUsedDemo() {
	return (
		<NotificationProvider position='bottom-right' maxVisible={4}>
			<FrequentlyUsedContent />
		</NotificationProvider>
	);
}

export default {
	title: 'altum/Examples/Frequently Used',
	parameters: {
		layout: 'fullscreen',
		controls: {disable: true},
		actions: {disable: true},
		docs: {
			disable: true,
			description: {
				component: 'Матрицы и реальные сочетания компонентов из консолидированного рейтинга web-ui и Uptik.',
			},
		},
	},
} satisfies Meta;

export const RealUsageMatrix: Story<Record<string, never>> = {
	name: 'Все частые компоненты и сочетания',
	render: () => <FrequentlyUsedDemo />,
	parameters: {
		docs: {
			disable: true,
			description: {
				story: 'Одна длинная QA-страница: варианты, состояния, реальные формы, таблицы, списки, файлы, календарь, оверлеи, провайдеры и хуки.',
			},
		},
	},
};
