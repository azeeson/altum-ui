import type {Meta} from '@storybook/react';
import React from 'react';
import {Separator, type SeparatorProps} from './Separator';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {Card} from '../Card/Card';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

const SPACES = [
	'none',
	'xs',
	'sm',
	'md',
	'lg',
	'xl'
] as const;

export default {
	title: 'altum/Components/Separator',
	component: Separator,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Разделитель: horizontal / vertical, опциональный текст, отступы start / end.',
	),
	argTypes: {
		orientation: {
			control: {
				type: 'select',
				options: ['horizontal', 'vertical']
			},
		},
		decorative: {control: 'boolean'},
		start: {
			control: {
				type: 'select',
				options: [...SPACES],
			},
		},
		end: {
			control: {
				type: 'select',
				options: [...SPACES],
			},
		},
		children: {
			control: 'text',
			description: 'Текст на линии',
		},
	},
} satisfies Meta<typeof Separator>;

export const Playground: Story<SeparatorProps> = {
	name: 'Playground',
	render: (args) => (
		<div style={{maxWidth: 320}}>
			<Text>
				Верхний блок
			</Text>
			<Separator {...args} />
			<Text>
				Нижний блок
			</Text>
		</div>
	),
	args: {
		orientation: 'horizontal',
		decorative: false,
		start: 'md',
		end: 'md',
	},
	parameters: story('Горизонтальный разделитель с отступами `start` / `end`.'),
};

export const WithLabel: Story<SeparatorProps> = {
	name: 'Variants: With label',
	render: () => (
		<Flex
			direction='column'
			gap='none'
			style={{maxWidth: 360}}
		>
			<Text>
				Войти через email
			</Text>
			<Separator start='md' end='md'>
				или
			</Separator>
			<Text>
				Продолжить с Google
			</Text>
		</Flex>
	),
	parameters: story('Текст на линии (бывший Spacer).'),
};

export const Vertical: Story<SeparatorProps> = {
	name: 'Variants: Vertical',
	render: () => (
		<Flex
			width='auto'
			gap='none'
			align='center'
			style={{height: 40}}
		>
			<Text>
				Профиль
			</Text>
			<Separator
				orientation='vertical'
				start='sm'
				end='sm'
			/>
			<Text>
				Настройки
			</Text>
			<Separator
				orientation='vertical'
				start='sm'
				end='sm'
				decorative
			/>
			<Text>
				Выход
			</Text>
		</Flex>
	),
	parameters: story('Вертикальный разделитель с inline-отступами.'),
};

export const VerticalWithLabel: Story<SeparatorProps> = {
	name: 'Variants: Vertical with label',
	render: () => (
		<div style={{
			display: 'flex',
			height: 160,
			gap: 'var(--altum-g-space-3)',
		}}
		>
			<Text>
				A
			</Text>
			<Separator
				orientation='vertical'
				start='sm'
				end='sm'
			>
				и
			</Separator>
			<Text>
				B
			</Text>
		</div>
	),
	parameters: story('Вертикаль с подписью на линии.'),
};

export const SpacingScale: Story<SeparatorProps> = {
	name: 'Variants: Spacing scale',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 360}}
		>
			{SPACES.map((space) => (
				<Flex
					direction='column'
					key={space}
					gap='none'
				>
					<Text size='xs' color='muted'>
						start/end=
						{space}
					</Text>
					<Text size='sm'>
						До
					</Text>
					<Separator
						start={space}
						end={space}
					/>
					<Text size='sm'>
						После
					</Text>
				</Flex>
			))}
		</Flex>
	),
	parameters: story('Шкала отступов `start` / `end`.'),
};

export const UsageExample: Story<SeparatorProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<div style={{maxWidth: 400}}>
			<Card>
				<Flex direction='column' gap='none'>
					<Text size='sm' weight='medium'>
						Аккаунт
					</Text>
					<Text size='xs' color='muted'>
						Личные данные и безопасность
					</Text>
					<Separator start='md' end='md' />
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
							Сменить пароль
						</Button>
						<Button
							size='sm'
							tone='neutral'
							appearance='ghost'
						>
							Сессии
						</Button>
					</Flex>
				</Flex>
			</Card>
		</div>
	),
	parameters: story('Разделитель секций внутри карточки настроек.'),
};

export const EdgeCases: Story<SeparatorProps> = {
	name: 'Edge cases: Long label',
	render: () => (
		<Flex
			direction='column'
			gap='sm'
			style={{maxWidth: 220}}
		>
			<Text size='sm'>
				До разделителя
			</Text>
			<Separator start='sm' end='sm'>
				Очень длинная подпись на линии разделителя, которая должна переноситься
			</Separator>
			<Text size='sm'>
				После разделителя
			</Text>
		</Flex>
	),
	parameters: story('Длинный текст на линии в узкой колонке.'),
};
