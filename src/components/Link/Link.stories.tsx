import type {Meta} from '@storybook/react';
import React from 'react';
import {Link, LinkProps} from './Link';
import {Text} from '../Text/Text';
import {Box} from '../Box/Box';
import {Card} from '../Card/Card';
import {Button} from '../Button/Button';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

type RouterLinkMockProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
	to: string;
};

/** Минимальный двойник роутерного `<Link to>`: принимает `to` и `ref`. */
const RouterLinkMock = React.forwardRef<HTMLAnchorElement, RouterLinkMockProps>(
	({to, ...rest}, ref) => (
		<a
			{...rest}
			ref={ref}
			href={to}
		/>
	),
);
RouterLinkMock.displayName = 'RouterLinkMock';

export default {
	title: 'altum/Components/Link',
	component: Link,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Ссылка с вариантами, размерами, цветами `--altum-color-link-*` и полиморфным `as`.',
	),
	argTypes: {
		href: {
			control: 'text',
			description: 'URL ссылки',
		},
		variant: {
			control: {
				type: 'select',
				options: ['primary', 'secondary', 'muted'],
			},
			description: 'Визуальный вариант',
		},
		tone: {
			control: {
				type: 'select',
				options: ['default', 'danger'],
			},
			description: 'Деструктивное действие',
		},
		size: {
			control: {
				type: 'select',
				options: [
					'xs',
					'sm',
					'md',
					'lg',
					'xl'
				],
			},
			description: 'Размер (без значения — inherit)',
		},
		weight: {
			control: {
				type: 'select',
				options: ['normal', 'medium', 'bold'],
			},
			description: 'Начертание',
		},
		as: {
			control: false,
			description: 'Полиморфный корень: тег или компонент роутера (`RouterLink`)',
		},
		children: {
			control: 'text',
			description: 'Текст ссылки',
		},
		onClick: {
			action: 'click',
		},
	},
} satisfies Meta<typeof Link>;

export const Playground: Story<LinkProps> = {
	name: 'Playground',
	render: (args) => (
		<Link href='#' {...args}>
			{args.children ?? 'Нажмите сюда для перехода по ссылке'}
		</Link>
	),
	args: {
		children: 'Нажмите сюда для перехода по ссылке',
		variant: 'primary',
		tone: 'default',
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Variants: Story<LinkProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 640}}
		>
			<StorySection
				title='Вариант'
				description='Вариант задаёт визуальный вес ссылки в тексте и навигации.'
			>
				<ValueCases
					values={[
						{
							value: 'primary',
							description: 'Основная ссылка: brand-цвет и заметное подчёркивание.',
						},
						{
							value: 'secondary',
							description: 'Вторая по важности ссылка: спокойнее основной.',
						},
						{
							value: 'muted',
							description: 'Вспомогательная или мета-ссылка без акцента.',
						},
					]}
					render={(variant) => (
						<Link href='#' variant={variant}>
							Ссылка variant=&quot;
							{variant}
							&quot;
						</Link>
					)}
				/>
			</StorySection>
			<StorySection
				title='Тон'
				description='Тон меняет семантику: обычная навигация или деструктивное действие.'
			>
				<ValueCases
					values={[
						{
							value: 'default',
							description: 'Обычная ссылка без опасного акцента.',
						},
						{
							value: 'danger',
							description: 'Деструктивное действие: красный цвет текста.',
						},
					]}
					render={(tone) => (
						<Link href='#' tone={tone}>
							Ссылка tone=&quot;
							{tone}
							&quot;
						</Link>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все варианты `primary` / `secondary` / `muted` и оба тона `default` / `danger` с пояснениями.',
	),
};

export const Sizes: Story<LinkProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex direction='column' gap='sm'>
			{([
				'xs',
				'sm',
				'md',
				'lg',
				'xl'
			] as const).map((size) => (
				<Link
					key={size}
					href='#'
					size={size}
				>
					Link size=
					{size}
				</Link>
			))}
			<Text size='md'>
				Inline
				{' '}
				<Link href='#'>
					без size (inherit)
				</Link>
				{' '}
				в тексте
			</Text>
		</Flex>
	),
	parameters: story('Размеры `xs`–`xl`; без `size` — наследование от родителя.'),
};

export const OverflowText: Story<LinkProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 200}}>
			<Link href='#'>
				Очень длинный текст ссылки, который переносится на несколько строк
			</Link>
		</div>
	),
	parameters: story('Длинный текст ссылки в узком контейнере.'),
};

export const OnBox: Story<LinkProps> = {
	name: 'Compositions: On box',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 480}}
		>
			<Flex
				align='center'
				width='auto'
				gap='md'
				wrap
			>
				{(['outlined', 'tinted', 'overlay'] as const).map((variant) => {
					const box = (
						<Box
							variant={variant}
							border
							style={{padding: 'var(--altum-g-space-3)'}}
						>
							<Flex direction='column' gap='xs'>
								<Text size='sm' weight='bold'>
									Box
									{' '}
									{variant}
								</Text>
								<Flex
									align='center'
									width='auto'
									gap='sm'
									wrap
								>
									<Link
										href='#'
										variant='primary'
										size='sm'
									>
										Primary
									</Link>
									<Link
										href='#'
										variant='secondary'
										size='sm'
									>
										Secondary
									</Link>
									<Link
										href='#'
										variant='muted'
										size='sm'
									>
										Muted
									</Link>
									<Link
										href='#'
										tone='danger'
										size='sm'
									>
										Danger
									</Link>
								</Flex>
							</Flex>
						</Box>
					);
					if (variant === 'overlay') {
						return (
							<div
								key={variant}
								style={{
									padding: 12,
									borderRadius: 12,
									background: 'linear-gradient(135deg, #0f172a, #334155)',
								}}
							>
								{box}
							</div>
						);
					}
					return (
						<React.Fragment key={variant}>
							{box}
						</React.Fragment>
					);
				})}
			</Flex>
		</Flex>
	),
	parameters: story('Ссылки на заливках Box — те же `--altum-color-link-*`, без ремапа.'),
};

export const Polymorphic: Story<LinkProps> = {
	name: 'Variants: Polymorphic',
	render: () => (
		<Flex direction='column' gap='sm'>
			<Link
				as={RouterLinkMock}
				to='/docs'
				variant='secondary'
			>
				RouterLinkMock → /docs
			</Link>
			<Link
				as='button'
				type='button'
				onClick={() => undefined}
			>
				Кнопка с семантикой ссылки
			</Link>
			<Link
				href='/native'
				target='_blank'
			>
				Нативный &lt;a&gt; с target=&quot;_blank&quot;
			</Link>
		</Flex>
	),
	parameters: story('Полиморфизм: `as={RouterLink}` пробрасывает `to` и `ref`, `as="button"` даёт кнопку, без legacy slot.'),
};

export const Interaction: Story<LinkProps> = {
	name: 'Interaction',
	render: () => (
		<Link href='#docs'>
			Документация
		</Link>
	),
	play: async ({canvasElement}) => {
		canvasElement.querySelector('a')?.focus();
	},
	parameters: story('Play ставит фокус на ссылку (focus-visible).'),
};

export const UsageExample: Story<LinkProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Card
			style={{maxWidth: 400}}
		>
			<Card.Header>
				<Text weight='bold'>
					Нет аккаунта?
				</Text>
			</Card.Header>
			<Card.Body>
				<Flex direction='column' gap='md'>
					<Text size='sm'>
						Создайте учётную запись или
						{' '}
						<Link href='#' size='sm'>
							восстановите доступ
						</Link>
						.
					</Text>
					<Flex
						width='auto'
						gap='sm'
						align='center'
					>
						<Button size='sm'>
							Зарегистрироваться
						</Button>
						<Link
							href='#'
							variant='muted'
							size='sm'
						>
							Узнать больше
						</Link>
					</Flex>
				</Flex>
			</Card.Body>
		</Card>
	),
	parameters: story('Ссылка в тексте карточки рядом с кнопкой.'),
};
