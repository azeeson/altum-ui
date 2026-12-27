import type {Meta} from '@storybook/react';
import React from 'react';
import {Marker, MarkerProps} from './Marker';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {Spinner} from '../Spinner/Spinner';
import {IconSearch} from '../../icons/icons/IconSearch';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const LONG_TEXT = 'Найдено 128 результатов по очень длинному запросу «ежеквартальный финансовый отчёт с приложениями»';

export default {
	title: 'altum/Components/Marker',
	component: Marker,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Inline-маркер в ленте: статус, системная заметка, bordered-row или labeled separator.',
	),
	argTypes: {
		variant: {
			control: {
				type: 'select',
				options: [
					'default',
					'separator',
					'note',
					'row'
				],
			},
			description: 'Внешний вид маркера',
		},
		shimmer: {
			control: 'boolean',
			description: 'Мерцание текста (loading / searching)',
		},
		children: {
			control: 'text',
			description: 'Текст маркера',
		},
	},
} satisfies Meta<typeof Marker>;

export const Playground: Story<MarkerProps> = {
	name: 'Playground',
	args: {
		variant: 'default',
		shimmer: false,
		children: 'Просмотрено 4 файла',
	},
	render: (args) => (
		<Marker
			{...args}
			icon={args.icon ?? <IconSearch size={14} />}
		>
			{args.children}
		</Marker>
	),
	parameters: story('Базовый маркер с иконкой поиска. Controls меняют variant / shimmer / текст.'),
};

export const Status: Story<MarkerProps> = {
	name: 'Variants: Status',
	render: () => (
		<Marker
			role='status'
			icon={<Spinner size={14} />}
			shimmer
		>
			Ищем совпадения…
		</Marker>
	),
	parameters: story('role=status со спиннером и shimmer-анимацией текста.'),
};

export const Separator: Story<MarkerProps> = {
	name: 'Variants: Separator',
	render: () => (
		<Marker variant='separator'>
			Сегодня
		</Marker>
	),
	parameters: story('Подпись на линии-разделителе.'),
};

export const NoteAndRow: Story<MarkerProps> = {
	name: 'Compositions: Note and row',
	render: () => (
		<Flex
			direction='column'
			gap='sm'
			style={{maxWidth: 360}}
		>
			<Marker variant='note'>
				Сообщение отредактировано
			</Marker>
			<Marker variant='row' icon={<IconSearch size={14} />}>
				Найдено 12 результатов по запросу «календарь»
			</Marker>
		</Flex>
	),
	parameters: story('Варианты note (мягкий info-блок) и row (bordered строка).'),
};

export const Variants: Story<MarkerProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 640}}
		>
			<StorySection
				title='Вариант'
				description='Вариант определяет роль маркера в композиции: акцент, разделитель, заметка или строка.'
			>
				<ValueCases
					values={[
						{
							value: 'default',
							description: 'Системная заметка с иконкой в строке.',
						},
						{
							value: 'separator',
							description: 'Подпись на линии-разделителе.',
						},
						{
							value: 'note',
							description: 'Мягкий info-блок для пояснения.',
						},
						{
							value: 'row',
							description: 'Bordered-строка для списка или таблицы.',
						},
					]}
					render={(variant) => (
						<Marker
							variant={variant}
							icon={<IconSearch size={14} />}
						>
							variant=&quot;
							{variant}
							&quot;
						</Marker>
					)}
				/>
			</StorySection>
			<StorySection
				title='Состояние'
				description='`shimmer` показывает состояние поиска или загрузки.'
			>
				<ValueCases
					values={[
						{
							value: 'static',
							description: 'Статичный маркер без анимации.',
						},
						{
							value: 'loading',
							description: 'Мерцающий текст для loading / searching.',
						},
					]}
					render={(state) => (
						<Marker
							variant='default'
							shimmer={state === 'loading'}
							icon={<IconSearch size={14} />}
						>
							{state === 'loading' ? 'Поиск…' : 'Статичная заметка'}
						</Marker>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все четыре варианта и состояние shimmer с пояснениями для каждого.',
	),
};

export const OverflowText: Story<MarkerProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 280}}>
			<Marker
				variant='row'
				icon={<IconSearch size={14} />}
			>
				{LONG_TEXT}
			</Marker>
		</div>
	),
	parameters: story('Длинный текст в узкой колонке.'),
};

export const UsageExample: Story<MarkerProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Card
			variant='outlined'
			style={{maxWidth: 400}}
		>
			<Card.Header>
				<Text weight='bold'>
					Лента
				</Text>
			</Card.Header>
			<Card.Body>
				<Flex direction='column' gap='sm'>
					<Text size='sm'>
						Файл contract.pdf добавлен в проект.
					</Text>
					<Marker variant='separator'>
						Сегодня
					</Marker>
					<Text size='sm'>
						Комментарий от Анны.
					</Text>
					<Marker
						variant='note'
						icon={<IconSearch size={14} />}
					>
						Системная заметка: индекс обновлён
					</Marker>
				</Flex>
			</Card.Body>
		</Card>
	),
	parameters: story('Маркеры как разделители и системные заметки в ленте Card.'),
};
