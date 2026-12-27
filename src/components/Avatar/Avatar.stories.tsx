import type {Meta} from '@storybook/react';
import React from 'react';
import {Avatar, AvatarGroup, AvatarProps} from './Avatar';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {Title} from '../Title/Title';
import {demoThumb} from '../../storybook/demoImages';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const SIZES = [
	'xs',
	'sm',
	'md',
	'lg',
	'xl'
] as const;

const STATUSES = [
	'online',
	'offline',
	'busy',
	'away'
] as const;

export default {
	title: 'altum/Components/Avatar',
	component: Avatar,
	tags: ['autodocs'],
	parameters: componentParameters('Аватар пользователя с инициалами или изображением, а также группа аватаров.'),
	argTypes: {
		name: {
			control: 'text',
			description: 'Имя для генерации инициалов'
		},
		size: {
			control: {
				type: 'select',
				options: [...SIZES],
			},
			description: 'Именованный размер (или число px в коде)',
		},
		src: {
			control: 'text',
			description: 'URL изображения'
		},
		status: {
			control: {
				type: 'select',
				options: [undefined, ...STATUSES],
			},
			description: 'Кольцо статуса',
		},
	},
} satisfies Meta<typeof Avatar>;

export const Playground: Story<AvatarProps> = {
	name: 'Playground',
	args: {
		name: 'Алексей Иванов',
		size: 'md',
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const AllVariants: Story<AvatarProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 720}}
		>
			<StorySection
				title='Форма'
				description='Круглая форма — стандарт; rounded повторяет скругление карточек и панелей.'
			>
				<ValueCases
					values={[
						{
							value: 'circle',
							description: 'Круглый аватар по умолчанию.',
						},
						{
							value: 'rounded',
							description: 'Скруглённый квадрат для карточек и списков.',
						},
					]}
					render={(shape) => (
						<Avatar
							name='Алексей Иванов'
							shape={shape}
							status='online'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размеры'
				description='Именованная шкала от компактных подписей до крупных профилей.'
			>
				<ValueCases
					values={[
						{
							value: 'xs',
							description: 'Самый компактный размер для плотных списков.',
						},
						{
							value: 'sm',
							description: 'Малый аватар в строках и таблицах.',
						},
						{
							value: 'md',
							description: 'Стандартный размер по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупный аватар для шапок и карточек.',
						},
						{
							value: 'xl',
							description: 'Максимальный именованный размер для профиля.',
						},
					]}
					render={(size) => (
						<Avatar
							name='Мария Сидорова'
							size={size}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Содержимое'
				description='Источником может быть изображение, инициалы или fallback-иконка.'
			>
				<ValueCases
					values={[
						{
							value: 'initials',
							description: 'Инициалы из имени и фамилии.',
						},
						{
							value: 'photo',
							description: 'Изображение пользователя с ленивой загрузкой.',
						},
						{
							value: 'icon',
							description: 'Иконка пользователя, если имя и фото не заданы.',
						},
					]}
					render={(content) => (
						content === 'photo'
							? <Avatar src={demoThumb(1)} name='Алексей Иванов' />
							: content === 'icon'
								? <Avatar />
								: <Avatar name='Мария Сидорова' />
					)}
				/>
			</StorySection>
			<StorySection
				title='Статус'
				description='Кольцо статуса добавляет семантику присутствия без отдельной подписи.'
			>
				<ValueCases
					values={[
						{
							value: 'online',
							description: 'Пользователь в сети.',
						},
						{
							value: 'away',
							description: 'Отошёл или неактивен.',
						},
						{
							value: 'busy',
							description: 'Занят или не принимает уведомления.',
						},
						{
							value: 'offline',
							description: 'Не в сети.',
						},
					]}
					render={(status) => (
						<Avatar
							name='Алексей Иванов'
							status={status}
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Формы, размеры, источники содержимого и статусы Avatar с пояснением каждого варианта.',
	),
};

export const Sizes: Story<AvatarProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			align='center'
		>
			{SIZES.map((size) => (
				<Avatar
					key={size}
					name={size.toUpperCase()}
					size={size}
				/>
			))}
		</Flex>
	),
	parameters: story('Именованные размеры xs … xl.'),
};

export const NumericSize: Story<AvatarProps> = {
	name: 'Variants: Numeric size',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			align='center'
		>
			<Avatar name='64' size={64} />
			<Avatar name='80' size={80} />
		</Flex>
	),
	parameters: story('Произвольный размер в пикселях (`size={64}`).'),
};

export const StatusRing: Story<AvatarProps> = {
	name: 'Variants: Status ring',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			align='center'
			wrap
		>
			{STATUSES.map((status) => (
				<Avatar
					key={status}
					name={status}
					status={status}
				/>
			))}
		</Flex>
	),
	parameters: story('Кольцо статуса: online / offline / busy / away.'),
};

export const Fallback: Story<AvatarProps> = {
	name: 'Edge cases: Fallback',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			align='center'
		>
			<Avatar />
			<Avatar name='ЕдинственноеИмя' />
			<Avatar src='/missing-avatar.png' name='Битый URL' />
		</Flex>
	),
	parameters: story('Иконка без имени, инициалы из одного слова, fallback при битом src.'),
};

export const OverflowName: Story<AvatarProps> = {
	name: 'Edge cases: Overflow name',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			align='center'
		>
			<Avatar name='Анна-Мария Константинопольская' />
			<Avatar name='🚀' />
		</Flex>
	),
	parameters: story('Длинное составное имя (первые две части) и нестандартный глиф.'),
};

export const AvatarPile: Story<AvatarProps> = {
	name: 'Compositions: Avatar pile',
	render: () => (
		<AvatarGroup>
			<Avatar name='Алексей Иванов' />
			<Avatar name='Мария Сидорова' />
			<Avatar name='Иван Петров' />
			<Avatar name='Ольга К.' />
		</AvatarGroup>
	),
	parameters: story('Группа перекрывающихся аватаров.'),
};

export const UsageExample: Story<AvatarProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<div style={{maxWidth: 360}}>
			<Card>
				<Flex
					width='auto'
					gap='md'
					align='center'
				>
					<Avatar
						name='Алексей Иванов'
						size='lg'
						status='online'
					/>
					<Flex direction='column' gap='none'>
						<Title level={4}>
							Алексей Иванов
						</Title>
						<Text size='sm' color='secondary'>
							Продуктовый дизайнер
						</Text>
					</Flex>
				</Flex>
			</Card>
		</div>
	),
	parameters: story('Карточка профиля: аватар, статус и текстовый блок.'),
};
