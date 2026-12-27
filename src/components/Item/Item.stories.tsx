import type {Meta} from '@storybook/react';
import React from 'react';
import {Item, ItemProps} from './Item';
import {Button} from '../Button/Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {Avatar} from '../Avatar/Avatar';
import {IconGear} from '../../icons/icons/IconGear';
import {IconTrash} from '../../icons/icons/IconTrash';
import {IconFolder} from '../../icons/icons/IconFolder';
import {demoThumb} from '../../storybook/demoImages';
import {componentParameters, story, Story} from '../../storybook/meta';
import {
	StorySection,
	ToneAppearanceCases,
	ValueCases,
} from '../../storybook/showcase';
import {Flex} from '../Flex';

const LONG_TITLE = 'Очень длинное название документа без сокращения в узкой колонке списка';
const LONG_DESCRIPTION = 'Дополнительное описание с деталями, датами и ответственными, которое должно переноситься на несколько строк. '.repeat(2);

export default {
	title: 'altum/Components/Item',
	component: Item,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Универсальная строка контента: media + title/description + actions. Поверхность — ортогональная пара `tone × appearance`.',
	),
	argTypes: {
		size: {
			control: {
				type: 'select',
				options: ['sm', 'md', 'lg'],
			},
			description: 'Плотность строки',
		},
		tone: {
			control: {
				type: 'select',
				options: [
					'neutral',
					'brand',
					'success',
					'info',
					'warning',
					'danger'
				],
			},
			description: 'Семантический тон',
		},
		appearance: {
			control: {
				type: 'select',
				options: [
					'solid',
					'soft',
					'outline',
					'ghost'
				],
			},
			description: 'Поверхность строки',
		},
		interactive: {
			control: 'boolean',
			description: 'Интерактивная строка (hover / курсор)',
		},
		wrap: {
			control: 'boolean',
			description: 'Перенос title и description вместо ellipsis',
		},
		mediaVariant: {
			control: {
				type: 'select',
				options: ['icon', 'image', 'avatar'],
			},
			description: 'Внешний вид media-слота',
		},
		title: {
			control: 'text',
		},
		description: {
			control: 'text',
		},
		onClick: {
			action: 'onClick',
		},
	},
} satisfies Meta<typeof Item>;

export const Playground: Story<ItemProps> = {
	name: 'Playground',
	render: (args) => (
		<div style={{maxWidth: 420}}>
			<Item
				{...args}
				media={<IconGear size={20} />}
				title={args.title ?? 'Настройки'}
				description={args.description ?? 'Профиль, уведомления и предпочтения'}
				actions={(
					<Button
						size='sm'
						tone='neutral'
						appearance='outline'
					>
						Открыть
					</Button>
				)}
			/>
		</div>
	),
	args: {
		size: 'md',
		tone: 'neutral',
		appearance: 'ghost',
		interactive: false,
		wrap: false,
		title: 'Настройки',
		description: 'Профиль, уведомления и предпочтения',
	},
	parameters: story('Строка с иконкой, заголовком, описанием и действием.'),
};

export const Sizes: Story<ItemProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex
			direction='column'
			gap='sm'
			style={{maxWidth: 420}}
		>
			{(['sm', 'md', 'lg'] as const).map((size) => (
				<Item
					key={size}
					size={size}
					appearance='outline'
					interactive
					media={<IconGear size={size === 'lg' ? 24 : size === 'md' ? 20 : 16} />}
					title={(
						<>
							Размер
							{' '}
							{size}
						</>
					)}
					description={(
						<>
							Плотность строки —
							{' '}
							{size}
						</>
					)}
					actions={(
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
						>
							Открыть
						</Button>
					)}
				/>
			))}
		</Flex>
	),
	parameters: story('Варианты плотности sm / md / lg.'),
};

export const Variants: Story<ItemProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 860}}
		>
			<StorySection
				title='Тон × поверхность'
				description='Строка строится на общем surfaceRecipe: тон и поверхность задают фон, рамку и hover-состояние.'
			>
				<ToneAppearanceCases
					render={({tone, appearance}) => (
						<Item
							interactive
							tone={tone}
							appearance={appearance}
							media={<IconGear size={20} />}
							title={`${tone}-${appearance}: tone=${tone}, appearance=${appearance}`}
							description='Surface-рецепт строки'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Размер меняет высоту строки, размер media и вертикальные отступы.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Плотная строка для длинных списков.',
						},
						{
							value: 'md',
							description: 'Стандартная строка по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупная строка для акцентных списков.',
						},
					]}
					render={(size) => (
						<Item
							size={size}
							media={<IconGear size={20} />}
							title={`Размер ${size}`}
							description='Описание строки'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Media-слот'
				description='Media может быть иконкой, изображением или аватаром.'
			>
				<ValueCases
					values={[
						{
							value: 'icon',
							description: 'Иконка действия или категории.',
						},
						{
							value: 'image',
							description: 'Миниатюра файла или документа.',
						},
						{
							value: 'avatar',
							description: 'Аватар пользователя.',
						},
					]}
					render={(mediaVariant) => (
						<Item
							size='md'
							mediaVariant={mediaVariant}
							media={mediaVariant === 'avatar'
								? (
									<Avatar
										name='Алексей Иванов'
										size='sm'
									/>
								)
								: mediaVariant === 'image'
									? (
										<img
											src={demoThumb(1)}
											alt=''
											width={40}
											height={40}
										/>
									)
									: <IconFolder size={20} />}
							title={`mediaVariant="${mediaVariant}"`}
							description='Описание media-слота'
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Полная матрица `tone × appearance`, размеры и варианты media-слота Item.',
	),
};

export const MediaVariants: Story<ItemProps> = {
	name: 'Variants: Media variants',
	render: () => (
		<Flex
			direction='column'
			gap='sm'
			style={{maxWidth: 420}}
		>
			<Item
				mediaVariant='icon'
				media={<IconFolder size={20} />}
				title='Иконка'
				description='mediaVariant=icon'
			/>
			<Item
				mediaVariant='avatar'
				media={<Avatar name='Анна Иванова' size={32} />}
				title='Аватар'
				description='mediaVariant=avatar'
			/>
			<Item
				mediaVariant='image'
				media={(
					<img
						src={demoThumb(1)}
						alt=''
						width={40}
						height={40}
						style={{
							display: 'block',
							objectFit: 'cover'
						}}
					/>
				)}
				title='Изображение'
				description='mediaVariant=image'
			/>
		</Flex>
	),
	parameters: story('Слоты media: icon / avatar / image.'),
};

export const Interactive: Story<ItemProps> = {
	name: 'Variants: Interactive',
	render: () => (
		<div style={{maxWidth: 420}}>
			<Item
				interactive
				as='button'
				onClick={() => {}}
				media={<IconGear size={20} />}
				title='Открыть настройки'
				description='Клик по всей строке'
			/>
		</div>
	),
	play: async ({canvasElement}) => {
		const row = canvasElement.querySelector('button');
		if (!(row instanceof HTMLButtonElement)) {
			throw new Error('Не найден интерактивный Item');
		}
		row.focus();
		row.click();
	},
	parameters: story('Play: фокус и клик по interactive-строке.'),
};

export const OverflowText: Story<ItemProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 280}}
		>
			<Item
				appearance='outline'
				media={<IconFolder size={20} />}
				title={LONG_TITLE}
				description={LONG_DESCRIPTION}
				actions={(
					<ButtonIcon
						tone='neutral'
						appearance='ghost'
						size='sm'
						icon={<IconTrash/>}
						aria-label='Удалить'
					/>
				)}
			/>
			<Item
				wrap
				appearance='outline'
				media={<IconFolder size={20} />}
				title={LONG_TITLE}
				description={LONG_DESCRIPTION}
				actions={(
					<ButtonIcon
						tone='neutral'
						appearance='ghost'
						size='sm'
						icon={<IconTrash/>}
						aria-label='Удалить'
					/>
				)}
			/>
		</Flex>
	),
	parameters: story('Длинный title / description: ellipsis по умолчанию и перенос с `wrap`.'),
};

export const TitleOnly: Story<ItemProps> = {
	name: 'Variants: Title only',
	render: () => (
		<div style={{maxWidth: 420}}>
			<Item title='Только заголовок' />
		</div>
	),
	parameters: story('Минимальная строка без media и actions.'),
};

export const UsageExample: Story<ItemProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Card
			variant='outlined'
			style={{maxWidth: 420}}
		>
			<Card.Header>
				<Text weight='bold'>
					Файлы
				</Text>
			</Card.Header>
			<Card.Body>
				<Flex direction='column' gap='xs'>
					<Item
						media={<IconFolder size={20} />}
						title='Документы'
						description='12 файлов'
						actions={(
							<Button
								size='sm'
								tone='neutral'
								appearance='ghost'
							>
								Открыть
							</Button>
						)}
					/>
					<Item
						media={<IconGear size={20} />}
						title='Настройки экспорта'
						description='PDF, CSV'
						actions={(
							<Button
								size='sm'
								tone='neutral'
								appearance='ghost'
							>
								Изменить
							</Button>
						)}
					/>
				</Flex>
			</Card.Body>
		</Card>
	),
	parameters: story('Список Item внутри Card.'),
};
