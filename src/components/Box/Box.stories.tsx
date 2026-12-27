import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Box, type BoxProps, type BoxVariant, type BoxShadow} from './Box';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {ButtonGroup} from '../ButtonGroup/ButtonGroup';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {TextField} from '../TextField/TextField';
import {TextareaField} from '../TextareaField/TextareaField';
import {NumberField} from '../NumberField/NumberField';
import {Select} from '../Select/Select';
import {Chip} from '../Chip/Chip';
import {Switch} from '../Switch/Switch';
import {PinInput} from '../PinInput/PinInput';
import {Pagination} from '../Pagination/Pagination';
import {Progress} from '../Progress/Progress';
import {Slider, type RangeValue} from '../Slider/Slider';
import {Separator} from '../Separator/Separator';
import {Kbd, KbdGroup} from '../Kbd/Kbd';
import {Tabs} from '../Tabs/Tabs';
import {UploadZone} from '../UploadZone/UploadZone';
import {Skeleton} from '../Skeleton/Skeleton';
import {Badge} from '../Badge/Badge';
import {IconPlus} from '../../icons/icons/IconPlus';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Title} from '../Title/Title';
import {Link} from '../Link/Link';
import {Flex} from '../Flex';

const ALL_VARIANTS: Array<[BoxVariant, string]> = [
	['outlined', 'Поверхность с рамкой без тени — дефолт для карточек и панелей.'],
	['elevated', 'Приподнятая поверхность с тенью для слоёв над страницей.'],
	['floating', 'Плавающая панель: рамка и выраженная тень dropdown.'],
	['tinted', 'Тонированная brand-подложка для выделенной зоны.'],
	['secondary', 'Заливка secondary для вложенных блоков.'],
	['muted', 'Приглушённая surface-active подложка.'],
	['glass', 'Полупрозрачная стеклянная поверхность с blur.'],
	['overlay', 'Контент на overlay-scrim для модальных слоёв.'],
	['ghost', 'Прозрачная поверхность без chrome.'],
	['plain', 'Без собственного фона, границы и тени.'],
];

const SURFACE_VARIANTS: BoxVariant[] = [
	'outlined',
	'elevated',
	'tinted',
	'secondary',
	'muted',
	'glass',
	'overlay',
];

const SEGMENT_OPTIONS = [
	{
		label: 'День',
		value: 'day'
	},
	{
		label: 'Неделя',
		value: 'week'
	},
	{
		label: 'Месяц',
		value: 'month'
	},
];

const SELECT_OPTIONS = [
	{
		label: 'Опция A',
		value: 'a'
	},
	{
		label: 'Опция B',
		value: 'b'
	},
];

const TAB_ITEMS = [
	{
		id: 'one',
		label: 'Обзор',
		content: <Text size='sm'>
			Контент вкладки «Обзор»
		</Text>
	},
	{
		id: 'two',
		label: 'Настройки',
		content: <Text size='sm'>
			Контент вкладки «Настройки»
		</Text>
	},
	{
		id: 'three',
		label: 'Лог',
		content: <Text size='sm'>
			Контент вкладки «Лог»
		</Text>
	},
];

function SectionLabel({children}: {children: React.ReactNode}) {
	return (
		<Text
			size='xs'
			color='muted'
			style={{
				textTransform: 'uppercase',
				letterSpacing: '0.04em'
			}}
		>
			{children}
		</Text>
	);
}

function SurfaceControls() {
	const [segment, setSegment] = useState('day');
	const [segmentTinted, setSegmentTinted] = useState('day');
	const [segmentPrimary, setSegmentPrimary] = useState('day');
	const [text, setText] = useState('');
	const [notes, setNotes] = useState('');
	const [number, setNumber] = useState(1);
	const [select, setSelect] = useState('a');
	const [switched, setSwitched] = useState(false);
	const [pin, setPin] = useState('');
	const [page, setPage] = useState(2);
	const [range, setRange] = useState<RangeValue>([20, 70]);
	const [tab, setTab] = useState('one');
	const [chipActive, setChipActive] = useState(true);

	return (
		<Flex direction='column' gap='md'>
			<Flex direction='column' gap='sm'>
				<SectionLabel>
					Типографика
				</SectionLabel>
				<Title level={4}>
					Заголовок секции
				</Title>
				<Text size='sm'>
					Основной текст на этой поверхности
				</Text>
				<Text size='sm' color='secondary'>
					Вторичный поясняющий текст
				</Text>
				<Text size='xs' color='muted'>
					Приглушённые метаданные
				</Text>
				<Flex
					align='center'
					width='auto'
					gap='sm'
					wrap
				>
					<Link
						href='#'
						variant='primary'
						size='sm'
					>
						Основная ссылка
					</Link>
					<Link
						href='#'
						variant='secondary'
						size='sm'
					>
						Secondary
					</Link>
					<Link
						href='#'
						variant='muted'
						size='sm'
					>
						Muted
					</Link>
					<Link
						href='#'
						status='danger'
						size='sm'
					>
						Danger
					</Link>
				</Flex>
			</Flex>

			<Flex direction='column' gap='sm'>
				<SectionLabel>
					Кнопки
				</SectionLabel>
				<Flex
					align='center'
					width='auto'
					gap='sm'
					wrap
				>
					<Button  size='sm'>
						Primary
					</Button>
					<Button
						tone='brand'
						appearance='soft'
						size='sm'
					>
						Tinted
					</Button>
					<Button
						tone='neutral'
						appearance='outline'
						size='sm'
					>
						Secondary
					</Button>
					<Button
						tone='neutral'
						appearance='ghost'
						size='sm'
					>
						Ghost
					</Button>
					<Button
						tone='danger'
						appearance='soft'
						size='sm'
					>
						Опасная sec
					</Button>
					<ButtonIcon
						tone='neutral'
						appearance='ghost'
						size='sm'
						icon={<IconPlus/>}
						aria-label='Добавить'
					/>
					<ButtonIcon
						tone='neutral'
						appearance='outline'
						size='sm'
						icon={<IconPlus/>}
						aria-label='Добавить secondary'
					/>
				</Flex>
			</Flex>

			<Flex direction='column' gap='sm'>
				<SectionLabel>
					Группа кнопок / сегмент
				</SectionLabel>
				<Flex
					align='center'
					width='auto'
					gap='sm'
					wrap
				>
					<ButtonGroup
						
						size='sm'
						aria-label='Выравнивание'
					>
						<Button>
							Л
						</Button>
						<Button>
							Ц
						</Button>
						<Button>
							П
						</Button>
					</ButtonGroup>
					<ButtonGroup
						tone='brand'
						appearance='soft'
						size='sm'
						aria-label='Режим'
					>
						<Button>
							A
						</Button>
						<Button>
							B
						</Button>
					</ButtonGroup>
				</Flex>
				<Flex
					align='center'
					width='auto'
					gap='sm'
					wrap
				>
					<SegmentedControl
						options={SEGMENT_OPTIONS}
						value={segment}
						onChangeValue={setSegment}
						variant='secondary'
						size='sm'
					/>
					<SegmentedControl
						options={SEGMENT_OPTIONS}
						value={segmentTinted}
						onChangeValue={setSegmentTinted}
						variant='tinted'
						size='sm'
					/>
					<SegmentedControl
						options={SEGMENT_OPTIONS}
						value={segmentPrimary}
						onChangeValue={setSegmentPrimary}
						variant='primary'
						size='sm'
					/>
				</Flex>
			</Flex>

			<Flex direction='column' gap='sm'>
				<SectionLabel>
					Поля
				</SectionLabel>
				<Flex
					align='center'
					width='auto'
					gap='sm'
					wrap
				>
					<TextField
						label='Имя'
						value={text}
						onChange={(event) => setText(event.target.value)}
						width='md'
						size='sm'
					/>
					<NumberField
						label='Кол-во'
						value={number}
						onChangeValue={(val) => setNumber(val ?? 0)}
						width='md'
						size='sm'
					/>
					<Select
						options={SELECT_OPTIONS}
						value={select}
						onChangeValue={(value) => { if (!Array.isArray(value)) setSelect(value); }}
						label='Выбор'
						width='md'
						size='sm'
					/>
				</Flex>
				<TextareaField
					label='Заметки'
					value={notes}
					onChange={(event) => setNotes(event.target.value)}
					width='full'
					size='sm'
					rows={2}
				/>
				<PinInput
					length={4}
					value={pin}
					onChangeValue={setPin}
					aria-label='ПИН'
				/>
			</Flex>

			<Flex direction='column' gap='sm'>
				<SectionLabel>
					Тогглы / Chip
				</SectionLabel>
				<Flex
					align='center'
					width='auto'
					gap='md'
					wrap
				>
					<Switch
						label='Переключатель'
						checked={switched}
						onChangeValue={setSwitched}
						size='sm'
					/>
				</Flex>
				<Flex
					align='center'
					width='auto'
					gap='sm'
					wrap
				>
					<Chip
						
						size='sm'
						selected={chipActive}
						onClick={() => setChipActive((v) => !v)}
					>
						Secondary
					</Chip>
					<Chip tone='brand' size='sm'>
						Tinted
					</Chip>
					<Badge
						position='standalone'
						tone='neutral'
						size='sm'
						label='Tag'
					/>
					<Badge
						position='standalone'
						tone='brand'
						size='sm'
						label='Tag тонированный'
					/>
					<Badge tone='neutral' label='12' />
				</Flex>
			</Flex>

			<Flex direction='column' gap='sm'>
				<SectionLabel>
					Панели / прочее
				</SectionLabel>
				<Tabs.Root value={tab} onChangeValue={setTab}>
					<Tabs
						variant='pill'
						items={TAB_ITEMS.map((item) => ({
							value: item.id,
							label: item.label,
						}))}
					/>
					{TAB_ITEMS.map((item) => (
						<Tabs.Panel
							key={item.id}
							value={item.id}
						>
							{item.content}
						</Tabs.Panel>
					))}
				</Tabs.Root>
				<Slider
					value={range}
					onChangeValue={setRange}
					min={0}
					max={100}
					step={1}
					aria-label='Диапазон'
				/>
				<Progress
					percentage={45}
					label='Прогресс'
					size='sm'
				/>
				<Flex
					align='center'
					width='auto'
					gap='sm'
					wrap
					style={{alignItems: 'center'}}
				>
					<Text size='sm'>
						Горячие клавиши
					</Text>
					<KbdGroup>
						<Kbd>
							⌘
						</Kbd>
						<Kbd>
							K
						</Kbd>
					</KbdGroup>
				</Flex>
				<Separator />
				<Pagination
					page={page}
					totalPages={8}
					onPageChange={setPage}
					aria-label='Страницы демо'
				>
					<Pagination.Controls />
				</Pagination>
				<Skeleton variant='card' />
				<UploadZone>
					Перетащите файл или нажмите для выбора
				</UploadZone>
			</Flex>
		</Flex>
	);
}

export default {
	title: 'altum/Components/Box',
	component: Box,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Примитив поверхности: `variant` + chrome. Вложенные контролы остаются на глобальных токенах.',
	),
	argTypes: {
		variant: {
			control: 'select',
			options: ALL_VARIANTS.map(([v]) => v),
		},
		border: {
			control: 'boolean',
		},
		shadow: {
			control: 'select',
			options: [
				'none',
				'sm',
				'md',
				'lg'
			] satisfies BoxShadow[],
		},
		radius: {
			control: 'select',
			options: [
				'none',
				'sm',
				'md',
				'lg'
			],
		},
	},
} satisfies Meta<typeof Box>;

export const Playground: Story<BoxProps> = {
	name: 'Playground',
	args: {
		variant: 'outlined',
		border: true,
		shadow: 'none',
		radius: 'md',
		children: 'Содержимое Box',
	},
	render: (args) => (
		<div style={{maxWidth: 320}}>
			<Box {...args}>
				<Text size='sm'>
					{args.children}
				</Text>
			</Box>
		</div>
	),
	parameters: story('Controls: вариант, рамка, тень, радиус.'),
};

export const Polymorphic: Story<BoxProps<'a'>> = {
	name: 'Variants: Polymorphic',
	render: () => (
		<Box
			as='a'
			href='#box-polymorphic'
			style={{padding: 'var(--altum-g-space-3)'}}
		>
			<Text size='sm'>
				Box как ссылка с нативным href
			</Text>
		</Box>
	),
	parameters: story('`as="a"` типизирует атрибуты ссылки, включая `href`.'),
};

export const Variants: Story<BoxProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 360}}
		>
			{ALL_VARIANTS.map(([variant, label]) => (
				<Box
					key={variant}
					variant={variant}
					style={{padding: 'var(--altum-g-space-3)'}}
				>
					<Text size='sm' weight='bold'>
						{variant}
					</Text>
					<Text size='xs'>
						{label}
					</Text>
				</Box>
			))}
		</Flex>
	),
	parameters: story('Заливки с дефолтным chrome по variant.'),
};

export const BorderAndShadow: Story<BoxProps> = {
	name: 'Variants: Border and shadow',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 420}}
		>
			<Text size='sm' weight='bold'>
				Одна заливка (`tinted`), разный chrome
			</Text>
			<Flex
				align='center'
				width='auto'
				gap='md'
				wrap
			>
				<Box
					variant='tinted'
					border={false}
					shadow='none'
					style={{padding: 'var(--altum-g-space-3)'}}
				>
					без рамки / тени
				</Box>
				<Box
					variant='tinted'
					border
					shadow='none'
					style={{padding: 'var(--altum-g-space-3)'}}
				>
					только рамка
				</Box>
				<Box
					variant='tinted'
					border={false}
					shadow='sm'
					style={{padding: 'var(--altum-g-space-3)'}}
				>
					только shadow sm
				</Box>
				<Box
					variant='tinted'
					border
					shadow='md'
					style={{padding: 'var(--altum-g-space-3)'}}
				>
					рамка + md
				</Box>
				<Box
					variant='tinted'
					border
					shadow='lg'
					style={{padding: 'var(--altum-g-space-3)'}}
				>
					рамка + lg
				</Box>
			</Flex>
			<Text size='sm' weight='bold'>
				Уровни тени (`outlined`)
			</Text>
			<Flex
				align='center'
				width='auto'
				gap='md'
				wrap
			>
				{([
					'none',
					'sm',
					'md',
					'lg'
				] as const).map((shadow) => (
					<Box
						key={shadow}
						variant='outlined'
						border
						shadow={shadow}
						style={{padding: 'var(--altum-g-space-3)'}}
					>
						shadow=
						{shadow}
					</Box>
				))}
			</Flex>
		</Flex>
	),
	parameters: story('`border` и `shadow` независимы от `variant`.'),
};

export const Glass: Story<BoxProps> = {
	name: 'Variants: Glass',
	render: () => (
		<div
			style={{
				maxWidth: 420,
				padding: 32,
				borderRadius: 12,
				background:
					'linear-gradient(135deg, var(--altum-color-brand) 0%, var(--altum-color-status-info) 50%, var(--altum-color-surface-subtle) 100%)',
			}}
		>
			<Flex direction='column' gap='md'>
				<Box
					variant='glass'
					border
					shadow='sm'
					radius='lg'
					style={{padding: 'var(--altum-g-space-4)'}}
				>
					<Text size='sm' weight='bold'>
						glass + border + sm
					</Text>
				</Box>
				<Box
					variant='glass'
					border={false}
					shadow='lg'
					radius='lg'
					style={{padding: 'var(--altum-g-space-4)'}}
				>
					<Text size='sm' weight='bold'>
						glass без рамки + lg
					</Text>
				</Box>
			</Flex>
		</div>
	),
	parameters: story('`glass` + произвольный border/shadow.'),
};

export const RadiusAndPadding: Story<BoxProps> = {
	name: 'Variants: Radius and padding',
	render: () => (
		<Flex
			align='center'
			width='auto'
			gap='md'
			wrap
		>
			<Box
				variant='outlined'
				border
				radius='none'
				style={{padding: 'var(--altum-g-space-1)'}}
			>
				xs / none
			</Box>
			<Box
				variant='outlined'
				border
				radius='sm'
				style={{padding: 'var(--altum-g-space-2)'}}
			>
				sm / sm
			</Box>
			<Box
				variant='outlined'
				border
				radius='md'
				style={{padding: 'var(--altum-g-space-3)'}}
			>
				md / md
			</Box>
			<Box
				variant='outlined'
				border
				radius='lg'
				style={{padding: 'var(--altum-g-space-4)'}}
			>
				lg / lg
			</Box>
		</Flex>
	),
	parameters: story('Комбинации style padding и radius.'),
};

export const SurfaceAdaptation: Story<BoxProps> = {
	name: 'Variants: Surface adaptation',
	render: () => (
		<Flex
			direction='column'
			gap='lg'
			style={{maxWidth: 720}}
		>
			<Text size='sm'>
				Одни и те же кнопки, чипы, поля и панели на каждой заливке Box —
				цвета остаются глобальными, без ремапа токенов.
			</Text>
			<Flex direction='column' gap='sm'>
				<Text size='sm' weight='bold'>
					Без Box
				</Text>
				<SurfaceControls />
			</Flex>
			{SURFACE_VARIANTS.map((variant) => {
				const box = (
					<Box
						variant={variant}
						border
						style={{padding: 'var(--altum-g-space-3)'}}
					>
						<Flex direction='column' gap='sm'>
							<Text size='sm' weight='bold'>
								Box
								{' '}
								{variant}
							</Text>
							<SurfaceControls />
						</Flex>
					</Box>
				);
				if (variant === 'overlay') {
					return (
						<div
							key={variant}
							style={{
								padding: 16,
								borderRadius: 12,
								background: 'linear-gradient(135deg, #0f172a, #334155)',
							}}
						>
							{box}
						</div>
					);
				}
				return (
					<React.Fragment key={variant}>
						{box}
					</React.Fragment>
				);
			})}
		</Flex>
	),
	parameters: story(
		'Эталон вне Box и те же контролы на outlined / elevated / tinted / secondary / muted / glass / overlay — палитра одна.',
	),
};

export const Empty: Story<BoxProps> = {
	name: 'Edge cases: Empty',
	render: () => (
		<div style={{maxWidth: 320}}>
			<Box
				variant='muted'
				style={{padding: 'var(--altum-g-space-4)'}}
			/>
		</div>
	),
	parameters: story('Пустая поверхность (drop-zone / placeholder).'),
};

export const OverflowText: Story<BoxProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 240}}>
			<Box
				variant='outlined'
				style={{padding: 'var(--altum-g-space-3)'}}
			>
				<Text size='sm'>
					Очень длинный абзац без переноса слов-исключений: суперкалендарнаядоскасобытий
					должна мягко переноситься внутри ограниченной ширины панели, а не раздувать Box.
				</Text>
			</Box>
		</div>
	),
	parameters: story('Длинный текст внутри узкого Box.'),
};

export const UsageExample: Story<BoxProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<div style={{maxWidth: 360}}>
			<Box
				variant='elevated'
				radius='lg'
				style={{padding: 'var(--altum-g-space-3)'}}
			>
				<Flex direction='column' gap='sm'>
					<Title level={4}>
						Черновик отчёта
					</Title>
					<Text
						as='p'
						size='sm'
						color='secondary'
					>
						Поверхность для блока контента: заголовок, текст и действия.
					</Text>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
						>
							Отмена
						</Button>
						<Button size='sm'>
							Опубликовать
						</Button>
					</Flex>
				</Flex>
			</Box>
		</div>
	),
	parameters: story('Карточный блок: Title + Text + кнопки на elevated Box.'),
};
