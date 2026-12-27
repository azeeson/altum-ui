import type {Meta} from '@storybook/react';
import React from 'react';
import {Flex, type FlexProps} from './Flex';
import {Badge} from '../Badge/Badge';
import {Button} from '../Button/Button';
import {Card} from '../Card/Card';
import {Chip} from '../Chip/Chip';
import {Text} from '../Text/Text';
import {TextField} from '../TextField/TextField';
import {componentParameters, story, Story} from '../../storybook/meta';

const GAPS = [
	'none',
	'xs',
	'sm',
	'md',
	'lg',
	'xl'
] as const;

const ALIGNS = [
	'start',
	'center',
	'end',
	'baseline',
	'stretch'
] as const;

const JUSTIFY = [
	'start',
	'center',
	'end',
	'between',
	'around',
	'evenly'
] as const;

const boxStyle: React.CSSProperties = {
	padding: 'var(--altum-g-space-2) var(--altum-g-space-3)',
	background: 'var(--altum-color-surface)',
	borderRadius: 'var(--altum-g-radius-sm)',
};

const Box = ({children}: {children: React.ReactNode}) => (
	<span style={boxStyle}>
		{children}
	</span>
);

export default {
	title: 'altum/Components/Flex',
	component: Flex,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Универсальный flex-контейнер: direction / gap / align / justify / wrap / width. '
		+ '`Flex.Item` — ячейка с grow и shrink.',
	),
	argTypes: {
		direction: {
			control: {
				type: 'select',
				options: ['row', 'column'],
			},
		},
		gap: {
			control: {
				type: 'select',
				options: [...GAPS],
			},
		},
		align: {
			control: {
				type: 'select',
				options: [...ALIGNS],
			},
		},
		justify: {
			control: {
				type: 'select',
				options: [...JUSTIFY],
			},
		},
		wrap: {
			control: 'boolean',
		},
		width: {
			control: {
				type: 'select',
				options: ['full', 'auto'],
			},
		},
	},
} satisfies Meta<typeof Flex>;

export const Playground: Story<FlexProps> = {
	name: 'Playground',
	args: {
		direction: 'row',
		gap: 'md',
		align: 'center',
		justify: 'start',
		wrap: true,
		width: 'full',
	},
	render: (args) => (
		<Flex {...args}>
			<Box>
				Первый
			</Box>
			<Box>
				Второй
			</Box>
			<Box>
				Третий
			</Box>
		</Flex>
	),
	parameters: story('Используйте панель Controls для настройки геометрии.'),
};

export const Directions: Story<FlexProps> = {
	name: 'Variants: Directions',
	render: () => (
		<Flex gap='lg'>
			<Flex direction='column' gap='sm'>
				<Text size='sm' weight='medium'>
					column
				</Text>
				<Box>
					Один
				</Box>
				<Box>
					Два
				</Box>
				<Box>
					Три
				</Box>
			</Flex>
			<Flex direction='column' gap='sm'>
				<Text size='sm' weight='medium'>
					row
				</Text>
				<Flex gap='sm' width='auto'>
					<Box>
						Один
					</Box>
					<Box>
						Два
					</Box>
					<Box>
						Три
					</Box>
				</Flex>
			</Flex>
		</Flex>
	),
	parameters: story('`row` (по умолчанию) и `column`.'),
};

export const GapScale: Story<FlexProps> = {
	name: 'Variants: Gap scale',
	render: () => (
		<Flex direction='column' gap='md'>
			{GAPS.map((gap) => (
				<Flex
					key={gap}
					gap={gap}
					align='center'
				>
					<Text
						size='xs'
						color='muted'
						style={{width: 32}}
					>
						{gap}
					</Text>
					<Box>
						А
					</Box>
					<Box>
						Б
					</Box>
					<Box>
						В
					</Box>
				</Flex>
			))}
		</Flex>
	),
	parameters: story('Шкала токенных промежутков.'),
};

export const AlignAndJustify: Story<FlexProps> = {
	name: 'Variants: Align and justify',
	render: () => (
		<Flex direction='column' gap='md'>
			<Flex
				justify='between'
				align='center'
				style={{minHeight: 72}}
			>
				<Box>
					justify=&quot;between&quot;
				</Box>
				<Box>
					align=&quot;center&quot;
				</Box>
			</Flex>
			<Flex
				justify='end'
				align='end'
				style={{minHeight: 72}}
			>
				<Box>
					justify=&quot;end&quot;
				</Box>
				<Box>
					align=&quot;end&quot;
				</Box>
			</Flex>
		</Flex>
	),
	parameters: story('Распределение по главной оси и выравнивание по поперечной.'),
};

export const Wrap: Story<FlexProps> = {
	name: 'Variants: Wrap',
	render: () => (
		<Flex direction='column' gap='md'>
			<Flex
				gap='sm'
				width='auto'
				style={{
					maxWidth: 320,
					...boxStyle
				}}
			>
				<Chip>
					Очень длинная метка, которая не помещается в одну строку
				</Chip>
				<Chip>
					Вторая метка
				</Chip>
				<Chip>
					Третья метка
				</Chip>
			</Flex>
			<Flex
				gap='sm'
				wrap={false}
				width='auto'
				style={{
					maxWidth: 320,
					...boxStyle
				}}
			>
				<Chip>
					Очень длинная метка
				</Chip>
				<Chip>
					Вторая
				</Chip>
				<Chip>
					Третья
				</Chip>
			</Flex>
		</Flex>
	),
	parameters: story('Перенос включён по умолчанию; `wrap={false}` отключает его.'),
};

export const Width: Story<FlexProps> = {
	name: 'Variants: Width',
	render: () => (
		<Flex direction='column' gap='md'>
			<Flex
				gap='sm'
				width='auto'
				style={boxStyle}
			>
				<Box>
					width=&quot;auto&quot;
				</Box>
				<Box>
					по содержимому
				</Box>
			</Flex>
			<Flex gap='sm' style={boxStyle}>
				<Box>
					width=&quot;full&quot;
				</Box>
				<Box>
					по родителю
				</Box>
			</Flex>
		</Flex>
	),
	parameters: story('`width="auto"` для кластера, `width="full"` для колонки или ряда.'),
};

export const As: Story<FlexProps> = {
	name: 'Variants: As',
	render: () => (
		<Flex
			as='ul'
			direction='column'
			gap='xs'
			style={{
				margin: 0,
				paddingLeft: 20
			}}
		>
			<Flex.Item as='li'>
				Пункт списка
			</Flex.Item>
			<Flex.Item as='li'>
				Второй пункт
			</Flex.Item>
		</Flex>
	),
	parameters: story('Полиморфный `as` на контейнере и `Flex.Item`.'),
};

export const Items: Story<FlexProps> = {
	name: 'Variants: Items',
	render: () => (
		<Flex direction='column' gap='md'>
			<Card>
				<Flex gap='sm'>
					<Flex.Item grow>
						<TextField label='Поиск' width='full' />
					</Flex.Item>
					<Flex.Item shrink={false}>
						<Button >
							Найти
						</Button>
					</Flex.Item>
				</Flex>
			</Card>
			<Flex gap='sm' align='center'>
				<Flex.Item grow>
					<Box>
						grow
					</Box>
				</Flex.Item>
				<Flex.Item>
					<Box>
						обычная ячейка
					</Box>
				</Flex.Item>
				<Flex.Item shrink={false}>
					<Box>
						shrink=false
					</Box>
				</Flex.Item>
			</Flex>
		</Flex>
	),
	parameters: story('`Flex.Item`: grow забирает свободное место, shrink={false} запрещает сжатие.'),
};

export const UsageExample: Story<FlexProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 480}}
		>
			<Flex justify='between' align='center'>
				<Text as='h2'>
					Проекты команды
				</Text>
				<Flex gap='sm' width='auto'>
					<Badge
						label='12'
						tone='info'
						position='standalone'
						size='sm'
					/>
					<Button size='sm'>
						Создать
					</Button>
				</Flex>
			</Flex>
			<Text size='sm' color='secondary'>
				Активные репозитории и статус поставки за текущий спринт.
			</Text>
		</Flex>
	),
	parameters: story('Шапка панели: заголовок слева, статус и действие справа.'),
};

export const EdgeCases: Story<FlexProps> = {
	name: 'Edge cases: Narrow container and long content',
	render: () => (
		<div style={{
			maxWidth: 180,
			padding: 'var(--altum-g-space-2)',
			border: '1px solid var(--altum-color-input-border)',
			borderRadius: 'var(--altum-g-radius-sm)',
		}}
		>
			<Flex
				gap='sm'
				align='center'
				wrap
			>
				<Box>
					Очень длинный текст без пробелов: identifier_without_breaks_123456
				</Box>
				<Flex.Item shrink={false}>
					<Box>
						shrink=false
					</Box>
				</Flex.Item>
				<Flex.Item grow>
					<Box>
						grow
					</Box>
				</Flex.Item>
			</Flex>
		</div>
	),
	parameters: story('Узкий контейнер: перенос, длинное слово и `Flex.Item` с `shrink={false}` / `grow`.'),
};
