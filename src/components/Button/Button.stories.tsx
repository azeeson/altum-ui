import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Button, ButtonProps} from './Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Link} from '../Link/Link';
import {Text} from '../Text/Text';
import {Card} from '../Card/Card';
import {IconPlus} from '../../icons/icons/IconPlus';
import {IconCross} from '../../icons/icons/IconCross';
import {IconSearch} from '../../icons/icons/IconSearch';
import {IconMenu} from '../../icons/icons/IconMenu';
import {componentParameters, story, Story} from '../../storybook/meta';
import {
	StorySection,
	ToneAppearanceCases,
	ValueCases,
} from '../../storybook/showcase';
import overlayClose from '../../styles/overlayClose.module.css';
import {Flex} from '../Flex';

const TONES = [
	'neutral',
	'brand',
	'success',
	'info',
	'warning',
	'danger'
] as const;
const APPEARANCES = [
	'solid',
	'soft',
	'outline',
	'ghost'
] as const;

const SIZE_CASES = [
	{
		value: 'sm',
		description: '32px — компактные панели, фильтры и плотные формы.',
	},
	{
		value: 'md',
		description: '36px — стандартная высота действия.',
	},
	{
		value: 'lg',
		description: '42px — основное действие формы и крупный тач-таргет.',
	},
] as const;

const SHAPE_CASES = [
	{
		value: 'default',
		description: 'Обычная геометрия с подписью и иконкой.',
	},
	{
		value: 'square',
		description: 'Квадратная icon-only кнопка для плотных toolbar-рядов.',
	},
	{
		value: 'circle',
		description: 'Круглая icon-only кнопка для действий-иконок.',
	},
] as const;

const STATE_CASES = [
	{
		value: 'default',
		description: 'Обычное состояние: полная контрастность и доступное действие.',
	},
	{
		value: 'active',
		description: 'Нажатое toggle-состояние: `aria-pressed` и tint поверх выбранной поверхности.',
	},
	{
		value: 'disabled',
		description: 'Недоступное действие: приглушённая заливка, клики заблокированы.',
	},
	{
		value: 'loading',
		description: 'Загрузка: спиннер вместо иконки, клики заблокированы, заливка как у enabled.',
	},
] as const;

export default {
	title: 'altum/Components/Button',
	component: Button,
	tags: ['autodocs'],
	parameters: componentParameters('Кнопка с вариантами оформления, размерами, иконками и состоянием загрузки.'),
	argTypes: {
		tone: {
			control: {
				type: 'select',
				options: [...TONES],
			},
			description: 'Семантический тон (brand = акцент)',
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
				options: ['sm', 'md', 'lg']
			},
			description: 'Размер кнопки',
		},
		disabled: {
			control: 'boolean',
			description: 'Заблокированное состояние'
		},
		loading: {
			control: 'boolean',
			description: 'Состояние загрузки'
		},
		fullWidth: {
			control: 'boolean',
			description: 'Растянуть на всю ширину'
		},
		active: {
			control: 'boolean',
			description: 'Toggle-состояние (aria-pressed)',
		},
		children: {
			control: 'text',
			description: 'Текст кнопки'
		},
		onClick: {
			action: 'click',
		},
	},
} satisfies Meta<typeof Button>;

export const Playground: Story<ButtonProps> = {
	name: 'Playground',
	args: {
		children: 'Продолжить',
		tone: 'brand',
		appearance: 'solid',
		size: 'md',
		disabled: false,
		loading: false,
		fullWidth: false,
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const AllVariants: Story<ButtonProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 860}}
		>
			<StorySection
				title='По умолчанию'
				description='Основное действие продукта: tone="brand", appearance="solid".'
			>
				<Flex width='auto'>
					<Button>
						Продолжить
					</Button>
				</Flex>
			</StorySection>
			<StorySection
				title='Тон × поверхность'
				description='Каждая ячейка — сочетание семантического тона и поверхности. Строка задаёт поверхность, подпись ячейки — тон.'
			>
				<ToneAppearanceCases
					render={({tone, appearance}) => (
						<Button
							tone={tone}
							appearance={appearance}
						>
							{tone === 'neutral' && appearance === 'outline'
								? 'Отмена'
								: tone === 'neutral' && appearance === 'ghost'
									? 'Ghost'
									: 'Действие'}
						</Button>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размеры'
				description='Высота кнопки следует токенам контролов и совпадает с соседними полями.'
			>
				<ValueCases
					values={SIZE_CASES}
					render={(size) => (
						<Button
							size={size}
							tone='brand'
							appearance='solid'
						>
							Сохранить
						</Button>
					)}
				/>
			</StorySection>
			<StorySection
				title='Формы'
				description='`shape` меняет геометрию icon-only контрола; `aria-label` обязателен для доступного имени.'
			>
				<ValueCases
					values={SHAPE_CASES}
					render={(shape) => (
						<Button
							iconOnly
							shape={shape}
							aria-label={`Форма ${shape}`}
							prefix={<IconPlus size={18} />}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Состояния'
				description='Состояния не меняют геометрию: активная и загрузочная кнопки остаются в том же размере.'
			>
				<ValueCases
					values={STATE_CASES}
					render={(state) => (
						<Button
							active={state === 'active' ? true : undefined}
							disabled={state === 'disabled'}
							loading={state === 'loading'}
							tone='brand'
							appearance='solid'
						>
							{state === 'disabled'
								? 'Заблокировано'
								: state === 'loading'
									? 'Сохранение'
									: state === 'active'
										? 'Активное'
										: 'Обычное'}
						</Button>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Полный набор визуальных осей: тон, поверхность, размер, форма и состояния. '
		+ 'Каждая подпись объясняет назначение варианта.',
	),
};

export const AsLink: Story<ButtonProps> = {
	name: 'Variants: As link',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			wrap
			align='center'
		>
			<Button>
				Действие
			</Button>
			<Button disabled>
				Недоступно
			</Button>
			<Button as='a' href='#base-link'>
				Ссылка
			</Button>
		</Flex>
	),
	parameters: story('`as="a"` рендерит якорь; `disabled` на кнопке и на ссылке.'),
};

export const Sizes: Story<ButtonProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex direction='column' gap='md'>
			<Flex
				width='auto'
				gap='md'
				align='center'
			>
				<Button size='sm'>
					Small
				</Button>
				<Button size='md'>
					Medium
				</Button>
				<Button size='lg'>
					Large
				</Button>
			</Flex>
			<Flex
				width='auto'
				gap='md'
				align='center'
			>
				<Link
					as='button'
					type='button'
					size='sm'
				>
					<IconPlus />
					Small
				</Link>
				<Link
					as='button'
					type='button'
					size='md'
				>
					<IconPlus />
					Medium
				</Link>
				<Link
					as='button'
					type='button'
					size='lg'
				>
					<IconPlus />
					Large
				</Link>
			</Flex>
		</Flex>
	),
	parameters: story('Размеры sm / md / lg; текстовая ссылка — отдельный `Link`.'),
};

export const Danger: Story<ButtonProps> = {
	name: 'Variants: Danger',
	render: () => (
		<Flex
			align='center'
			width='auto'
			gap='md'
			wrap
		>
			<Button tone='danger'>
				Удалить
			</Button>
			<Button tone='danger' appearance='soft'>
				Удалить
			</Button>
			<Button tone='danger' disabled>
				Удалить
			</Button>
		</Flex>
	),
	parameters: story('`tone="danger"` и `appearance="soft"`.'),
};

/** Disabled — та же форма × opacity; loading сохраняет заливку enabled. */
export const PrimaryEnabledVsDisabled: Story<ButtonProps> = {
	name: 'Variants: Primary enabled vs disabled',
	render: () => (
		<Flex direction='column' gap='md'>
			<Flex
				width='auto'
				gap='sm'
				align='center'
				wrap
				style={{
					padding: 'var(--altum-g-space-4)',
					background: 'var(--altum-color-surface-elevated)',
					border: '1px solid var(--altum-color-border)',
					borderRadius: 'var(--altum-g-radius)',
				}}
			>
				<Button >
					Сохранить
				</Button>
				<Button  disabled>
					Сохранить
				</Button>
				<Button  loading>
					Сохранение
				</Button>
				<Button tone='danger' disabled>
					Удалить
				</Button>
				<Button tone='neutral' appearance='outline'>
					Отмена
				</Button>
			</Flex>
			<Text size='xs' color='muted'>
				Disabled = приглушённая заливка и читаемый текст; loading не перекрашивается в disabled.
			</Text>
		</Flex>
	),
	parameters: story('Disabled — приглушённая заливка и читаемый текст; loading остаётся enabled-chrome.'),
};

export const WithIcon: Story<ButtonProps> = {
	name: 'Variants: With icon',
	args: {
		tone: 'brand',
		appearance: 'solid',
		size: 'sm',
		prefix: <IconPlus size={14} />,
		children: 'Быстрый старт',
	},
	parameters: story('Компактная кнопка с иконкой в начале.'),
};

export const FullWidth: Story<ButtonProps> = {
	name: 'Variants: Full width',
	render: () => (
		<div style={{maxWidth: 280}}>
			<Button fullWidth>
				Войти
			</Button>
		</div>
	),
	parameters: story('`fullWidth` растягивает кнопку на контейнер.'),
};

export const OverflowText: Story<ButtonProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 180}}>
			<Button fullWidth>
				Очень длинная подпись действия, которая не помещается
			</Button>
		</div>
	),
	parameters: story('Длинный текст в узкой кнопке.'),
};

export const Interaction: Story<ButtonProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [count, setCount] = useState(0);
		return (
			<Flex direction='column' gap='sm'>
				<Button onClick={() => setCount((n) => n + 1)}>
					Нажать
				</Button>
				<Text size='sm' color='muted'>
					Кликов:
					{' '}
					{count}
				</Text>
			</Flex>
		);
	},
	play: async ({canvasElement}) => {
		const button = canvasElement.querySelector('button');
		button?.click();
		button?.focus();
	},
	parameters: story('Play кликает кнопку и ставит фокус.'),
};

export const UsageExample: Story<ButtonProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Card
			style={{maxWidth: 360}}
		>
			<Card.Header>
				<Text weight='bold'>
					Удалить проект
				</Text>
			</Card.Header>
			<Card.Body>
				<Flex direction='column' gap='md'>
					<Text size='sm'>
						Действие необратимо. Экспорт данных заранее.
					</Text>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button
							tone='danger'
							size='sm'
						>
							Удалить
						</Button>
						<Button
							tone='neutral'
							appearance='outline'
							size='sm'
						>
							Отмена
						</Button>
					</Flex>
				</Flex>
			</Card.Body>
		</Card>
	),
	parameters: story('Пара кнопок в карточке подтверждения.'),
};

export const IconOnly: Story<ButtonProps> = {
	name: 'Variants: Icon only',
	render: () => (
		<Flex
			width='auto'
			gap='sm'
			align='center'
			wrap
		>
			<ButtonIcon
				tone='neutral'
				appearance='ghost'
				aria-label='Меню'
				icon={<IconMenu size={20} />}
			/>
			<ButtonIcon
				
				aria-label='Добавить'
				icon={<IconPlus size={20} />}
			/>
			<ButtonIcon
				tone='brand'
				appearance='soft'
				aria-label='Тонированная'
				icon={<IconPlus size={20} />}
			/>
			<ButtonIcon
				tone='neutral'
				appearance='outline'
				data-shape='circle'
				aria-label='Поиск'
				icon={<IconSearch size={20} />}
			/>
			<ButtonIcon
				tone='danger'
				aria-label='Удалить'
				icon={<IconCross size={18} />}
			/>
			<ButtonIcon
				tone='neutral'
				appearance='ghost'
				aria-label='Добавить'
				icon={<IconPlus size={20} />}
				disabled
			/>
		</Flex>
	),
	parameters: story('`iconOnly` и `shape="circle"` — компактные кнопки только с иконкой.'),
};

export const DiskClose: Story<ButtonProps> = {
	name: 'Compositions: Disk close',
	render: () => (
		<ButtonIcon
			tone='neutral'
			appearance='ghost'
			className={overlayClose.close}
			aria-label='Закрыть'
			icon={<IconCross size={16} />}
		/>
	),
	parameters: story('Закрытие overlay: `overlayClose.close`.'),
};
