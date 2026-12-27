import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Progress, ProgressCircle, ProgressProps} from './Progress';
import {Button} from '../Button/Button';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/Progress',
	component: Progress,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Линейный и круговой прогресс: determinate / indeterminate, label / valueText.',
	),
	argTypes: {
		percentage: {
			control: {
				type: 'range',
				min: 0,
				max: 100,
			},
			description: 'Процент 0–100',
		},
		indeterminate: {
			control: 'boolean',
			description: 'Неопределённый прогресс',
		},
		label: {
			control: 'text',
		},
		valueText: {
			control: 'text',
			description: 'Подпись значения (вместо %)',
		},
		showValueText: {
			control: 'boolean',
		},
		size: {
			control: {
				type: 'select',
				options: ['sm', 'md', 'lg'],
			},
		},
		tone: {
			control: {
				type: 'select',
				options: [
					'auto',
					'brand',
					'success',
					'warning',
					'danger',
					'info',
				],
			},
		},
	},
} satisfies Meta<typeof Progress>;

export const Playground: Story<ProgressProps> = {
	name: 'Playground',
	render: (args) => (
		<div style={{maxWidth: 320}}>
			<Progress {...args} />
		</div>
	),
	args: {
		percentage: 65,
		label: 'Загрузка',
		indeterminate: false,
		showValueText: true,
		size: 'md',
		tone: 'auto',
	},
	parameters: story('Определённое значение с лейблом и %-valueText.'),
};

export const Sizes: Story<ProgressProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 320}}
		>
			{(['sm', 'md', 'lg'] as const).map((size) => (
				<Progress
					key={size}
					percentage={40}
					size={size}
					label={size}
				/>
			))}
		</Flex>
	),
	parameters: story('Толщина линии sm / md / lg.'),
};

export const Variants: Story<ProgressProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 640}}
		>
			<StorySection
				title='Тон'
				description='Тон задаёт цвет заполнения и семантику прогресса.'
			>
				<ValueCases
					values={[
						{
							value: 'auto',
							description: 'Автоматический тон: brand до 100%, success на 100%.',
						},
						{
							value: 'brand',
							description: 'Акцентный brand для основного прогресса.',
						},
						{
							value: 'info',
							description: 'Информационный прогресс.',
						},
						{
							value: 'success',
							description: 'Успешное завершение операции.',
						},
						{
							value: 'warning',
							description: 'Прогресс, требующий внимания.',
						},
						{
							value: 'danger',
							description: 'Ошибка или критический прогресс.',
						},
					]}
					render={(tone) => (
						<Progress
							percentage={tone === 'auto' ? 100 : 65}
							tone={tone}
							label={`tone="${tone}"`}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Толщина линии синхронизирована с плотностью соседних контролов.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Тонкая линия для плотных списков.',
						},
						{
							value: 'md',
							description: 'Стандартная толщина по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупная линия для акцентных карточек.',
						},
					]}
					render={(size) => (
						<Progress
							percentage={60}
							size={size}
							label={`Размер ${size}`}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Состояние'
				description='Определённый прогресс показывает процент, indeterminate — анимированную линию без значения.'
			>
				<ValueCases
					values={[
						{
							value: 'determinate',
							description: 'Известный процент с подписью значения.',
						},
						{
							value: 'indeterminate',
							description: 'Неопределённая длительность операции.',
						},
					]}
					render={(state) => (
						<Progress
							percentage={state === 'determinate' ? 60 : undefined}
							indeterminate={state === 'indeterminate'}
							label={state === 'indeterminate' ? 'Синхронизация…' : 'Загрузка'}
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все шесть тонов, размеры и определенное/неопределенное состояние Progress.',
	),
};

export const Indeterminate: Story<ProgressProps> = {
	name: 'Variants: Indeterminate',
	render: () => (
		<div style={{maxWidth: 320}}>
			<Progress indeterminate label='Синхронизация…' />
		</div>
	),
	parameters: story('Неопределённый прогресс.'),
};

export const Empty: Story<ProgressProps> = {
	name: 'Edge cases: Empty',
	render: () => (
		<div style={{maxWidth: 320}}>
			<Progress
				percentage={0}
				label='Ожидание'
			/>
		</div>
	),
	parameters: story('Нулевое значение.'),
};

export const OverflowLabel: Story<ProgressProps> = {
	name: 'Edge cases: Overflow label',
	render: () => (
		<div style={{maxWidth: 240}}>
			<Progress
				percentage={42}
				label='Загрузка ежеквартального финансового отчёта с приложениями'
				valueText='4 из 12 файлов'
			/>
		</div>
	),
	parameters: story('Длинный label и кастомный valueText.'),
};

export const Circular: Story<ProgressProps> = {
	name: 'Variants: Circular',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			align='center'
		>
			<ProgressCircle percentage={45} label='CPU' />
			<ProgressCircle percentage={85} diameter={70} />
			<ProgressCircle
				indeterminate
				diameter={56}
				label='Ожидание'
				showValueText={false}
			/>
		</Flex>
	),
	parameters: story('ProgressCircle в публичном API.'),
};

export const CircularSizes: Story<ProgressProps> = {
	name: 'Variants: Circular sizes',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			align='end'
		>
			<ProgressCircle
				percentage={60}
				size='sm'
				label='sm'
			/>
			<ProgressCircle
				percentage={60}
				size='md'
				label='md'
			/>
			<ProgressCircle
				percentage={60}
				size='lg'
				label='lg'
			/>
		</Flex>
	),
	parameters: story('Диаметры круга по size.'),
};

export const Interaction: Story<ProgressProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [value, setValue] = useState(20);
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 320}}
			>
				<Progress
					percentage={value}
					label='Загрузка'
				/>
				<Flex
					align='center'
					width='auto'
					gap='sm'
				>
					<Button
						size='sm'
						tone='neutral'
						appearance='outline'
						onClick={() => setValue((n) => Math.max(0, n - 15))}
					>
						−15%
					</Button>
					<Button
						size='sm'
						onClick={() => setValue((n) => Math.min(100, n + 15))}
					>
						+15%
					</Button>
				</Flex>
			</Flex>
		);
	},
	play: async ({canvasElement}) => {
		const plus = Array.from(canvasElement.querySelectorAll('button'))
			.find((el) => el.textContent?.includes('+15%'));
		if (!(plus instanceof HTMLButtonElement)) {
			throw new Error('Не найдена кнопка увеличения прогресса');
		}
		plus.click();
		plus.click();
	},
	parameters: story('Play: два клика +15% (20 → 50).'),
};

export const UsageExample: Story<ProgressProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Card
			variant='outlined'
			style={{maxWidth: 360}}
		>
			<Card.Header>
				<Text weight='bold'>
					Экспорт отчёта
				</Text>
			</Card.Header>
			<Card.Body>
				<Flex direction='column' gap='md'>
					<Progress
						percentage={72}
						label='PDF'
						size='sm'
					/>
					<Progress
						percentage={40}
						label='CSV'
						size='sm'
						tone='info'
					/>
				</Flex>
			</Card.Body>
		</Card>
	),
	parameters: story('Несколько Progress в карточке экспорта.'),
};
