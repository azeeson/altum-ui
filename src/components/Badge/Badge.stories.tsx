import type {Meta} from '@storybook/react';
import React from 'react';
import {Badge, BadgeProps} from './Badge';
import {Button} from '../Button/Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Text} from '../Text/Text';
import {IconBell} from '../../icons/icons/IconBell';
import {IconMail} from '../../icons/icons/IconMail';
import {IconMessage} from '../../icons/icons/IconMessage';
import {componentParameters, story, Story} from '../../storybook/meta';
import {
	StorySection,
	ToneAppearanceCases,
	ValueCases,
} from '../../storybook/showcase';
import {Flex} from '../Flex';

const TONES = [
	'danger',
	'success',
	'info',
	'warning',
	'brand',
	'neutral',
] as const;

export default {
	title: 'altum/Components/Badge',
	component: Badge,
	tags: ['autodocs'],
	parameters: componentParameters('Индикатор уведомлений в виде счётчика или точки поверх дочернего элемента.'),
	argTypes: {
		label: {
			control: 'text',
			description: 'Текст / число бейджа',
		},
		max: {
			control: 'number',
			description: 'Потолок числового label: `{max}+`',
		},
		dot: {
			control: 'boolean',
			description: 'Показать точку вместо числа',
		},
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
				options: [
					'solid',
					'soft',
					'outline',
					'ghost'
				],
			},
			description: 'Поверхность бейджа',
		},
		size: {
			control: {
				type: 'select',
				options: ['sm', 'md', 'lg']
			},
		},
		position: {
			control: {
				type: 'select',
				options: ['overlay', 'standalone']
			},
		},
	},
} satisfies Meta<typeof Badge>;

export const Playground: Story<BadgeProps> = {
	name: 'Playground',
	render: (args) => (
		<Badge {...args}>
			<Button tone='neutral' appearance='outline'>
				Входящие
			</Button>
		</Badge>
	),
	args: {
		label: 9,
		tone: 'danger',
		appearance: 'soft',
		size: 'md',
		dot: false,
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Variants: Story<BadgeProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 860}}
		>
			<StorySection
				title='Тон × поверхность'
				description='Тон отвечает за статус, поверхность — за насыщенность бейджа.'
			>
				<ToneAppearanceCases
					render={({tone, appearance}) => (
						<Badge
							label='Новое'
							tone={tone}
							appearance={appearance}
							position='standalone'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Размер меняет диаметр и высоту пилюли, не меняя семантику.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Самый компактный бейдж для плотных строк.',
						},
						{
							value: 'md',
							description: 'Стандартный размер по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупный бейдж для акцентированных счётчиков.',
						},
					]}
					render={(size) => (
						<Badge
							label={12}
							tone='brand'
							appearance='soft'
							size={size}
							position='standalone'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Позиция'
				description='Overlay накладывается на дочерний элемент, standalone остаётся в строке.'
			>
				<ValueCases
					values={[
						{
							value: 'overlay',
							description: 'Счётчик поверх кнопки или иконки, с вырезом под поверхность.',
						},
						{
							value: 'standalone',
							description: 'Бейдж в обычном потоке рядом с текстом или в таблице.',
						},
					]}
					render={(position) => (
						position === 'overlay'
							? (
								<Badge
									label={3}
									tone='danger'
									appearance='solid'
								>
									<ButtonIcon
										tone='neutral'
										appearance='ghost'
										size='sm'
										aria-label='Уведомления'
										icon={<IconBell size={18} />}
									/>
								</Badge>
							)
							: (
								<Badge
									label='Бета'
									tone='info'
									appearance='soft'
									position='standalone'
								/>
							)
					)}
				/>
			</StorySection>
			<StorySection
				title='Содержимое'
				description='Число, текст и точка — три способа сообщить о статусе.'
			>
				<ValueCases
					values={[
						{
							value: 'count',
							description: 'Числовой счётчик; значения больше `max` превращаются в `max+`.',
						},
						{
							value: 'text',
							description: 'Короткая текстовая метка статуса.',
						},
						{
							value: 'dot',
							description: 'Точка без текста — только факт наличия события.',
						},
					]}
					render={(content) => (
						content === 'count'
							? (
								<Badge
									label={12}
									tone='danger'
									position='standalone'
								/>
							)
							: content === 'text'
								? (
									<Badge
										label='Готово'
										tone='success'
										position='standalone'
									/>
								)
								: (
									<Badge
										dot
										tone='warning'
										position='standalone'
									/>
								)
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все сочетания тона и поверхности, размеры, позиции и виды содержимого бейджа.',
	),
};

export const Sizes: Story<BadgeProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			align='center'
		>
			{(['sm', 'md', 'lg'] as const).map((size) => (
				<Badge
					key={size}
					label={5}
					size={size}
					position='standalone'
				/>
			))}
		</Flex>
	),
	parameters: story('Размеры `sm` / `md` / `lg`; `sm` — самый компактный, `lg` — прежний `md`.'),
};

/** Standalone-цифры sm читаются при масштабе 100%. */
export const SmStandaloneCounts: Story<BadgeProps> = {
	name: 'Variants: SM standalone counts',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			align='center'
		>
			{[1, 9, 99].map((n) => (
				<Badge
					key={n}
					label={n}
					size='sm'
					tone='neutral'
					position='standalone'
				/>
			))}
			<Badge
				label='9+'
				size='sm'
				tone='warning'
				position='standalone'
			/>
		</Flex>
	),
	parameters: story('`size="sm"` standalone — 1 / 9 / 99 читаемы.'),
};

export const DotBadge: Story<BadgeProps> = {
	name: 'Variants: Dot badge',
	render: () => (
		<Flex direction='column' gap='sm'>
			<Flex
				align='center'
				width='auto'
				gap='md'
			>
				{TONES.map((tone) => (
					<Badge
						key={tone}
						dot
						tone={tone}
					>
						<Button
							tone='neutral'
							appearance='outline'
							size='sm'
						>
							{tone}
						</Button>
					</Badge>
				))}
			</Flex>
		</Flex>
	),
	parameters: story('Точечный индикатор без числового значения.'),
};

export const Standalone: Story<BadgeProps> = {
	name: 'Variants: Standalone',
	render: () => (
		<Flex
			align='center'
			width='auto'
			gap='sm'
			wrap
		>
			<Badge
				label='Бета'
				tone='info'
				position='standalone'
			/>
			<Badge
				label={12}
				tone='brand'
				position='standalone'
				size='sm'
			/>
			<Badge
				label='99+'
				tone='danger'
				position='standalone'
			/>
		</Flex>
	),
	parameters: story('`position="standalone"` — inline без overlay.'),
};

/** Числовой ноль должен рисовать глиф «0», а не пустую пилюлю. */
export const ZeroContent: Story<BadgeProps> = {
	name: 'Edge cases: Zero content',
	render: () => (
		<Flex
			width='auto'
			gap='md'
			align='center'
		>
			<Badge
				label={0}
				tone='neutral'
				position='standalone'
			/>
			<Badge
				label={5}
				tone='neutral'
				position='standalone'
			/>
			<Badge
				label={0}
				size='sm'
				tone='info'
				position='standalone'
			/>
		</Flex>
	),
	parameters: story('`label={0}` рядом с `label={5}` — глиф «0» виден.'),
};

/** Overlay-бейдж должен полностью оставаться видимым у краёв / overflow-родителей. */
export const OverlayNearEdge: Story<BadgeProps> = {
	name: 'Edge cases: Overlay near edge',
	render: () => (
		<div
			style={{
				overflow: 'hidden',
				padding: 'var(--altum-g-space-2)',
				border: '1px solid var(--altum-color-border)',
				borderRadius: 'var(--altum-g-radius)',
				maxWidth: 200,
			}}
		>
			<Flex
				align='center'
				width='auto'
				gap='md'
				style={{justifyContent: 'flex-end'}}
			>
				<Badge label={9} tone='danger'>
					<Button
						tone='neutral'
						appearance='outline'
						size='sm'
					>
						Входящие
					</Button>
				</Badge>
				<Badge
					label={3}
					size='sm'
					tone='info'
				>
					<Button
						tone='neutral'
						appearance='ghost'
						size='sm'
					>
						Алерты
					</Button>
				</Badge>
			</Flex>
		</div>
	),
	parameters: story(
		'Overlay Badge + запас `--altum-badge-overhang`; родительский `overflow: hidden` не должен обрезать цифры.',
	),
};

/** Плотный icon-rail — бейджи sm + числовой max → 9+. */
export const DenseIconRail: Story<BadgeProps> = {
	name: 'Edge cases: Dense icon rail',
	render: () => (
		<Flex direction='column' gap='md'>
			<p style={{
				margin: 0,
				color: 'var(--altum-color-muted)',
				fontSize: 'var(--altum-g-font-size-sm)'
			}}
			>
				gap ≥ --altum-g-space-3; content 31 → 9+; prefer size=&quot;sm&quot; on icon-only Button sm.
			</p>
			<Flex
				direction='column'
				gap='md'
				style={{width: 'fit-content'}}
			>
				{(
					[[1, IconBell, 'Алерты'], [6, IconMail, 'Почта'], [31, IconMessage, 'Чат'],] as const
				).map(([count, Icon, label]) => (
					<Badge
						key={label}
						label={count}
						size='sm'
						max={9}
						tone='danger'
					>
						<ButtonIcon
							tone='neutral'
							appearance='ghost'
							size='sm'
							icon={<Icon size={18}/>}
							aria-label={label}
						/>
					</Badge>
				))}
			</Flex>
		</Flex>
	),
	parameters: story(
		'Вертикальный rail icon-only Button sm + Badge sm; `max={9}` для двухзначных счётчиков.',
	),
};

export const OverflowLabel: Story<BadgeProps> = {
	name: 'Edge cases: Overflow label',
	render: () => (
		<Flex
			width='auto'
			gap='sm'
			wrap
			align='center'
		>
			<Badge
				label='Очень длинная метка статуса'
				tone='warning'
				position='standalone'
			/>
			<Badge
				label={128}
				max={99}
				tone='danger'
				position='standalone'
			/>
			<Badge
				label={128}
				max={false}
				tone='info'
				position='standalone'
			/>
		</Flex>
	),
	parameters: story('Длинный текст; `max={99}` → 99+; `max={false}` без ограничения.'),
};

export const UsageExample: Story<BadgeProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 360}}
		>
			<Flex
				width='auto'
				gap='sm'
				align='center'
			>
				<Text size='md' weight='medium'>
					Входящие
				</Text>
				<Badge
					label={12}
					tone='danger'
					position='standalone'
					size='sm'
				/>
			</Flex>
			<Flex
				align='center'
				width='auto'
				gap='md'
			>
				<Badge label={3} tone='danger'>
					<ButtonIcon
						tone='neutral'
						appearance='ghost'
						size='sm'
						icon={<IconBell size={18}/>}
						aria-label='Уведомления'
					/>
				</Badge>
				<Badge
					label={9}
					tone='info'
				>
					<Button
						tone='neutral'
						appearance='outline'
						size='sm'
					>
						Сообщения
					</Button>
				</Badge>
			</Flex>
		</Flex>
	),
	parameters: story('Заголовок со standalone-счётчиком и overlay на кнопках.'),
};
