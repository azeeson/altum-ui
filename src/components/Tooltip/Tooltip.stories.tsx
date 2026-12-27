import type {Meta, StoryObj} from '@storybook/react';
import React from 'react';
import {Tooltip} from './Tooltip';
import {Button} from '../Button/Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {TextField} from '../TextField/TextField';
import {Dropdown} from '../Dropdown/Dropdown';
import {ThemeProvider} from '../ThemeProvider/ThemeProvider';
import {IconHome} from '../../icons/icons/IconHome';
import {IconSearch} from '../../icons/icons/IconSearch';
import {IconGear} from '../../icons/icons/IconGear';
import {IconHelp} from '../../icons/icons/IconHelp';
import {IconCross} from '../../icons/icons/IconCross';
import {componentParameters, story} from '../../storybook/meta';
import {playFocus} from '../../storybook/play';
import {ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';
import {uRef} from '../../core/utils/bundle';

const SIDE_LABELS = {
	top: 'Верх',
	right: 'Право',
	bottom: 'Низ',
	left: 'Лево',
} as const;

const SIDE_CONTENT = {
	top: 'Подсказка сверху',
	right: 'Подсказка справа',
	bottom: 'Подсказка снизу',
	left: 'Подсказка слева',
} as const;

export default {
	title: 'altum/Components/Tooltip',
	component: Tooltip,
	tags: ['autodocs'],
	parameters: componentParameters('Всплывающая подсказка при наведении на дочерний элемент.'),
	argTypes: {
		content: {
			control: 'text',
			description: 'Текст подсказки'
		},
		side: {
			control: 'select',
			options: [
				'top',
				'bottom',
				'left',
				'right',
			],
			description: 'Сторона подсказки',
		},
		disabled: {
			control: 'boolean',
			description: 'Не показывать подсказку',
		},
		openDelay: {
			control: 'number',
			description: 'Задержка открытия, мс',
		},
		closeDelay: {
			control: 'number',
			description: 'Задержка закрытия, мс',
		},
	},
} satisfies Meta<typeof Tooltip>;

type TooltipStory = StoryObj<typeof Tooltip>;

export const Playground: TooltipStory = {
	name: 'Playground',
	render: (args) => (
		<div style={{
			display: 'flex',
			justifyContent: 'center',
			padding: '40px'
		}}
		>
			<Tooltip
				content={args.content}
				side={args.side}
				disabled={args.disabled}
				openDelay={args.openDelay}
				closeDelay={args.closeDelay}
			>
				{(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						tone='neutral'
						appearance='outline'
					>
						Наведи на меня
					</Button>
				)}
			</Tooltip>
		</div>
	),
	args: {
		content: 'Полезная подсказка сверху',
		side: 'top',
		disabled: false,
		openDelay: 200,
		closeDelay: 100,
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Variants: TooltipStory = {
	name: 'Variants: All variants',
	render: () => (
		<div style={{padding: '40px'}}>
			<ValueCases
				style={{maxWidth: 720}}
				values={[
					{
						value: 'top',
						description: 'Подсказка над триггером — значение по умолчанию.',
					},
					{
						value: 'right',
						description: 'Подсказка справа от триггера.',
					},
					{
						value: 'bottom',
						description: 'Подсказка под триггером.',
					},
					{
						value: 'left',
						description: 'Подсказка слева от триггера.',
					},
				]}
				render={(side) => (
					<Tooltip
						content={SIDE_CONTENT[side]}
						side={side}
					>
						{(props, ref) => (
							<Button
								{...props}
								rootRef={ref}
								tone='neutral'
								appearance='outline'
								size='sm'
							>
								{SIDE_LABELS[side]}
							</Button>
						)}
					</Tooltip>
				)}
			/>
		</div>
	),
	parameters: story(
		'Все четыре стороны подсказки: top / right / bottom / left.',
	),
};

export const Open: TooltipStory = {
	name: 'Variants: Open',
	render: () => (
		<div style={{
			display: 'flex',
			justifyContent: 'center',
			padding: '48px'
		}}
		>
			<Tooltip
				content='Подсказка открыта по умолчанию'
				side='top'
				open
				openDelay={0}
			>
				{(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						tone='neutral'
						appearance='outline'
					>
						Якорь
					</Button>
				)}
			</Tooltip>
		</div>
	),
	parameters: story('`open` — видимая подсказка для визуальной регрессии.'),
};

export const Dark: TooltipStory = {
	name: 'Variants: Dark',
	render: () => (
		<ThemeProvider theme='dark'>
			<div style={{
				display: 'flex',
				justifyContent: 'center',
				padding: 'var(--altum-g-space-9)',
				background: 'var(--altum-color-bg)',
			}}
			>
				<Tooltip
					content='Тёмный пузырь со светлым текстом и тонкой рамкой'
					side='top'
					open
					openDelay={0}
				>
					{(props, ref) => (
						<Button
							{...props}
							rootRef={ref}
							tone='neutral'
							appearance='outline'
						>
							Тёмная тема
						</Button>
					)}
				</Tooltip>
			</div>
		</ThemeProvider>
	),
	parameters: story('Локальный `ThemeProvider theme="dark"`: пузырь `#303033`, текст slate-50 и dropdown border.'),
};

export const WithDropdown: TooltipStory = {
	name: 'Compositions: With Dropdown',
	render: () => (
		<div style={{
			display: 'flex',
			justifyContent: 'center',
			padding: 'var(--altum-g-space-9)',
		}}
		>
			<Dropdown
				defaultOpen
				popupRole='menu'
				mobileTitle='Действия'
				trigger={(dropdownProps, dropdownRef) => (
					<Tooltip
						content='Открыть действия'
						open
						openDelay={0}
					>
						{(tipProps, tipRef) => (
							<Button
								tone='neutral'
								appearance='outline'
								{...dropdownProps}
								{...tipProps}
								rootRef={uRef(dropdownRef, tipRef)}
							>
								Действия
							</Button>
						)}
					</Tooltip>
				)}
			>
				<div style={{padding: 'var(--altum-g-space-3)'}}>
					<Text size='sm'>
						Открытая панель скрывает подсказку своего триггера.
					</Text>
				</div>
			</Dropdown>
		</div>
	),
	parameters: story('Tooltip `open` и Dropdown `defaultOpen`: production CSS оставляет видимой только панель.'),
};

export const Disabled: TooltipStory = {
	name: 'Edge cases: Disabled',
	render: () => (
		<div style={{
			display: 'flex',
			justifyContent: 'center',
			padding: '40px'
		}}
		>
			<Tooltip
				content='Не должно появиться'
				disabled
			>
				{(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						tone='neutral'
						appearance='outline'
					>
						Без подсказки
					</Button>
				)}
			</Tooltip>
		</div>
	),
	parameters: story('`disabled` подавляет показ.'),
};

export const DisabledTrigger: TooltipStory = {
	name: 'Edge cases: Disabled trigger',
	render: () => (
		<div style={{
			display: 'flex',
			justifyContent: 'center',
			padding: '48px'
		}}
		>
			<Tooltip
				content='Действие недоступно'
				open
				openDelay={0}
			>
				{(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						disabled
					>
						Удалить
					</Button>
				)}
			</Tooltip>
		</div>
	),
	parameters: story('Хост ловит hover над disabled-кнопкой (`pointer-events: none`).'),
};

export const OverflowText: TooltipStory = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{
			display: 'flex',
			justifyContent: 'center',
			padding: '64px'
		}}
		>
			<Tooltip
				content='Полный текст подсказки должен переноситься целиком: это длинное пояснение к полю, которое не умещается в одну строку.'
				side='top'
				open
				openDelay={0}
			>
				{(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						tone='neutral'
						appearance='outline'
						size='sm'
					>
						Длинный текст
					</Button>
				)}
			</Tooltip>
		</div>
	),
	parameters: story('Длинный content с переносом строк.'),
};

/** Пузырь в top layer: предок с overflow:auto не должен его обрезать. */
export const InsideOverflowCard: TooltipStory = {
	name: 'Compositions: Inside overflow card',
	render: () => (
		<div
			style={{
				overflow: 'auto',
				maxHeight: 120,
				maxWidth: 280,
				padding: 'var(--altum-g-space-4)',
				border: '1px solid var(--altum-color-border)',
				borderRadius: 'var(--altum-g-radius)',
			}}
		>
			<p
				style={{
					margin: '0 0 var(--altum-g-space-3)',
					color: 'var(--altum-color-muted)',
				}}
			>
				Прокручиваемая карточка с overflow:auto.
			</p>
			<Tooltip
				content='Полный текст подсказки должен быть виден целиком, без обрезки середины слова.'
				side='top'
			>
				{(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						tone='neutral'
						appearance='outline'
						size='sm'
					>
						Наведи на меня
					</Button>
				)}
			</Tooltip>
		</div>
	),
	parameters: story('Пузырь в top layer: карточка с `overflow: auto` его не обрезает.'),
};

/** Хост не раздувает flex-wrap ряд и не сбивает вертикальное выравнивание. */
export const FlexWrapPills: TooltipStory = {
	name: 'Compositions: Flex wrap pills',
	render: () => (
		<div
			style={{
				display: 'flex',
				flexWrap: 'wrap',
				alignItems: 'center',
				gap: 'var(--altum-g-space-2)',
				maxWidth: 320,
				padding: 'var(--altum-g-space-6)',
				border: '1px solid var(--altum-color-border)',
				borderRadius: 'var(--altum-g-radius)',
			}}
			data-testid='tooltip-flex-wrap'
		>
			{(
				[
					['Сегодня', 'Дата'],
					['2 ч', 'Длительность'],
					['Напомнить', 'Напоминание'],
					['Работа', 'Список'],
					['Каждую неделю', 'Повтор'],
				] as const
			).map(([label, tip]) => (
				<Tooltip
					key={label}
					content={tip}
					side='top'
					openDelay={0}
				>
					{(props, ref) => (
						<Button
							{...props}
							rootRef={ref}
							tone='neutral'
							appearance='outline'
							size='sm'
						>
							{label}
						</Button>
					)}
				</Tooltip>
			))}
			<Tooltip
				content='Вложения'
				side='top'
				openDelay={0}
			>
				{(props, ref) => (
					<ButtonIcon
						{...props}
						rootRef={ref}
						tone='neutral'
						appearance='ghost'
						size='sm'
						icon={<IconHelp size={16}/>}
						aria-label='Вложения'
					/>
				)}
			</Tooltip>
		</div>
	),
	parameters: story(
		'Flex-wrap ряд пилюль: хост равен триггеру, без `align-self` и раздувания.',
	),
};

/** Вложенный Tooltip на крестике: виден только пузырь активного якоря. */
export const NestedClearInPill: TooltipStory = {
	name: 'Compositions: Nested clear in pill',
	render: () => (
		<div
			style={{
				display: 'flex',
				justifyContent: 'center',
				padding: 'var(--altum-g-space-8)',
			}}
			data-testid='tooltip-nested-clear'
		>
			<Tooltip
				content='Дата'
				side='top'
				openDelay={0}
			>
				{(props, ref) => (
					<span
						{...props}
						ref={ref}
						style={{
							display: 'inline-flex',
							alignItems: 'center',
							gap: 'var(--altum-g-space-1)',
							padding: '0 var(--altum-g-space-1) 0 var(--altum-g-space-3)',
							border: '1px solid var(--altum-color-border)',
							borderRadius: 'var(--altum-g-radius-pill)',
							background: 'var(--altum-color-surface)',
						}}
					>
						<Button
							tone='neutral'
							appearance='ghost'
							size='sm'
						>
							Сегодня
						</Button>
						<Tooltip
							content='Сбросить'
							side='top'
							openDelay={0}
						>
							{(tipProps, tipRef) => (
								<ButtonIcon
									{...tipProps}
									rootRef={tipRef}
									tone='neutral'
									appearance='ghost'
									size='sm'
									icon={<IconCross size={14}/>}
									aria-label='Сбросить'
								/>
							)}
						</Tooltip>
					</span>
				)}
			</Tooltip>
		</div>
	),
	parameters: story(
		'Крестик во вложенном Tooltip: при hover только «Сбросить», без пузыря «Дата».',
	),
};

/** Не больше одной подсказки при наведении на плотный вертикальный стек иконок. */
export const IconStackMutex: TooltipStory = {
	name: 'Compositions: Icon stack mutex',
	render: () => (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 'var(--altum-g-space-2)',
				padding: 'var(--altum-g-space-6)',
				width: 'fit-content',
			}}
			data-testid='tooltip-icon-stack'
		>
			{(
				[['Главная', IconHome] as const, ['Поиск', IconSearch] as const, ['Настройки', IconGear] as const,]
			).map(([label, Icon]) => (
				<Tooltip
					key={label}
					content={label}
					side='right'
					openDelay={200}
				>
					{(props, ref) => (
						<ButtonIcon
							{...props}
							rootRef={ref}
							tone='neutral'
							appearance='ghost'
							size='sm'
							icon={<Icon size={18}/>}
							aria-label={label}
						/>
					)}
				</Tooltip>
			))}
		</div>
	),
	parameters: story(
		'Быстрый hover по стеку — не больше одной подсказки одновременно (hover mutex).',
	),
};

export const Interaction: TooltipStory = {
	name: 'Interaction',
	render: () => (
		<div style={{
			display: 'flex',
			justifyContent: 'center',
			padding: '48px'
		}}
		>
			<Tooltip
				content='Открыто по фокусу'
				side='top'
				openDelay={0}
			>
				{(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						tone='neutral'
						appearance='outline'
					>
						Сфокусируй меня
					</Button>
				)}
			</Tooltip>
		</div>
	),
	play: async ({canvasElement}) => {
		await playFocus(canvasElement, 'button');
	},
	parameters: story('Play: клавиатурный фокус (`:focus-visible`) открывает подсказку.'),
};

export const UsageExample: TooltipStory = {
	name: 'Compositions: Usage example',
	render: () => (
		<div style={{
			maxWidth: 400,
			paddingTop: 48
		}}
		>
			<Card>
				<Flex direction='column' gap='md'>
					<Flex
						width='auto'
						gap='sm'
						align='center'
					>
						<Text size='sm' weight='medium'>
							API-ключ
						</Text>
						<Tooltip
							content='Ключ даёт доступ только к чтению метрик. Не публикуйте его в репозитории.'
							side='top'
						>
							{(props, ref) => (
								<ButtonIcon
									{...props}
									rootRef={ref}
									tone='neutral'
									appearance='ghost'
									size='sm'
									icon={<IconHelp size={16}/>}
									aria-label='Подсказка про API-ключ'
								/>
							)}
						</Tooltip>
					</Flex>
					<TextField
						label='Ключ'
						defaultValue='altum_live_••••'
						width='full'
					/>
				</Flex>
			</Card>
		</div>
	),
	parameters: story('Подсказка у лейбла поля в карточке настроек.'),
};
