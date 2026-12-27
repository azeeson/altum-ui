import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Button} from '../Button/Button';
import {ButtonGroup, ButtonGroupRootProps} from './ButtonGroup';
import {IconChevronUp} from '../../icons/icons/IconChevronUp';
import {IconChevronDown} from '../../icons/icons/IconChevronDown';
import {IconAlignLeft} from '../../icons/icons/IconAlignLeft';
import {IconAlignCenter} from '../../icons/icons/IconAlignCenter';
import {IconAlignRight} from '../../icons/icons/IconAlignRight';
import {IconMenu} from '../../icons/icons/IconMenu';
import {IconViewList} from '../../icons/icons/IconViewList';
import {Text} from '../Text/Text';
import {Card} from '../Card/Card';
import {componentParameters, story, Story} from '../../storybook/meta';
import {
	StorySection,
	ToneAppearanceCases,
	ValueCases,
} from '../../storybook/showcase';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/ButtonGroup',
	component: ButtonGroup,
	tags: ['autodocs'],
	parameters: {
		...componentParameters(
			'Коробка для независимых кнопок: внутрь кладётся `Button`. Склейка и `orientation`. Варианты как у `Button`, кроме `link` и `ghost`. Нажатый пункт — `active` на кнопке.',
		),
	},
	argTypes: {
		size: {
			control: {type: 'select'},
			options: ['sm', 'md', 'lg'],
		},
		orientation: {
			control: {type: 'select'},
			options: ['horizontal', 'vertical'],
		},
		itemFit: {
			control: {type: 'select'},
			options: ['equal', 'content'],
		},
		tone: {
			control: {type: 'select'},
			options: [
				'neutral',
				'brand',
				'success',
				'info',
				'warning',
				'danger'
			],
		},
		appearance: {
			control: {type: 'select'},
			options: [
				'solid',
				'soft',
				'outline',
				'ghost'
			],
		},
		disabled: {
			control: 'boolean',
		},
		width: {
			control: {
				type: 'select',
				options: ['auto', 'full'],
			},
		},
	},
} satisfies Meta<typeof ButtonGroup>;

export const Playground: Story<ButtonGroupRootProps> = {
	name: 'Playground',
	render: ({size, tone, appearance, orientation}) => (
		<ButtonGroup
			size={size}
			tone={tone}
			appearance={appearance}
			orientation={orientation}
			aria-label='Навигация'
		>
			<Button prefix={<IconChevronUp />} aria-label='Вверх' />
			<Button prefix={<IconChevronDown />} aria-label='Вниз' />
		</ButtonGroup>
	),
	args: {
		size: 'md',
		tone: 'neutral',
		appearance: 'outline',
		orientation: 'horizontal',
	},
	parameters: story('Иконки без состояния выбора.'),
};

export const WithLabels: Story<ButtonGroupRootProps> = {
	name: 'Variants: With labels',
	render: () => (
		<ButtonGroup aria-label='Действия'>
			<Button prefix={<IconViewList />}>
				Список
			</Button>
			<Button prefix={<IconMenu />}>
				Меню
			</Button>
			<Button prefix={<IconAlignLeft />}>
				Слева
			</Button>
		</ButtonGroup>
	),
	parameters: story('Иконка + подпись.'),
};

export const Orientation: Story<ButtonGroupRootProps> = {
	name: 'Variants: Orientation',
	render: () => (
		<Flex
			width='auto'
			gap='lg'
			align='start'
		>
			<ButtonGroup aria-label='Ряд' orientation='horizontal'>
				<Button prefix={<IconAlignLeft />} aria-label='Слева' />
				<Button prefix={<IconAlignCenter />} aria-label='По центру' />
				<Button prefix={<IconAlignRight />} aria-label='Справа' />
			</ButtonGroup>
			<ButtonGroup aria-label='Колонка' orientation='vertical'>
				<Button prefix={<IconAlignLeft />} aria-label='Слева' />
				<Button prefix={<IconAlignCenter />} aria-label='По центру' />
				<Button prefix={<IconAlignRight />} aria-label='Справа' />
			</ButtonGroup>
		</Flex>
	),
	parameters: story('`orientation`: ряд и колонка. Кнопки друг друга не выбирают.'),
};

const FIT_OPTIONS = [
	{
		label: '1-й',
		value: '1',
	},
	{
		label: '5-й',
		value: '5',
	},
	{
		label: 'Последний',
		value: 'last',
	},
];

export const ItemFitContent: Story<ButtonGroupRootProps> = {
	name: 'Variants: Item fit content',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 560}}
		>
			<div>
				<Text size='sm'>
					itemFit=&quot;equal&quot;
				</Text>
				<ButtonGroup
					width='full'
					itemFit='equal'
					aria-label='Equal'
				>
					{FIT_OPTIONS.map((option) => (
						<Button key={option.value}>
							{option.label}
						</Button>
					))}
				</ButtonGroup>
			</div>
			<div>
				<Text size='sm'>
					itemFit=&quot;content&quot;
				</Text>
				<ButtonGroup
					width='full'
					itemFit='content'
					aria-label='Content'
				>
					{FIT_OPTIONS.map((option) => (
						<Button key={option.value}>
							{option.label}
						</Button>
					))}
				</ButtonGroup>
			</div>
		</Flex>
	),
	parameters: story('`itemFit`: равные доли vs ширина от контента, трек на 100%.'),
};

export const AllVariants: Story<ButtonGroupRootProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 860}}
		>
			<StorySection
				title='Тон × поверхность'
				description='Тон и поверхность наследуются кнопками группы; ячейки показывают все сочетания.'
			>
				<ToneAppearanceCases
					render={({tone, appearance}) => (
						<ButtonGroup
							tone={tone}
							appearance={appearance}
							aria-label={`tone=${tone}, appearance=${appearance}`}
						>
							<Button>
								Один
							</Button>
							<Button>
								Два
							</Button>
						</ButtonGroup>
					)}
				/>
			</StorySection>
			<StorySection
				title='Именованные сочетания'
				description='Короткие имена привычных комбинаций: primary — brand+solid, secondary — neutral+outline, tinted — brand+soft.'
			>
				<ValueCases
					values={[
						{
							value: 'primary',
							description: 'Основное действие: brand + solid.',
						},
						{
							value: 'secondary',
							description: 'Спокойное действие: neutral + outline.',
						},
						{
							value: 'tinted',
							description: 'Тонированное действие: brand + soft.',
						},
					]}
					render={(variant) => {
						const tone = variant === 'secondary' ? 'neutral' : 'brand';
						const appearance = variant === 'primary'
							? 'solid'
							: variant === 'secondary'
								? 'outline'
								: 'soft';
						return (
							<ButtonGroup
								tone={tone}
								appearance={appearance}
								aria-label={variant}
							>
								<Button>
									Один
								</Button>
								<Button>
									Два
								</Button>
							</ButtonGroup>
						);
					}}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Размер задаёт высоту и padding всех кнопок группы.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Компактная группа для плотных toolbar-рядов.',
						},
						{
							value: 'md',
							description: 'Стандартный размер по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупная группа для основных действий формы.',
						},
					]}
					render={(size) => (
						<ButtonGroup
							size={size}
							tone='neutral'
							appearance='outline'
							aria-label={`Размер ${size}`}
						>
							<Button>
								Один
							</Button>
							<Button>
								Два
							</Button>
						</ButtonGroup>
					)}
				/>
			</StorySection>
			<StorySection
				title='Ориентация'
				description='Горизонтальная склейка — панель действий; вертикальная — столбец команд.'
			>
				<ValueCases
					values={[
						{
							value: 'horizontal',
							description: 'Кнопки в ряд с общими боковыми границами.',
						},
						{
							value: 'vertical',
							description: 'Кнопки в колонку с общими горизонтальными границами.',
						},
					]}
					render={(orientation) => (
						<ButtonGroup
							orientation={orientation}
							tone='neutral'
							appearance='outline'
							aria-label={`Ориентация ${orientation}`}
						>
							<Button>
								Один
							</Button>
							<Button>
								Два
							</Button>
						</ButtonGroup>
					)}
				/>
			</StorySection>
			<StorySection
				title='Ширина элементов'
				description='`itemFit` распределяет ширину между кнопками внутри группы.'
			>
				<ValueCases
					values={[
						{
							value: 'equal',
							description: 'Все кнопки получают одинаковую долю ширины.',
						},
						{
							value: 'content',
							description: 'Кнопки занимают ширину по своей подписи.',
						},
					]}
					render={(itemFit) => (
						<ButtonGroup
							itemFit={itemFit}
							tone='neutral'
							appearance='outline'
							aria-label={`itemFit ${itemFit}`}
						>
							<Button>
								Один
							</Button>
							<Button>
								Длинная подпись
							</Button>
						</ButtonGroup>
					)}
				/>
			</StorySection>
			<StorySection
				title='Ширина группы'
				description='Группа может занимать ширину контента или растягиваться на родителя.'
			>
				<ValueCases
					values={[
						{
							value: 'auto',
							description: 'Ширина по содержимому — по умолчанию.',
						},
						{
							value: 'full',
							description: 'Группа занимает доступную ширину родителя.',
						},
					]}
					render={(width) => (
						<div style={{width: 320}}>
							<ButtonGroup
								width={width}
								tone='neutral'
								appearance='outline'
								aria-label={`width ${width}`}
							>
								<Button>
									Один
								</Button>
								<Button>
									Два
								</Button>
							</ButtonGroup>
						</div>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все сочетания `tone × appearance`, размеры, ориентация, `itemFit` и ширина группы.',
	),
};

export const Sizes: Story<ButtonGroupRootProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			align='start'
		>
			{(['sm', 'md', 'lg'] as const).map((size) => (
				<div key={size}>
					<Text size='sm'>
						size=
						{size}
					</Text>
					<ButtonGroup
						size={size}
						
						aria-label={size}
					>
						<Button>
							One
						</Button>
						<Button>
							Two
						</Button>
						<Button prefix={<IconMenu />} aria-label='Меню' />
					</ButtonGroup>
				</div>
			))}
		</Flex>
	),
	parameters: story('Размеры `sm` / `md` / `lg`.'),
};

export const Disabled: Story<ButtonGroupRootProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<ButtonGroup
			disabled
			aria-label='Заблокировано'
			
		>
			<Button>
				One
			</Button>
			<Button>
				Two
			</Button>
			<Button>
				Three
			</Button>
		</ButtonGroup>
	),
	parameters: story('`disabled` на корне блокирует все пункты.'),
};

export const Danger: Story<ButtonGroupRootProps> = {
	name: 'Variants: Danger',
	render: () => (
		<Flex direction='column' gap='md'>
			<ButtonGroup
				tone='danger'
				aria-label='Опасные действия'
			>
				<Button>
					Удалить
				</Button>
				<Button>
					Архив
				</Button>
			</ButtonGroup>
			<ButtonGroup
				tone='danger'
				appearance='soft'
				aria-label='Опасные действия, приглушённо'
			>
				<Button>
					Удалить
				</Button>
				<Button>
					Архив
				</Button>
			</ButtonGroup>
		</Flex>
	),
	parameters: story('`tone="danger"` и `danger` + `appearance="soft"`.'),
};

export const Interaction: Story<ButtonGroupRootProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [pressed, setPressed] = useState('left');
		return (
			<Flex direction='column' gap='sm'>
				<ButtonGroup aria-label='Выравнивание'>
					<Button
						prefix={<IconAlignLeft />}
						aria-label='Слева'
						active={pressed === 'left'}
						onClick={() => setPressed('left')}
					/>
					<Button
						prefix={<IconAlignCenter />}
						aria-label='По центру'
						active={pressed === 'center'}
						onClick={() => setPressed('center')}
					/>
					<Button
						prefix={<IconAlignRight />}
						aria-label='Справа'
						active={pressed === 'right'}
						onClick={() => setPressed('right')}
					/>
				</ButtonGroup>
				<Text size='sm' color='muted'>
					{pressed}
				</Text>
			</Flex>
		);
	},
	play: async ({canvasElement}) => {
		const center = canvasElement.querySelector('[aria-label="По центру"]') as HTMLButtonElement | null;
		center?.click();
		center?.focus();
	},
	parameters: story('Play жмёт «По центру». Нажатая кнопка — `active`, подпись снаружи.'),
};

export const UsageExample: Story<ButtonGroupRootProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [view, setView] = useState('list');
		return (
			<Card
				style={{maxWidth: 420}}
			>
				<Card.Header>
					<Flex
						align='center'
						width='auto'
						gap='sm'
						style={{
							width: '100%',
							justifyContent: 'space-between'
						}}
					>
						<Text weight='bold'>
							Документы
						</Text>
						<ButtonGroup size='sm' aria-label='Вид'>
							<Button
								prefix={<IconViewList />}
								aria-label='Список'
								active={view === 'list'}
								onClick={() => setView('list')}
							/>
							<Button
								prefix={<IconMenu />}
								aria-label='Сетка'
								active={view === 'menu'}
								onClick={() => setView('menu')}
							/>
						</ButtonGroup>
					</Flex>
				</Card.Header>
				<Card.Body>
					<Text size='sm'>
						Режим:
						{' '}
						{view === 'list' ? 'список' : 'сетка'}
					</Text>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Кнопки вида в шапке карточки. Нажатая — `active`.'),
};

export const CustomTokens: Story<ButtonGroupRootProps> = {
	name: 'Variants: Custom tokens',
	render: () => (
		<ButtonGroup
			aria-label='Custom group tokens'
			data-testid='custom-group-tokens'
			style={{
				'--altum-button-group-plate-bg': 'light-dark(color-mix(in oklch, var(--altum-color-status-error) 16%, white), color-mix(in oklch, var(--altum-color-status-error) 16%, var(--altum-color-surface)))',
			} as React.CSSProperties}
		>
			<Button active>
				Выбрано
			</Button>
			<Button>
				Другое
			</Button>
		</ButtonGroup>
	),
	parameters: story('Публичный `plate-bg` CSS-токен фона общей плашки.'),
};
