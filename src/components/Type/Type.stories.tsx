import type {Meta} from '@storybook/react';
import React from 'react';
import {TYPE} from './Type';
import {Box} from '../Box/Box';
import {Text} from '../Text/Text';
import {Title} from '../Title/Title';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StoryCase, StoryCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const frame = {
	maxWidth: 480,
	padding: 'var(--altum-g-space-5)',
};

const PRESET_ROWS = [
	{
		name: 'page',
		description: 'Крупный заголовок страницы с семантическим h1.',
		content: <Title {...TYPE.page}>
			Заголовок страницы
		</Title>,
	},
	{
		name: 'modal',
		description: 'Заголовок диалога — тише и компактнее page.',
		content: <Title {...TYPE.modal}>
			Заголовок диалога
		</Title>,
	},
	{
		name: 'section',
		description: 'Заголовок секции внутри страницы.',
		content: <Title {...TYPE.section}>
			Заголовок секции
		</Title>,
	},
	{
		name: 'card',
		description: 'Заголовок карточки — самый компактный из заголовков.',
		content: <Title {...TYPE.card}>
			Заголовок карточки
		</Title>,
	},
	{
		name: 'control',
		description: 'Подпись контрола формы.',
		content: <Text {...TYPE.control}>
			Подпись контрола
		</Text>,
	},
	{
		name: 'eyebrow',
		description: 'Надзаголовок раздела: uppercase, muted.',
		content: <Text {...TYPE.eyebrow}>
			Раздел настроек
		</Text>,
	},
	{
		name: 'kpi',
		description: 'KPI-значение: крупный semibold с tabular-nums.',
		content: <Text {...TYPE.kpi}>
			128 640 ₽
		</Text>,
	},
	{
		name: 'lead',
		description: 'Вводный абзац экрана.',
		content: (
			<Text {...TYPE.lead}>
				Вводный абзац экрана.
			</Text>
		),
	},
	{
		name: 'body',
		description: 'Основной текст абзаца.',
		content: (
			<Text {...TYPE.body}>
				Основной текст с описанием сценария.
			</Text>
		),
	},
	{
		name: 'subtitle',
		description: 'Уточнение под заголовком.',
		content: (
			<Text {...TYPE.subtitle}>
				Уточнение под заголовком.
			</Text>
		),
	},
	{
		name: 'label',
		description: 'Метка поля или контрола.',
		content: <Text {...TYPE.label}>
			Метка поля
		</Text>,
	},
	{
		name: 'caption',
		description: 'Метаданные и пояснения мелким кеглем.',
		content: (
			<Text {...TYPE.caption}>
				Метаданные и пояснения
			</Text>
		),
	},
];

export default {
	title: 'altum/Components/Type',
	tags: ['autodocs'],
	parameters: componentParameters(
		'Пресеты TYPE для Title и Text. Гайд — история Guide.',
	),
} satisfies Meta;

export const Playground: Story<object> = {
	name: 'Playground',
	render: () => (
		<Flex
			direction='column'
			gap='sm'
			style={{maxWidth: 480}}
		>
			<Title {...TYPE.page}>
				Настройки
			</Title>
			<Text {...TYPE.lead}>
				Профиль, доступ и уведомления.
			</Text>
		</Flex>
	),
	parameters: story('Заголовок экрана и вводный абзац через пресеты TYPE.'),
};

export const Variants: Story<object> = {
	name: 'Variants: All presets',
	render: () => (
		<StoryCases
			columns={2}
			style={{maxWidth: 560}}
		>
			{PRESET_ROWS.map((row) => (
				<StoryCase
					key={row.name}
					title={row.name}
					description={row.description}
				>
					{row.content}
				</StoryCase>
			))}
		</StoryCases>
	),
	parameters: story('Все 12 ролей `TYPE`: заголовки для `Title`, остальные для `Text`.'),
};

export const Guide: Story<object> = {
	name: 'Compositions: Guide',
	render: () => (
		<Flex
			direction='column'
			gap='lg'
			style={{maxWidth: 640}}
		>
			<Flex direction='column' gap='xs'>
				<Text {...TYPE.caption}>
					Экран
				</Text>
				<Box
					variant='plain'
					border={false}
					shadow='none'
					style={frame}
				>
					<Flex direction='column' gap='sm'>
						<Title {...TYPE.page}>
							Настройки
						</Title>
						<Text {...TYPE.lead}>
							Профиль, доступ и уведомления команды.
						</Text>
						<Title {...TYPE.section}>
							Оплата
						</Title>
						<Text {...TYPE.subtitle}>
							Способ списания и закрывающие документы.
						</Text>
						<Text {...TYPE.body}>
							Счёт выставляется первого числа. Закрывающие документы приходят на почту владельца.
						</Text>
						<Text {...TYPE.caption}>
							Следующее списание — 1 ноября
						</Text>
					</Flex>
				</Box>
			</Flex>
			<Flex direction='column' gap='xs'>
				<Text {...TYPE.caption}>
					Диалог и карточка
				</Text>
				<Box
					variant='elevated'
					style={frame}
				>
					<Flex direction='column' gap='sm'>
						<Title {...TYPE.modal}>
							Удалить проект
						</Title>
						<Text {...TYPE.subtitle}>
							Восстановить его будет нельзя.
						</Text>
						<Title {...TYPE.card}>
							Счета
						</Title>
						<Text {...TYPE.body}>
							Три неоплаченных счёта за сентябрь.
						</Text>
						<Text {...TYPE.label}>
							Команда
						</Text>
						<Text {...TYPE.caption}>
							12 человек · обновлено сегодня
						</Text>
					</Flex>
				</Box>
			</Flex>
		</Flex>
	),
	parameters: story(
		'Один заголовок экрана. Диалог тише страницы, карточка тише секции. Пояснение — subtitle, длинный текст — body, мета — caption.',
	),
};

export const EdgeCases: Story<object> = {
	name: 'Edge cases: Long text in a narrow column',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 220}}
		>
			<Text {...TYPE.eyebrow}>
				Квартальный отчёт
			</Text>
			<Title {...TYPE.page}>
				Очень длинный заголовок страницы, который переносится на несколько строк
			</Title>
			<Text {...TYPE.lead}>
				Вводный текст тоже переносится и не выходит за пределы узкой колонки.
			</Text>
			<Text {...TYPE.caption}>
				12 человек · обновлено сегодня
			</Text>
		</Flex>
	),
	parameters: story('Роли TYPE в узкой колонке: длинные заголовок и вводный текст переносятся.'),
};
