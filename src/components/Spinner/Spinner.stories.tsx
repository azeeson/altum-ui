import type {Meta} from '@storybook/react';
import React from 'react';
import {Spinner, type SpinnerProps, type SpinnerSize, type SpinnerVariant} from './Spinner';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {Card} from '../Card/Card';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

const SIZES: SpinnerSize[] = ['sm', 'md', 'lg'];
const VARIANTS: SpinnerVariant[] = ['spin', 'dots'];

export default {
	title: 'altum/Components/Spinner',
	component: Spinner,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Индикатор загрузки: `spin`, `dots`. Размеры `sm` | `md` | `lg` (для spin также число px).',
	),
	argTypes: {
		variant: {
			control: {
				type: 'select',
				options: VARIANTS,
			},
			description: 'spin — круг; dots — три точки inline',
		},
		size: {
			control: {
				type: 'select',
				options: [
					...SIZES,
					20,
					32,
					48
				],
			},
			description: 'sm | md | lg, либо px для spin',
		},
		label: {
			control: 'text',
			description: 'Подпись рядом с индикатором dots',
		},
	},
} satisfies Meta<typeof Spinner>;

export const Playground: Story<SpinnerProps> = {
	name: 'Playground',
	args: {
		variant: 'spin',
		size: 'md',
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const AllVariants: Story<SpinnerProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex direction='column' gap='lg'>
			<Flex direction='column' gap='xs'>
				<Text size='xs' color='muted'>
					spin — круговая загрузка; dots — три точки для inline-состояний и «печатает».
				</Text>
				<Text size='xs' color='muted'>
					sm / md / lg — токенные размеры; для spin дополнительно доступен числовой размер в px.
				</Text>
			</Flex>
			{VARIANTS.map((variant) => (
				<Flex
					direction='column'
					key={variant}
					gap='sm'
				>
					<Text size='sm'>
						{`variant="${variant}" — ${variant === 'spin' ? 'круговая загрузка' : 'три точки для inline-состояний'}`}
					</Text>
					<Flex
						width='auto'
						gap='lg'
						align='center'
					>
						{SIZES.map((size) => (
							<Flex
								direction='column'
								key={size}
								gap='xs'
								align='center'
							>
								<Spinner variant={variant} size={size} />
								<Text size='xs' color='muted'>
									{size}
								</Text>
							</Flex>
						))}
					</Flex>
				</Flex>
			))}
		</Flex>
	),
	parameters: story('Все варианты во всех токенных размерах.'),
};

export const SpinSizes: Story<SpinnerProps> = {
	name: 'Variants: Spin sizes',
	render: () => (
		<Flex
			width='auto'
			gap='lg'
			align='center'
		>
			<Spinner size='sm' />
			<Spinner size='md' />
			<Spinner size='lg' />
			<Spinner size={48} />
		</Flex>
	),
	parameters: story('`spin`: токены sm/md/lg и кастомный px.'),
};

export const WithLabel: Story<SpinnerProps> = {
	name: 'Variants: With label',
	render: () => (
		<Flex direction='column' gap='md'>
			<Spinner
				variant='dots'
				size='md'
				label='Загрузка'
			/>
			<Spinner
				variant='dots'
				size='lg'
				label='Ассистент печатает'
			/>
		</Flex>
	),
	parameters: story('Подпись `label` рядом с `dots` в разных размерах.'),
};

export const UsageExample: Story<SpinnerProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Card
			style={{maxWidth: 360}}
		>
			<Card.Header>
				<Text weight='bold'>
					Сохранение отчёта
				</Text>
			</Card.Header>
			<Card.Body>
				<Flex direction='column' gap='md'>
					<Flex
						width='auto'
						gap='sm'
						align='center'
					>
						<Spinner variant='dots' size='sm' />
						<Text size='sm'>
							Отправляем данные на сервер…
						</Text>
					</Flex>
					<Button loading>
						Сохранить
					</Button>
				</Flex>
			</Card.Body>
		</Card>
	),
	parameters: story('Спиннер в карточке рядом с кнопкой в состоянии loading.'),
};

export const EdgeCases: Story<SpinnerProps> = {
	name: 'Edge cases: Long label',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 200}}
		>
			<Spinner
				variant='dots'
				label='Синхронизация данных с внешним сервисом и подготовка отчёта'
			/>
			<Spinner
				variant='spin'
				size='lg'
				label='Загрузка'
			/>
		</Flex>
	),
	parameters: story('Длинная подпись у `dots` переносится, круглый спиннер с подписью остаётся читаемым.'),
};
