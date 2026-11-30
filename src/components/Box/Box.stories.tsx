import type {Meta} from '@storybook/react';
import React, {useRef, useState} from 'react';
import {Box, type BoxProps, type BoxVariant, type BoxShadow} from './Box';
import {Text} from '../Text/Text';
import {Stack, Inline} from '../Layout';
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

const ALL_VARIANTS: Array<[BoxVariant, string]> = [
	['outlined', 'sec-bg (по умолчанию: border)'],
	['elevated', 'sec-bg (по умолчанию: shadow sm)'],
	['floating', 'dropdown (по умолчанию: border + shadow md)'],
	['tinted', 'тонированная primary'],
	['secondary', 'заливка secondary'],
	['muted', 'sec-bg-active'],
	['glass', 'blur + полупрозрачность'],
	['overlay', 'overlay-content на scrim'],
	['ghost', 'прозрачный'],
	['plain', 'без chrome'],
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
	const [segmentGhost, setSegmentGhost] = useState('day');
	const [text, setText] = useState('');
	const [notes, setNotes] = useState('');
	const [number, setNumber] = useState(1);
	const [select, setSelect] = useState('a');
	const [switched, setSwitched] = useState(false);
	const [pin, setPin] = useState('');
	const [page, setPage] = useState(2);
	const [range, setRange] = useState<RangeValue>([20, 70]);
	const [tab, setTab] = useState('one');
	const tabsRef = useRef<HTMLDivElement>(null);
	const [chipActive, setChipActive] = useState(true);

	return (
		<Stack gap='md'>
			<Stack gap='sm'>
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
				<Inline gap='sm' wrap>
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
				</Inline>
			</Stack>

			<Stack gap='sm'>
				<SectionLabel>
					Кнопки
				</SectionLabel>
				<Inline gap='sm' wrap>
					<Button variant='primary' size='sm'>
						Primary
					</Button>
					<Button variant='tinted' size='sm'>
						Tinted
					</Button>
					<Button variant='secondary' size='sm'>
						Secondary
					</Button>
					<Button variant='ghost' size='sm'>
						Ghost
					</Button>
					<Button
						variant='danger_tinted'
						size='sm'
					>
						Опасная sec
					</Button>
					<ButtonIcon
						variant='ghost'
						size='sm'
						icon={<IconPlus/>}
						aria-label='Добавить'
					/>
					<ButtonIcon
						variant='secondary'
						size='sm'
						icon={<IconPlus/>}
						aria-label='Добавить secondary'
					/>
				</Inline>
			</Stack>

			<Stack gap='sm'>
				<SectionLabel>
					Группа кнопок / сегмент
				</SectionLabel>
				<Inline gap='sm' wrap>
					<ButtonGroup
						variant='secondary'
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
						variant='tinted'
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
				</Inline>
				<Inline gap='sm' wrap>
					<SegmentedControl
						options={SEGMENT_OPTIONS}
						value={segment}
						onChange={setSegment}
						variant='secondary'
						size='sm'
					/>
					<SegmentedControl
						options={SEGMENT_OPTIONS}
						value={segmentTinted}
						onChange={setSegmentTinted}
						variant='tinted'
						size='sm'
					/>
					<SegmentedControl
						options={SEGMENT_OPTIONS}
						value={segmentGhost}
						onChange={setSegmentGhost}
						variant='ghost'
						size='sm'
					/>
				</Inline>
			</Stack>

			<Stack gap='sm'>
				<SectionLabel>
					Поля
				</SectionLabel>
				<Inline gap='sm' wrap>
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
						onChange={(val) => setNumber(val ?? 0)}
						width='md'
						size='sm'
					/>
					<Select
						options={SELECT_OPTIONS}
						value={select}
						onChange={(value) => { if (!Array.isArray(value)) setSelect(value); }}
						label='Выбор'
						width='md'
						size='sm'
					/>
				</Inline>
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
					onChange={setPin}
					aria-label='ПИН'
				/>
			</Stack>

			<Stack gap='sm'>
				<SectionLabel>
					Тогглы / Chip
				</SectionLabel>
				<Inline gap='md' wrap>
					<Switch
						label='Переключатель'
						checked={switched}
						onCheckedChange={setSwitched}
						size='sm'
					/>
				</Inline>
				<Inline gap='sm' wrap>
					<Chip
						variant='secondary'
						size='sm'
						mode={chipActive ? 'toggle' : 'chip'}
						onClick={() => setChipActive((v) => !v)}
					>
						Secondary
					</Chip>
					<Chip variant='tinted' size='sm'>
						Tinted
					</Chip>
					<Chip
						mode='tag'
						variant='secondary'
						size='sm'
					>
						Tag
					</Chip>
					<Chip
						mode='tag'
						variant='tinted'
						size='sm'
					>
						Tag тонированный
					</Chip>
					<Badge variant='secondary' label='12' />
				</Inline>
			</Stack>

			<Stack gap='sm'>
				<SectionLabel>
					Панели / прочее
				</SectionLabel>
				<Tabs
					rootRef={tabsRef}
					value={tab}
					onChange={setTab}
					variant='pill'
					items={TAB_ITEMS.map((item) => ({
						value: item.id,
						label: item.label,
					}))}
				/>
				{TAB_ITEMS.map((item) => (
					<Tabs.Panel
						key={item.id}
						tabsRef={tabsRef}
						value={item.id}
					>
						{item.content}
					</Tabs.Panel>
				))}
				<Slider
					value={range}
					onChange={setRange}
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
				<Inline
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
				</Inline>
				<Separator />
				<Pagination
					currentPage={page}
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
			</Stack>
		</Stack>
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
		borderStyle: {
			control: 'select',
			options: ['solid', 'dashed'],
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
	render: () => (
		<Stack gap='md' style={{maxWidth: 360}}>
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
		</Stack>
	),
	parameters: story('Заливки с дефолтным chrome по variant.'),
};

export const BorderAndShadow: Story<BoxProps> = {
	render: () => (
		<Stack gap='md' style={{maxWidth: 420}}>
			<Text size='sm' weight='bold'>
				Одна заливка (`tinted`), разный chrome
			</Text>
			<Inline gap='md' wrap>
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
			</Inline>
			<Text size='sm' weight='bold'>
				Уровни тени (`outlined`)
			</Text>
			<Inline gap='md' wrap>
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
			</Inline>
		</Stack>
	),
	parameters: story('`border` и `shadow` независимы от `variant`.'),
};

export const Glass: Story<BoxProps> = {
	render: () => (
		<div
			style={{
				maxWidth: 420,
				padding: 32,
				borderRadius: 12,
				background:
					'linear-gradient(135deg, var(--altum-color-brand) 0%, var(--altum-color-status-info) 50%, var(--altum-color-surface-hover) 100%)',
			}}
		>
			<Stack gap='md'>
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
			</Stack>
		</div>
	),
	parameters: story('`glass` + произвольный border/shadow.'),
};

export const RadiusAndPadding: Story<BoxProps> = {
	render: () => (
		<Inline gap='md' wrap>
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
		</Inline>
	),
	parameters: story('Комбинации style padding и radius.'),
};

export const DashedBorder: Story<BoxProps> = {
	render: () => (
		<Stack gap='md' style={{maxWidth: 360}}>
			<Box
				variant='ghost'
				border
				borderStyle='dashed'
				style={{padding: 'var(--altum-g-space-3)'}}
			>
				ghost + dashed
			</Box>
			<Box
				variant='muted'
				border
				borderStyle='dashed'
				style={{padding: 'var(--altum-g-space-3)'}}
			>
				muted + dashed
			</Box>
		</Stack>
	),
	parameters: story('`borderStyle="dashed"` для empty / drop zones.'),
};

export const SurfaceAdaptation: Story<BoxProps> = {
	render: () => (
		<Stack gap='lg' style={{maxWidth: 720}}>
			<Text size='sm'>
				Одни и те же кнопки, чипы, поля и панели на каждой заливке Box —
				цвета остаются глобальными, без ремапа токенов.
			</Text>
			<Stack gap='sm'>
				<Text size='sm' weight='bold'>
					Без Box
				</Text>
				<SurfaceControls />
			</Stack>
			{SURFACE_VARIANTS.map((variant) => {
				const box = (
					<Box
						variant={variant}
						border
						style={{padding: 'var(--altum-g-space-3)'}}
					>
						<Stack gap='sm'>
							<Text size='sm' weight='bold'>
								Box
								{' '}
								{variant}
							</Text>
							<SurfaceControls />
						</Stack>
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
		</Stack>
	),
	parameters: story(
		'Эталон вне Box и те же контролы на outlined / elevated / tinted / secondary / muted / glass / overlay — палитра одна.',
	),
};

export const Empty: Story<BoxProps> = {
	render: () => (
		<div style={{maxWidth: 320}}>
			<Box
				variant='outlined'
				border
				borderStyle='dashed'
				style={{padding: 'var(--altum-g-space-4)'}}
			/>
		</div>
	),
	parameters: story('Пустая поверхность (drop-zone / placeholder).'),
};

export const OverflowText: Story<BoxProps> = {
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
	render: () => (
		<div style={{maxWidth: 360}}>
			<Box
				variant='elevated'
				radius='lg'
				style={{padding: 'var(--altum-g-space-3)'}}
			>
				<Stack gap='sm'>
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
					<Inline gap='sm'>
						<Button size='sm' variant='secondary'>
							Отмена
						</Button>
						<Button size='sm'>
							Опубликовать
						</Button>
					</Inline>
				</Stack>
			</Box>
		</div>
	),
	parameters: story('Карточный блок: Title + Text + кнопки на elevated Box.'),
};

