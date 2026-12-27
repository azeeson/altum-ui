import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Alert, type AlertProps, type AlertTone} from './Alert';
import {Button} from '../Button/Button';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {TextField} from '../TextField/TextField';
import {componentParameters, story, Story} from '../../storybook/meta';
import {
	STORY_TONE_CASES,
	StorySection,
	ToneCases,
	ValueCases,
} from '../../storybook/showcase';
import {Flex} from '../Flex';

const LONG_TITLE = 'Не удалось сохранить изменения в профиле из‑за конфликта с уже существующей записью';
const LONG_BODY = 'Проверьте уникальность email, повторите отправку и убедитесь, что сессия не истекла. '.repeat(3);

const TONE_TITLES = {
	neutral: 'Нейтрально',
	brand: 'Акцент',
	success: 'Готово',
	info: 'Информация',
	warning: 'Внимание',
	danger: 'Ошибка',
} satisfies Record<AlertTone, string>;

export default {
	title: 'altum/Components/Alert',
	component: Alert,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Inline status-блок (`info` / `success` / `warning` / `error`).',
	),
	argTypes: {
		tone: {
			control: {
				type: 'select',
				options: [
					'neutral',
					'brand',
					'info',
					'success',
					'warning',
					'danger'
				],
			},
			description: 'Семантический тон',
		},
		size: {
			control: {
				type: 'select',
				options: ['sm', 'md', 'lg'],
			},
			description: 'Плотность блока',
		},
		layout: {
			control: {
				type: 'radio',
				options: ['block', 'inline'],
			},
			description: 'Компоновка иконки и текста',
		},
		colSpan: {
			control: {
				type: 'select',
				options: [1, 2, 'full'],
			},
			description: 'Количество колонок CSS Grid',
		},
		title: {
			control: 'text',
			description: 'Заголовок',
		},
		children: {
			control: 'text',
			description: 'Текст сообщения',
		},
		closeLabel: {
			control: 'text',
			description: 'aria-label кнопки закрытия',
		},
		onClose: {
			action: 'onClose',
			description: 'Закрытие блока',
		},
	},
} satisfies Meta<typeof Alert>;

export const Playground: Story<AlertProps> = {
	name: 'Playground',
	render: (args) => (
		<div style={{maxWidth: 480}}>
			<Alert {...args} />
		</div>
	),
	args: {
		tone: 'info',
		size: 'md',
		layout: 'block',
		title: 'Информация',
		children: 'Сообщение остаётся на странице, в отличие от toast.',
	},
	parameters: story('Базовый Alert с заголовком и текстом. Controls меняют все пропсы.'),
};

export const Variants: Story<AlertProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 720}}
		>
			<StorySection
				title='Тон'
				description='Тон задаёт иконку, статус и акцентную линию; это основной визуальный параметр Alert.'
			>
				<ToneCases
					tones={STORY_TONE_CASES}
					render={(tone) => (
						<Alert
							tone={tone}
							title={TONE_TITLES[tone]}
						>
							Короткое сообщение для состояния tone=&quot;
							{tone}
							&quot;.
						</Alert>
					)}
				/>
			</StorySection>
			<StorySection
				title='Компоновка'
				description='`layout` управляет тем, как иконка, заголовок и текст складываются в строку.'
			>
				<ValueCases
					values={[
						{
							value: 'block',
							description: 'Иконка и заголовок над текстом — для страниц и секций.',
						},
						{
							value: 'inline',
							description: 'Иконка, заголовок и текст в одну строку — для компактных сообщений.',
						},
					]}
					render={(layout) => (
						<Alert
							tone='warning'
							layout={layout}
							title='Проверьте данные'
						>
							Сообщение в компоновке 
							{' '}
							{layout}
							.
						</Alert>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Размер меняет высоту, отступы и типографику блока, не меняя семантику.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Компактная строка для плотных списков и панелей.',
						},
						{
							value: 'md',
							description: 'Стандартный размер по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупный блок с увеличенной типографикой.',
						},
					]}
					render={(size) => (
						<Alert
							tone='info'
							size={size}
							title='Информация'
						>
							Размер 
							{' '}
							{size}
							{' '}
							для сообщения.
						</Alert>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все шесть тонов, обе компоновки и три размера Alert. Подписи объясняют, где какой вариант уместен.',
	),
};

export const Sizes: Story<AlertProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 480}}
		>
			<Alert
				
				size='sm'
				title='Компактный'
			>
				Размер sm.
			</Alert>
			<Alert
				
				size='md'
				title='Средний'
			>
				Размер md — по умолчанию.
			</Alert>
			<Alert
				tone='warning'
				size='lg'
				title='Крупный'
			>
				Явный size=«lg».
			</Alert>
		</Flex>
	),
	parameters: story('Размеры sm / md / lg.'),
};

export const SizesCompact: Story<AlertProps> = {
	name: 'Variants: Compact sizes',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 480}}
		>
			<Alert
				
				size='sm'
				title='Компактный'
			>
				Размер sm.
			</Alert>
			<Alert
				tone='warning'
				size='lg'
				title='Крупный'
			>
				Явный size=«lg».
			</Alert>
		</Flex>
	),
	parameters: story('Компактный и крупный размеры.'),
};

export const Layouts: Story<AlertProps> = {
	name: 'Variants: Layouts',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 480}}
		>
			<Alert
				
				layout='block'
				title='Блок'
			>
				Блочный layout — иконка и текст в колонке.
			</Alert>
			<Alert
				tone='success'
				layout='inline'
				title='Строка'
			>
				Inline — компактная строка.
			</Alert>
		</Flex>
	),
	parameters: story('`layout`: block (по умолчанию) и inline.'),
};

export const LayoutBlock: Story<AlertProps> = {
	name: 'Variants: Layout block',
	render: Layouts.render,
	parameters: story('`layout`: block (по умолчанию) и inline.'),
};

export const GridSpan: Story<AlertProps> = {
	name: 'Variants: Grid span',
	render: () => (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
				gap: 16,
			}}
		>
			<Alert
				size='sm'
				colSpan={1}
				title='Одна колонка'
			>
				Компактный алерт в одной колонке.
			</Alert>
			<Alert
				size='sm'
				colSpan={2}
				title='Две колонки'
			>
				На узком экране занимает всю строку.
			</Alert>
			<Alert
				size='sm'
				colSpan='full'
				title='Вся строка'
			>
				Полноширинный алерт во всех viewport.
			</Alert>
		</div>
	),
	parameters: story('`colSpan`: 1, 2 и full на корне Alert в CSS Grid.'),
};

export const WithoutIcon: Story<AlertProps> = {
	name: 'Variants: Without icon',
	render: () => (
		<div style={{maxWidth: 480}}>
			<Alert
				
				icon={null}
				title='Без иконки'
			>
				{'Слот иконки скрыт через icon={null}.'}
			</Alert>
		</div>
	),
	parameters: story('`icon={null}` убирает статусную иконку.'),
};

export const TitleOnly: Story<AlertProps> = {
	name: 'Variants: Title only',
	render: () => (
		<div style={{maxWidth: 480}}>
			<Alert tone='success' title='Сохранено' />
		</div>
	),
	parameters: story('Только заголовок, без тела.'),
};

export const BodyOnly: Story<AlertProps> = {
	name: 'Variants: Body only',
	render: () => (
		<div style={{maxWidth: 480}}>
			<Alert tone='warning'>
				Проверьте введённые данные перед отправкой.
			</Alert>
		</div>
	),
	parameters: story('Только текст, без title.'),
};

export const OverflowText: Story<AlertProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 360}}>
			<Alert
				tone='danger'
				title={LONG_TITLE}
			>
				{LONG_BODY}
			</Alert>
		</div>
	),
	parameters: story('Длинный заголовок и текст в узком контейнере.'),
};

export const Dismissible: Story<AlertProps> = {
	name: 'Variants: Dismissible',
	render: function DismissibleRender() {
		const [visible, setVisible] = useState(true);
		if (!visible) {
			return (
				<button type='button' onClick={() => setVisible(true)}>
					Показать снова
				</button>
			);
		}
		return (
			<div style={{maxWidth: 480}}>
				<Alert
					tone='warning'
					title='Можно закрыть'
					onClose={() => setVisible(false)}
				>
					После закрытия блок пропадает из layout.
				</Alert>
			</div>
		);
	},
	parameters: story('Закрываемый Alert с `onClose`.'),
};

export const WithActions: Story<AlertProps> = {
	name: 'Compositions: With actions',
	render: () => (
		<div style={{maxWidth: 480}}>
			<Alert
				tone='warning'
				title='Требуется действие'
				actions={(
					<>
						<Button
							size='sm'
							tone='neutral'
							appearance='ghost'
						>
							Позже
						</Button>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
						>
							Исправить
						</Button>
					</>
				)}
			>
				Сумма платежа не совпадает с заказом.
			</Alert>
		</div>
	),
	parameters: story('`actions`: secondary с рамкой и ghost без фона/рамки в покое.'),
};

export const Interaction: Story<AlertProps> = {
	name: 'Interaction',
	render: Dismissible.render,
	play: async ({canvasElement}) => {
		const close = canvasElement.querySelector('button[aria-label]');
		if (!(close instanceof HTMLButtonElement)) {
			throw new Error('Не найдена кнопка закрытия Alert');
		}
		close.click();
	},
	parameters: story('Play: клик по закрытию скрывает Alert.'),
};

export const UsageExample: Story<AlertProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [email, setEmail] = useState('');
		const [error, setError] = useState(true);
		return (
			<Card
				variant='outlined'
				style={{maxWidth: 420}}
			>
				<Card.Header>
					<Text weight='bold'>
						Профиль
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						{error && (
							<Alert
								tone='danger'
								size='sm'
								title='Некорректный email'
								onClose={() => setError(false)}
							>
								Укажите адрес в формате name@domain.com.
							</Alert>
						)}
						<TextField
							label='Email'
							value={email}
							onChange={(event) => setEmail(event.target.value)}
							width='full'
						/>
						<Button
							size='sm'
							onClick={() => setError(email.length > 0 && !email.includes('@'))}
						>
							Сохранить
						</Button>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Alert ошибки над полем формы в Card.'),
};
