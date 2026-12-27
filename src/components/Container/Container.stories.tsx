import type {Meta} from '@storybook/react';
import React from 'react';
import {Container, ContainerProps, type ContainerSize} from './Container';
import {Card} from '../Card/Card';
import {Grid} from '../Grid/Grid';
import {Text} from '../Text/Text';
import {Title} from '../Title/Title';
import {Button} from '../Button/Button';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

function DemoKpiCard({
	label,
	value,
	delta,
	deltaColor = 'success',
}: {
	label: React.ReactNode;
	value: React.ReactNode;
	delta?: React.ReactNode;
	deltaColor?: 'success' | 'error' | 'muted';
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
			</Flex>
		</Card>
	);
}

const SIZES: ContainerSize[] = [
	'sm',
	'md',
	'lg',
	'xl',
	'full'
];

export default {
	title: 'altum/Components/Container',
	component: Container,
	tags: ['autodocs'],
	parameters: componentParameters('Контентная колонка с горизонтальными и вертикальными отступами.'),
	argTypes: {
		size: {
			control: {
				type: 'select',
				options: SIZES,
			},
			description: 'Max-width контентной колонки',
		},
		padded: {
			control: 'boolean',
			description: 'Горизонтальные отступы',
		},
		verticalPadding: {
			control: 'boolean',
			description: 'Вертикальные отступы страницы',
		},
		as: {
			control: {
				type: 'select',
				options: [
					'div',
					'section',
					'main',
					'article'
				],
			},
			description: 'HTML-тег корня',
		},
	},
} satisfies Meta<typeof Container>;

export const Playground: Story<ContainerProps> = {
	name: 'Playground',
	render: (args) => (
		<Container
			verticalPadding={args.verticalPadding}
			size={args.size}
			padded={args.padded}
		>
			<Grid columns={3} gap={16}>
				<DemoKpiCard
					label='Выручка'
					value='₽1.2M'
					delta='+8.4%'
				/>
				<DemoKpiCard
					label='Заказы'
					value='384'
					delta='−2.1%'
					deltaColor='error'
				/>
				<DemoKpiCard
					label='Конверсия'
					value='3.8%'
					delta='0%'
					deltaColor='muted'
				/>
			</Grid>
		</Container>
	),
	args: {
		size: 'lg',
		padded: true,
		verticalPadding: true,
	},
	parameters: story('Container с вертикальным padding + KPI Card сетка.'),
};

export const Sizes: Story<ContainerProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex direction='column' gap='lg'>
			{SIZES.map((size) => (
				<Container
					key={size}
					size={size}
					style={{
						background: 'var(--altum-color-surface)',
						borderRadius: 'var(--altum-g-radius-sm)',
						paddingBlock: 'var(--altum-g-space-2)',
					}}
				>
					<Text size='sm' weight='medium'>
						size=&quot;
						{size}
						&quot;
					</Text>
					<Text size='xs'>
						max-width:
						{' '}
						{size === 'full' ? 'none' : `${{
							sm: 640,
							md: 768,
							lg: 960,
							xl: 1200
						}[size]}px`}
					</Text>
				</Container>
			))}
		</Flex>
	),
	parameters: story('Все размеры контентной колонки: sm / md / lg / xl / full.'),
};

export const Flush: Story<ContainerProps> = {
	name: 'Variants: Flush',
	render: () => (
		<Container
			size='md'
			padded={false}
			style={{
				background: 'var(--altum-color-surface-active)',
				paddingBlock: 'var(--altum-g-space-3)',
			}}
		>
			<Text size='sm'>
				{'padded={false} — без горизонтальных отступов колонки.'}
			</Text>
		</Container>
	),
	parameters: story('Колонка без боковых padding.'),
};

export const Empty: Story<ContainerProps> = {
	name: 'Edge cases: Empty',
	render: () => (
		<Container size='sm'>
			<Text size='sm' color='muted'>
				Пустая колонка.
			</Text>
		</Container>
	),
	parameters: story('Минимальное содержимое.'),
};

export const VerticalPadding: Story<ContainerProps> = {
	name: 'Variants: Vertical padding',
	render: () => (
		<Container verticalPadding size='xl'>
			<Flex direction='column' gap='xs'>
				<Title level={3}>
					Заказы
				</Title>
				<Text size='sm' color='muted'>
					Список заказов за текущий месяц
				</Text>
			</Flex>
			<Grid
				columns={3}
				gap='md'
				style={{marginTop: 'var(--altum-g-space-4)'}}
			>
				<DemoKpiCard
					label='Новые'
					value='42'
					delta='+5'
				/>
				<DemoKpiCard
					label='В работе'
					value='18'
					delta='−2'
					deltaColor='muted'
				/>
				<DemoKpiCard
					label='Закрыты'
					value='156'
					delta='+12%'
				/>
			</Grid>
		</Container>
	),
	parameters: story('Колонка с вертикальными отступами и KPI-сеткой.'),
};

export const UsageExample: Story<ContainerProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Container verticalPadding size='md'>
			<Flex direction='column' gap='md'>
				<Title level={2}>
					Настройки аккаунта
				</Title>
				<Text size='sm' color='secondary'>
					Контент страницы ограничен колонкой Container.
				</Text>
				<Card>
					<Card.Header>
						<Text weight='bold'>
							Профиль
						</Text>
					</Card.Header>
					<Card.Body>
						<Text size='sm'>
							Имя, email и уведомления.
						</Text>
					</Card.Body>
					<Card.Footer>
						<Button size='sm'>
							Сохранить
						</Button>
					</Card.Footer>
				</Card>
			</Flex>
		</Container>
	),
	parameters: story('Типовая страница: Title + Card внутри Container.'),
};
