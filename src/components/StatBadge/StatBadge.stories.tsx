import type {Meta} from '@storybook/react';
import React from 'react';
import {StatBadge, StatBadgeProps} from './StatBadge';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {Title} from '../Title/Title';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const TONES = [
	'neutral',
	'success',
	'warning',
	'danger'
] as const;

export default {
	title: 'altum/Components/StatBadge',
	component: StatBadge,
	tags: ['autodocs'],
	parameters: componentParameters('Компактный бейдж со статистикой: метка и числовое значение.'),
	argTypes: {
		label: {
			control: 'text',
			description: 'Метка показателя (текст или ReactNode)'
		},
		value: {
			control: 'text',
			description: 'Значение (число или строка)'
		},
		tone: {
			control: {
				type: 'select',
				options: TONES
			},
			description: 'Семантический тон',
		},
		size: {
			control: {
				type: 'select',
				options: ['md', 'sm'],
			},
			description: 'md — вертикальная метрика, sm — компактная inline-метрика',
		},
		align: {
			control: {
				type: 'select',
				options: ['start', 'center'],
			},
			description: 'Выравнивание значения и подписи',
		},
	},
} satisfies Meta<typeof StatBadge>;

export const Playground: Story<StatBadgeProps> = {
	name: 'Playground',
	args: {
		label: 'Готово',
		value: 12,
		tone: 'success',
		size: 'md',
		align: 'start',
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const AllVariants: Story<StatBadgeProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 720}}
		>
			<StorySection
				title='Тон'
				description='Тон задаёт цвет значения и подписи метрики.'
			>
				<ValueCases
					values={[
						{
							value: 'neutral',
							description: 'Нейтральная метрика без статусного акцента.',
						},
						{
							value: 'success',
							description: 'Успешный показатель.',
						},
						{
							value: 'warning',
							description: 'Показатель, требующий внимания.',
						},
						{
							value: 'danger',
							description: 'Ошибка или критическое значение.',
						},
					]}
					render={(tone) => (
						<StatBadge
							label='Метрика'
							value={42}
							tone={tone}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Размер меняет вертикальные отступы и типографику метрики.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Компактная inline-метрика.',
						},
						{
							value: 'md',
							description: 'Стандартный размер по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупная акцентная метрика.',
						},
					]}
					render={(size) => (
						<StatBadge
							label={`Размер ${size}`}
							value={42}
							size={size}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Выравнивание'
				description='`align` выравнивает значение и подпись внутри слота.'
			>
				<ValueCases
					values={[
						{
							value: 'start',
							description: 'Значение и подпись по началу — по умолчанию.',
						},
						{
							value: 'center',
							description: 'Центрированная метрика для карточек.',
						},
						{
							value: 'end',
							description: 'Правое выравнивание для таблиц и панелей.',
						},
					]}
					render={(align) => (
						<div style={{width: 220}}>
							<StatBadge
								label='Метрика'
								value={42}
								align={align}
							/>
						</div>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все тоны, размеры и выравнивания StatBadge с пояснением назначения.',
	),
};

export const Compact: Story<StatBadgeProps> = {
	name: 'Variants: Compact',
	render: () => (
		<Flex
			width='auto'
			gap='sm'
			align='center'
		>
			<StatBadge
				label='Готово'
				value={12}
				tone='success'
				size='sm'
			/>
			<StatBadge
				label='В ожидании'
				value={5}
				size='sm'
			/>
			<StatBadge
				label='KPI'
				value='1 284 700 ₽'
				size='sm'
			/>
		</Flex>
	),
	parameters: story('Компактные inline-метрики `sm` показаны отдельно от KPI-карточек.'),
};

export const EmptyAndZero: Story<StatBadgeProps> = {
	name: 'Edge cases: Empty and zero',
	render: () => (
		<Flex
			align='center'
			width='auto'
			gap='md'
			wrap
		>
			<StatBadge label='Новых' value={0} />
			<StatBadge
				label='Ошибок'
				value={0}
				tone='danger'
			/>
			<StatBadge label='—' value='—' />
		</Flex>
	),
	parameters: story('Нулевые и пустые значения.'),
};

export const OverflowText: Story<StatBadgeProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<Flex
			align='center'
			width='auto'
			gap='md'
			wrap
			style={{maxWidth: 420}}
		>
			<StatBadge
				label='Очень длинная подпись показателя за квартал'
				value={12847}
				tone='success'
			/>
		</Flex>
	),
	parameters: story('Длинная подпись показателя.'),
};

export const UsageExample: Story<StatBadgeProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Card
			style={{maxWidth: 420}}
		>
			<Card.Header>
				<Title level={4}>
					Профиль спринта
				</Title>
			</Card.Header>
			<Card.Body>
				<Flex direction='column' gap='md'>
					<Text size='sm' color='secondary'>
						Сводка по задачам текущей итерации
					</Text>
					<Flex
						align='center'
						width='auto'
						gap='md'
						wrap
					>
						<StatBadge
							label='Готово'
							value={12}
							tone='success'
						/>
						<StatBadge label='В ожидании' value={5} />
						<StatBadge
							label={(
								<span>
									Просрочено
								</span>
							)}
							value={2}
							tone='danger'
						/>
					</Flex>
				</Flex>
			</Card.Body>
		</Card>
	),
	parameters: story('Набор метрик в карточке профиля.'),
};
