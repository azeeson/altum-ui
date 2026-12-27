import type {Meta} from '@storybook/react';
import React from 'react';
import {ButtonIcon, type ButtonIconProps} from './ButtonIcon';
import {Card} from '../Card/Card';
import {Flex} from '../Flex';
import {TextField} from '../TextField/TextField';
import {Tooltip} from '../Tooltip/Tooltip';
import {IconCross} from '../../icons/icons/IconCross';
import {IconMenu} from '../../icons/icons/IconMenu';
import {IconPlus} from '../../icons/icons/IconPlus';
import {IconSearch} from '../../icons/icons/IconSearch';
import {IconTrash} from '../../icons/icons/IconTrash';
import {componentParameters, story, Story} from '../../storybook/meta';
import {
	StorySection,
	ToneAppearanceCases,
	ValueCases,
} from '../../storybook/showcase';

const TONES = [
	'neutral',
	'brand',
	'success',
	'info',
	'warning',
	'danger',
] as const;

const APPEARANCES = [
	'solid',
	'soft',
	'outline',
	'ghost',
] as const;

const SIZES = ['sm', 'md', 'lg'] as const;

export default {
	title: 'altum/Components/ButtonIcon',
	component: ButtonIcon,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Кнопка только с иконкой: тонкий proxy над `Button` с `iconOnly`. '
		+ 'Обязательный `aria-label` — доступное имя для скринридера.',
	),
	argTypes: {
		tone: {
			control: {
				type: 'select',
				options: [...TONES],
			},
			description: 'Семантический тон',
		},
		appearance: {
			control: {
				type: 'select',
				options: [...APPEARANCES],
			},
			description: 'Поверхность кнопки',
		},
		size: {
			control: {
				type: 'select',
				options: [...SIZES],
			},
			description: 'Размер кнопки',
		},
		shape: {
			control: {
				type: 'select',
				options: ['default', 'square', 'circle'],
			},
			description: 'Геометрия кнопки',
		},
		disabled: {
			control: 'boolean',
			description: 'Заблокированное состояние',
		},
		loading: {
			control: 'boolean',
			description: 'Состояние загрузки',
		},
		bleed: {
			control: {
				type: 'select',
				options: [
					'none',
					'sm',
					'md',
					'lg'
				],
			},
			description: 'Оптический выступ ghost-кнопки в плотном ряду',
		},
		icon: {control: false},
	},
} satisfies Meta<typeof ButtonIcon>;

export const Playground: Story<ButtonIconProps> = {
	name: 'Playground',
	args: {
		'aria-label': 'Добавить',
		tone: 'neutral',
		appearance: 'ghost',
		size: 'md',
		shape: 'default',
		disabled: false,
		loading: false,
	},
	render: (args) => (
		<ButtonIcon
			{...args}
			icon={<IconPlus size={18} />}
		/>
	),
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Variants: Story<ButtonIconProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 860}}
		>
			<StorySection
				title='Тон × поверхность'
				description='Icon-only кнопка наследует общий рецепт surfaceRecipe; обязательный `aria-label` задаёт доступное имя.'
			>
				<ToneAppearanceCases
					render={({tone, appearance}) => (
						<ButtonIcon
							tone={tone}
							appearance={appearance}
							aria-label={`tone=${tone}, appearance=${appearance}`}
							icon={<IconPlus size={18} />}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Размер меняет кнопку и оптический размер иконки.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: '32px — компактный toolbar.',
						},
						{
							value: 'md',
							description: '36px — стандартный размер по умолчанию.',
						},
						{
							value: 'lg',
							description: '42px — крупная тач-мишень.',
						},
					]}
					render={(size) => (
						<ButtonIcon
							size={size}
							aria-label={`Размер ${size}`}
							icon={<IconPlus size={size === 'sm' ? 14 : size === 'lg' ? 20 : 18} />}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Форма'
				description='`shape` меняет геометрию icon-only кнопки.'
			>
				<ValueCases
					values={[
						{
							value: 'default',
							description: 'Обычная прямоугольная кнопка с радиусом контрола.',
						},
						{
							value: 'square',
							description: 'Квадратная кнопка для плотных рядов.',
						},
						{
							value: 'circle',
							description: 'Круглая кнопка для одиночного действия.',
						},
					]}
					render={(shape) => (
						<ButtonIcon
							shape={shape}
							aria-label={`Форма ${shape}`}
							icon={<IconSearch size={18} />}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Состояния'
				description='Disabled и loading сохраняют геометрию кнопки и семантику доступности.'
			>
				<ValueCases
					values={[
						{
							value: 'default',
							description: 'Обычное состояние: действие доступно.',
						},
						{
							value: 'disabled',
							description: 'Недоступное действие: клики заблокированы.',
						},
						{
							value: 'loading',
							description: 'Загрузка: спиннер вместо иконки, клики заблокированы.',
						},
					]}
					render={(state) => (
						<ButtonIcon
							disabled={state === 'disabled'}
							loading={state === 'loading'}
							aria-label={`Состояние ${state}`}
							icon={<IconPlus size={18} />}
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Полный набор визуальных осей ButtonIcon: тон, поверхность, размер, форма и состояния.',
	),
};

export const Shapes: Story<ButtonIconProps> = {
	name: 'Variants: Optical bleed',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 420}}
		>
			<StorySection
				title='Оптический bleed'
				description='`bleed` выносит ghost-кнопку за ось контента в плотном toolbar-ряду.'
			>
				<ValueCases
					values={[
						{
							value: 'none',
							description: 'Без выступа — обычное положение.',
						},
						{
							value: 'sm',
							description: 'Малый выступ для плотных рядов.',
						},
						{
							value: 'md',
							description: 'Средний выступ — стандартная плотная компоновка.',
						},
						{
							value: 'lg',
							description: 'Большой выступ для широких панелей.',
						},
					]}
					render={(bleed) => (
						<ButtonIcon
							bleed={bleed}
							tone='neutral'
							appearance='ghost'
							aria-label={`Bleed ${bleed}`}
							icon={<IconMenu size={18} />}
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Дополнительная ось ButtonIcon: оптический bleed в ghost-состоянии.',
	),
};

export const Compositions: Story<ButtonIconProps> = {
	name: 'Compositions: Toolbar',
	render: () => (
		<Card style={{maxWidth: 520}}>
			<Card.Body>
				<Flex
					align='center'
					gap='sm'
				>
					<TextField
						aria-label='Поиск по задачам'
						placeholder='Поиск по задачам'
						prefix={<IconSearch size={16} />}
						width='full'
					/>
					<Tooltip content='Фильтры'>
						{(props, ref) => (
							<ButtonIcon
								{...props}
								rootRef={ref}
								aria-label='Фильтры'
								icon={<IconMenu size={18} />}
							/>
						)}
					</Tooltip>
					<Tooltip content='Добавить задачу'>
						{(props, ref) => (
							<ButtonIcon
								{...props}
								rootRef={ref}
								aria-label='Добавить задачу'
								icon={<IconPlus size={18} />}
							/>
						)}
					</Tooltip>
				</Flex>
			</Card.Body>
		</Card>
	),
	parameters: story('Icon-only действия в toolbar рядом с полем и `Tooltip`.'),
};

export const EdgeCases: Story<ButtonIconProps> = {
	name: 'Edge cases: Disabled and loading',
	render: () => (
		<Flex
			align='center'
			width='auto'
			gap='sm'
			wrap
		>
			<ButtonIcon
				aria-label='Удалить'
				tone='danger'
				appearance='soft'
				icon={<IconTrash size={18} />}
			/>
			<ButtonIcon
				aria-label='Заблокировано'
				icon={<IconCross size={18} />}
				disabled
			/>
			<ButtonIcon
				aria-label='Сохранение'
				icon={<IconPlus size={18} />}
				loading
			/>
			<ButtonIcon
				aria-label='Очень длинное доступное имя кнопки только с иконкой'
				tone='neutral'
				appearance='outline'
				shape='circle'
				icon={<IconPlus size={18} />}
			/>
		</Flex>
	),
	parameters: story('`disabled`, `loading` и длинный `aria-label` при icon-only кнопке.'),
};
