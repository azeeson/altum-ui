import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Card, CardProps} from './Card';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {Badge} from '../Badge/Badge';
import {Grid} from '../Grid/Grid';
import {Media} from '../Media/Media';
import {demoImage} from '../../storybook/demoImages';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const LONG_BODY = 'Элементы базы данных прошли проверку целостности, но отчёт содержит очень длинное описание, которое проверяет переполнение карточки и перенос строк. '.repeat(3);

export default {
	title: 'altum/Components/Card',
	component: Card,
	tags: ['autodocs'],
	parameters: componentParameters('Контейнер с секциями Header / Body / Footer / Media, слотами загрузки и интерактивностью.'),
	argTypes: {
		variant: {
			control: {
				type: 'select',
				options: ['outlined', 'elevated'],
			},
			description: 'Вариант поверхности',
		},
		hoverable: {
			control: 'boolean',
			description: '@deprecated: интерактивность включается onClick / href',
		},
		loading: {
			control: {
				type: 'select',
				options: [false, 'spinner', 'skeleton'],
			},
			description: 'spinner — Spinner поверх контента; skeleton — замена Card.Body',
		},
		radius: {
			control: {
				type: 'select',
				options: [
					'none',
					'sm',
					'md',
					'lg'
				],
			},
			description: 'Радиус скругления',
		},
		onClick: {
			action: 'onClick',
			description: 'Клик по карточке (корень станет button)',
		},
	},
} satisfies Meta<typeof Card>;

export const Playground: Story<CardProps> = {
	name: 'Playground',
	render: (args) => (
		<div style={{maxWidth: '350px'}}>
			<Card {...args}>
				<Card.Header>
					Базовый отчёт
				</Card.Header>
				<Card.Body>
					<Text size='sm'>
						Элементы базы данных прошли проверку целостности.
					</Text>
				</Card.Body>
				<Card.Footer>
					<Text size='xs'>
						Обновлено 5 минут назад
					</Text>
				</Card.Footer>
			</Card>
		</div>
	),
	args: {
		hoverable: false,
		loading: false,
		variant: 'outlined',
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const HoverableCard: Story<CardProps> = {
	name: 'Variants: Hoverable card',
	render: () => (
		<div style={{maxWidth: '350px'}}>
			<Card hoverable>
				<Card.Header>
					Интерактивная панель
				</Card.Header>
				<Card.Body>
					<Text size='sm'>
						Карточка спокойно выделяет рамку при наведении и нажатии.
					</Text>
				</Card.Body>
			</Card>
		</div>
	),
	parameters: story('Интерактивная карточка: спокойный hover без подпрыгивания.'),
};

export const Variants: Story<CardProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 720}}
		>
			<StorySection
				title='Поверхность'
				description='`variant` выбирает рамку или тень: это основа визуальной иерархии карточек.'
			>
				<ValueCases
					values={[
						{
							value: 'outlined',
							description: 'Рамка без тени — стандартная поверхность карточки.',
						},
						{
							value: 'elevated',
							description: 'Приподнятая карточка с тенью для слоёв над страницей.',
						},
					]}
					render={(variant) => (
						<Card variant={variant}>
							<Card.Header>
								{variant}
							</Card.Header>
							<Card.Body>
								<Text size='sm'>
									Поверхность карточки с вариантом 
									{' '}
									{variant}
									.
								</Text>
							</Card.Body>
						</Card>
					)}
				/>
			</StorySection>
			<StorySection
				title='Радиус'
				description='Радиус меняется вместе с масштабом поверхности, не меняя тень и границу.'
			>
				<ValueCases
					values={[
						{
							value: 'none',
							description: 'Прямые углы для вложенных таблиц и плотных панелей.',
						},
						{
							value: 'sm',
							description: 'Малый радиус для компактных карточек.',
						},
						{
							value: 'md',
							description: 'Стандартный радиус поверхности.',
						},
						{
							value: 'lg',
							description: 'Крупный радиус для акцентных карточек.',
						},
					]}
					render={(radius) => (
						<Card
							radius={radius}
							variant='outlined'
						>
							<Card.Body>
								<Text size='sm'>
									radius=&quot;
									{radius}
									&quot;
								</Text>
							</Card.Body>
						</Card>
					)}
				/>
			</StorySection>
			<StorySection
				title='Загрузка'
				description='`loading` показывает спиннер поверх контента или заменяет тело на skeleton.'
			>
				<ValueCases
					values={[
						{
							value: 'none',
							description: 'Обычная карточка без индикации загрузки.',
						},
						{
							value: 'spinner',
							description: 'Спиннер поверх содержимого, контент приглушён.',
						},
						{
							value: 'skeleton',
							description: 'Тело заменено skeleton-пресетом.',
						},
					]}
					render={(state) => (
						<Card
							loading={state === 'none' ? false : state}
						>
							<Card.Header>
								Загрузка
							</Card.Header>
							<Card.Body>
								<Text size='sm'>
									Содержимое карточки.
								</Text>
							</Card.Body>
						</Card>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Поверхности, радиусы и режимы загрузки Card с пояснением назначения.',
	),
};

export const Compound: Story<CardProps> = {
	name: 'Compositions: Compound',
	render: () => (
		<div style={{maxWidth: 360}}>
			<Card variant='elevated'>
				<Card.Header>
					Секции карточки
				</Card.Header>
				<Card.Media>
					<Media
						src={demoImage(1)}
						alt='Превью'
						ratio={16 / 9}
						rounded={false}
					/>
				</Card.Media>
				<Card.Body>
					<Text size='sm'>
						Header, Media, Body и Footer — отдельные секции.
					</Text>
				</Card.Body>
				<Card.Footer>
					<Button
						size='sm'
						tone='neutral'
						appearance='outline'
					>
						Отмена
					</Button>
					<Button size='sm'>
						Открыть
					</Button>
				</Card.Footer>
			</Card>
		</div>
	),
	parameters: story('Секции: Header, Media, Body и Footer.'),
};

export const Loading: Story<CardProps> = {
	name: 'Edge cases: Loading',
	render: function LoadingRender() {
		const [loading, setLoading] = useState(true);
		return (
			<div style={{maxWidth: 350}}>
				<Card loading={loading}>
					<Card.Header>
						Загрузка данных
					</Card.Header>
					<Card.Body>
						<Text size='sm'>
							Содержимое приглушается, а `Spinner` показывается поверх.
						</Text>
					</Card.Body>
				</Card>
				<div style={{marginTop: 'var(--altum-g-space-3)'}}>
					<Button
						size='sm'
						tone='neutral'
						appearance='outline'
						onClick={() => setLoading((v) => !v)}
					>
						{loading ? 'Завершить' : 'Загрузить снова'}
					</Button>
				</div>
			</div>
		);
	},
	parameters: story('`loading="spinner"` — „вуаль“ и настоящий `Spinner`.'),
};

export const SkeletonLoading: Story<CardProps> = {
	name: 'Variants: Skeleton loading',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 350}}
		>
			<Card loading='skeleton'>
				<Card.Header>
					Загрузка данных
				</Card.Header>
				<Card.Body>
					<Text size='sm'>
						Этот текст заменён Skeleton.
					</Text>
				</Card.Body>
			</Card>
			<Card
				loading='skeleton'
				fallback={(
					<Text size='sm'>
						Загрузка отчёта…
					</Text>
				)}
			>
				<Card.Body />
			</Card>
		</Flex>
	),
	parameters: story('`loading="skeleton"` заменяет `Card.Body` на `Skeleton` или `fallback`.'),
};

export const Empty: Story<CardProps> = {
	name: 'Edge cases: Empty',
	render: () => (
		<div style={{maxWidth: 350}}>
			<Card variant='outlined' />
		</div>
	),
	parameters: story('Пустая карточка без секций.'),
};

export const OverflowText: Story<CardProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 280}}>
			<Card>
				<Card.Header>
					Очень длинный заголовок карточки без сокращения
				</Card.Header>
				<Card.Body>
					<Text size='sm'>
						{LONG_BODY}
					</Text>
				</Card.Body>
				<Card.Footer>
					<Button size='sm'>
						Подробнее о проверке целостности
					</Button>
				</Card.Footer>
			</Card>
		</div>
	),
	parameters: story('Длинный заголовок, текст и действие в узкой карточке.'),
};

export const Clickable: Story<CardProps> = {
	name: 'Variants: Clickable',
	render: () => (
		<div style={{maxWidth: 350}}>
			<Card
				hoverable
				as='button'
				onClick={() => {}}
			>
				<Card.Header>
					Выбрать план
				</Card.Header>
				<Card.Body>
					<Text size='sm'>
						Клик по всей карточке — корень `button`.
					</Text>
				</Card.Body>
			</Card>
		</div>
	),
	play: async ({canvasElement}) => {
		const card = canvasElement.querySelector('button');
		if (!(card instanceof HTMLButtonElement)) {
			throw new Error('Не найдена кликабельная Card');
		}
		card.focus();
		card.click();
	},
	parameters: story('Play: фокус и клик по карточке-кнопке.'),
};

export const UsageExample: Story<CardProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Grid
			columns={2}
			gap='md'
			style={{maxWidth: 640}}
		>
			{[
				{
					title: 'Отчёт за май',
					status: 'Готово',
					body: '12 страниц, без замечаний.'
				},
				{
					title: 'Отчёт за июнь',
					status: 'Черновик',
					body: 'Ожидает проверки аналитика.'
				},
			].map((item) => (
				<Card
					key={item.title}
					hoverable
				>
					<Card.Header>
						<Flex
							width='auto'
							gap='sm'
							align='center'
							justify='between'
						>
							{item.title}
							<Badge
								label={item.status}
								tone='neutral'
								position='standalone'
							/>
						</Flex>
					</Card.Header>
					<Card.Body>
						<Text size='sm'>
							{item.body}
						</Text>
					</Card.Body>
					<Card.Footer>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
						>
							Открыть
						</Button>
					</Card.Footer>
				</Card>
			))}
		</Grid>
	),
	parameters: story('Сетка карточек с Badge и кнопкой действия.'),
};
