import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Chip, ChipGroup, ChipProps} from './Chip';
import {IconUserId} from '../../icons/icons/IconUserId';
import {IconCheckmark} from '../../icons/icons/IconCheckmark';
import {IconQuestion} from '../../icons/icons/IconQuestion';
import {IconFlag} from '../../icons/icons/IconFlag';
import {IconBell} from '../../icons/icons/IconBell';
import {Card} from '../Card/Card';
import {Badge} from '../Badge/Badge';
import {Text} from '../Text/Text';
import {componentParameters, story, Story} from '../../storybook/meta';
import {
	STORY_TONE_CASES,
	StorySection,
	ToneAppearanceCases,
	ToneCases,
	ValueCases,
} from '../../storybook/showcase';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/Chip',
	component: Chip,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Контентная или интерактивная метка: статусы, размеры, иконка, удаление и toggle-состояние `selected`. Группировка — ChipGroup.',
	),
	argTypes: {
		selected: {
			control: 'boolean',
			description: 'Управляемое выбранное состояние фильтра',
		},
		showCheck: {
			control: 'boolean',
			description: 'Показывать галочку выбранного чипа вместо icon',
		},
		icon: {
			control: {
				type: 'select',
				options: ['none', 'user']
			},
			mapping: {
				none: undefined,
				user: <IconUserId size={14} />,
			},
			description: 'Иконка слева (в Playground — демонстрационная)',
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
			description: 'Поверхность',
		},
		mode: {
			control: {
				type: 'select',
				options: ['chip', 'tag'],
			},
			description: 'Форма: обычная или pill; не влияет на selected',
		},
		size: {
			control: {
				type: 'select',
				options: ['sm', 'md', 'lg'],
			},
			description: 'Размер чипа',
		},
		disabled: {
			control: 'boolean',
		},
		children: {
			control: 'text',
		},
		onClick: {
			action: 'click',
		},
		onRemove: {
			action: 'remove',
		},
	},
} satisfies Meta<typeof Chip>;

export const Playground: Story<ChipProps> = {
	name: 'Playground',
	args: {
		children: 'alex@example.com',
		size: 'md',
		onRemove: () => {},
	},
	parameters: story('Панель Controls: tone, appearance, mode, size, selected, onRemove.'),
};

export const Variants: Story<ChipProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 860}}
		>
			<StorySection
				title='Тон'
				description='Тон задаёт семантику метки; по умолчанию используется мягкая поверхность soft.'
			>
				<ToneCases
					tones={STORY_TONE_CASES}
					render={(tone) => (
						<Chip tone={tone}>
							{tone}
						</Chip>
					)}
				/>
			</StorySection>
			<StorySection
				title='Тон × поверхность'
				description='Тон задаёт семантику метки, поверхность — её визуальный вес.'
			>
				<ToneAppearanceCases
					render={({tone, appearance}) => (
						<Chip
							tone={tone}
							appearance={appearance}
						>
							{tone}
						</Chip>
					)}
				/>
			</StorySection>
			<StorySection
				title='Форма'
				description='`mode` меняет только силуэт: обычный chip или pill-тег.'
			>
				<ValueCases
					values={[
						{
							value: 'chip',
							description: 'Обычная форма с контролируемым скруглением.',
						},
						{
							value: 'tag',
							description: 'Pill-форма для текстовых меток и категорий.',
						},
					]}
					render={(mode) => (
						<Chip mode={mode}>
							{mode}
						</Chip>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Размер меняет высоту чипа и иконок, не меняя форму и состояние выбора.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Компактный чип для плотных фильтров.',
						},
						{
							value: 'md',
							description: 'Стандартный размер по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупный чип для акцентных фильтров.',
						},
					]}
					render={(size) => (
						<Chip
							size={size}
							tone='brand'
							appearance='soft'
						>
							Размер 
							{' '}
							{size}
						</Chip>
					)}
				/>
			</StorySection>
			<StorySection
				title='Состояния'
				description='Выбор, галочка, удаление и disabled — разные визуальные состояния Chip.'
			>
				<ValueCases
					values={[
						{
							value: 'default',
							description: 'Обычный чип без выбора и действия.',
						},
						{
							value: 'selected',
							description: 'Выбранный чип: фон и рамка меняются, `aria-pressed` выставлен.',
						},
						{
							value: 'selectedCheck',
							description: 'Выбранный чип с галочкой через `showCheck`.',
						},
						{
							value: 'removable',
							description: 'Чип с кнопкой удаления и собственным `onRemove`.',
						},
						{
							value: 'disabled',
							description: 'Недоступный чип: клики и удаление отключены.',
						},
					]}
					render={(state) => (
						<Chip
							selected={state === 'selected' || state === 'selectedCheck' ? true : undefined}
							showCheck={state === 'selectedCheck'}
							onRemove={state === 'removable' ? () => {} : undefined}
							disabled={state === 'disabled'}
						>
							{state}
						</Chip>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все сочетания `tone × appearance`, формы, размеры и состояния Chip с описаниями.',
	),
};

export const Sizes: Story<ChipProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<ChipGroup aria-label='Размеры' gap='md'>
			<Chip size='sm' >
				sm
			</Chip>
			<Chip size='md' >
				md
			</Chip>
			<Chip size='lg' >
				lg
			</Chip>
			<Chip
				size='sm'
				tone='info'
				onRemove={() => {}}
			>
				sm + удаление
			</Chip>
			<Chip
				size='md'
				tone='info'
				onRemove={() => {}}
			>
				md + удаление
			</Chip>
			<Chip
				size='lg'
				tone='info'
				onRemove={() => {}}
			>
				lg + удаление
			</Chip>
		</ChipGroup>
	),
	parameters: story('Размеры `sm` / `md` / `lg`.'),
};

export const Modes: Story<ChipProps> = {
	name: 'Variants: Modes',
	render: () => (
		<div style={{
			display: 'flex',
			flexDirection: 'column',
			gap: 'var(--altum-g-space-4)',
		}}
		>
			<div>
				<div style={{
					marginBottom: 'var(--altum-g-space-2)',
					fontSize: 13,
					color: 'var(--altum-color-muted)'
				}}
				>
					Chip — рамочная метка, фильтр или удаляемое значение
				</div>
				<ChipGroup aria-label='Чипы'>
					<Chip
						selected
						tone='brand'
						onClick={() => {}}
					>
						Фильтр
					</Chip>
					<Chip
						tone='brand'
						onClick={() => {}}
					>
						Тонированный
					</Chip>
					<Chip
						tone='success'
						onRemove={() => {}}
					>
						Удаляемый
					</Chip>
				</ChipGroup>
			</div>
			<div>
				<div style={{
					marginBottom: 'var(--altum-g-space-2)',
					fontSize: 13,
					color: 'var(--altum-color-muted)'
				}}
				>
					Badge — неинтерактивный статусный pill
				</div>
				<Flex
					align='center'
					width='auto'
					gap='sm'
				>
					<Badge
						position='standalone'
						tone='brand'
						label='Статус'
					/>
					<Badge
						position='standalone'
						tone='success'
						label='Готово'
					/>
					<Chip
						tone='warning'
						onRemove={() => {}}
					>
						С удалением
					</Chip>
					<Chip
						tone='info'
						onClick={() => {}}
					>
						Кликабельный
					</Chip>
				</Flex>
			</div>
		</div>
	),
	parameters: story('Chip сохраняет рамку и интерактивность; простые статусные метки используют Badge.'),
};

export const Active: Story<ChipProps> = {
	name: 'Variants: Active',
	render: function ActiveRender() {
		const [selected, setSelected] = useState<string[]>(['inbox']);

		const toggle = (id: string) => {
			setSelected((current) => (
				current.includes(id)
					? current.filter((item) => item !== id)
					: [...current, id]
			));
		};

		const filters = [
			{
				id: 'inbox',
				label: 'Входящие',
				tone: 'brand' as const,
			},
			{
				id: 'starred',
				label: 'Избранное',
				tone: 'warning' as const,
			},
			{
				id: 'done',
				label: 'Готово',
				tone: 'success' as const,
			},
			{
				id: 'alerts',
				label: 'Алерты',
				tone: 'danger' as const,
			},
		];

		return (
			<ChipGroup aria-label='Фильтры'>
				{filters.map((filter) => (
					<Chip
						key={filter.id}
						tone={filter.tone}
						selected={selected.includes(filter.id)}
						onClick={() => toggle(filter.id)}
					>
						{filter.label}
					</Chip>
				))}
			</ChipGroup>
		);
	},
	parameters: story('`selected` + onClick — фильтры с aria-pressed.'),
};

export const WithIcon: Story<ChipProps> = {
	name: 'Variants: With icon',
	render: () => (
		<ChipGroup aria-label='Чипы с иконками'>
			<Chip
				tone='success'
				icon={<IconCheckmark size={14} />}
				onRemove={() => {}}
			>
				Готово
			</Chip>
			<Chip tone='info' icon={<IconQuestion size={14} />}>
				Подсказка
			</Chip>
			<Chip tone='warning' icon={<IconFlag size={14} />}>
				Внимание
			</Chip>
			<Chip
				tone='danger'
				icon={<IconBell size={14} />}
				onRemove={() => {}}
			>
				Ошибка
			</Chip>
			<Chip icon={<IconUserId size={14} />} onRemove={() => {}}>
				Общий пользователь
			</Chip>
		</ChipGroup>
	),
	parameters: story('Иконка в начале и опциональный крестик.'),
};

export const Removable: Story<ChipProps> = {
	name: 'Variants: Removable',
	render: function RemovableRender() {
		const [chips, setChips] = useState(['React', 'TypeScript', 'CSS Modules']);

		return (
			<ChipGroup aria-label='Удаляемые чипы'>
				{chips.map((chip) => (
					<Chip
						key={chip}
						
						onRemove={() => setChips((current) => current.filter((item) => item !== chip))}
						removeLabel={`Удалить ${chip}`}
					>
						{chip}
					</Chip>
				))}
				<Chip
					mode='tag'
					onRemove={() => {}}
					removeLabel='Удалить Tag'
				>
					Tag
				</Chip>
			</ChipGroup>
		);
	},
	parameters: story('Прямоугольный крестик вызывает onRemove, включая mode="tag".'),
};

export const Clickable: Story<ChipProps> = {
	name: 'Variants: Clickable',
	render: function ClickableRender() {
		const [log, setLog] = useState('—');
		return (
			<Flex direction='column' gap='sm'>
				<ChipGroup aria-label='Кликабельные чипы'>
					<Chip tone='brand' onClick={() => setLog('Активные')}>
						Фильтр: Активные
					</Chip>
					<Chip tone='info' onClick={() => setLog('Инфо')}>
						Инфо-фильтр
					</Chip>
				</ChipGroup>
				<Text size='sm' color='muted'>
					Выбрано:
					{' '}
					{log}
				</Text>
			</Flex>
		);
	},
	parameters: story('Кликабельный чип-фильтр.'),
};

export const Disabled: Story<ChipProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<ChipGroup aria-label='Заблокированные'>
			<Chip disabled>
				Chip
			</Chip>
			<Chip
				tone='info'
				disabled
				onRemove={() => {}}
			>
				Tag
			</Chip>
			<Chip
				selected
				disabled
				onClick={() => {}}
			>
				Toggle
			</Chip>
		</ChipGroup>
	),
	parameters: story('`disabled` снимает клик и удаление.'),
};

export const OverflowText: Story<ChipProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 200}}>
			<Chip
				
				onRemove={() => {}}
			>
				Очень длинная метка фильтра, которая не помещается в одну строку
			</Chip>
		</div>
	),
	parameters: story('Длинный текст внутри чипа.'),
};

export const Interaction: Story<ChipProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [chips, setChips] = useState(['React', 'TypeScript']);
		return (
			<ChipGroup aria-label='Удаление'>
				{chips.map((chip) => (
					<Chip
						key={chip}
						
						onRemove={() => setChips((current) => current.filter((item) => item !== chip))}
						removeLabel={`Удалить ${chip}`}
					>
						{chip}
					</Chip>
				))}
			</ChipGroup>
		);
	},
	play: async ({canvasElement}) => {
		const remove = canvasElement.querySelector('[aria-label="Удалить React"]') as HTMLButtonElement | null;
		remove?.click();
	},
	parameters: story('Play удаляет чип React.'),
};

export const UsageExample: Story<ChipProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [selected, setSelected] = useState<string[]>(['inbox']);
		const toggle = (id: string) => {
			setSelected((current) => (
				current.includes(id)
					? current.filter((item) => item !== id)
					: [...current, id]
			));
		};
		return (
			<Card
				style={{maxWidth: 400}}
			>
				<Card.Header>
					<Text weight='bold'>
						Фильтры почты
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<ChipGroup aria-label='Фильтры'>
							{[
								{
									id: 'inbox',
									label: 'Входящие'
								},
								{
									id: 'starred',
									label: 'Избранное'
								},
								{
									id: 'done',
									label: 'Готово'
								},
							].map((filter) => (
								<Chip
									key={filter.id}
									selected={selected.includes(filter.id)}
									
									onClick={() => toggle(filter.id)}
								>
									{filter.label}
								</Chip>
							))}
						</ChipGroup>
						<Text size='sm' color='muted'>
							Выбрано:
							{' '}
							{selected.join(', ') || 'нет'}
						</Text>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Группа фильтров-чипов в карточке.'),
};

export const Group: Story<ChipProps> = {
	name: 'Compositions: Group',
	render: () => (
		<div style={{
			display: 'flex',
			flexDirection: 'column',
			gap: 'var(--altum-g-space-4)',
		}}
		>
			<ChipGroup gap='sm' aria-label='Плотно'>
				<Chip tone='info' size='sm'>
					sm
				</Chip>
				<Chip tone='info' size='sm'>
					gap
				</Chip>
			</ChipGroup>
			<ChipGroup gap='md' aria-label='Обычно'>
				<Chip tone='success'>
					md
				</Chip>
				<Chip tone='success'>
					gap
				</Chip>
			</ChipGroup>
			<ChipGroup gap='lg' aria-label='Широко'>
				<Chip tone='warning' size='lg'>
					lg
				</Chip>
				<Chip tone='warning' size='lg'>
					gap
				</Chip>
			</ChipGroup>
		</div>
	),
	parameters: story('ChipGroup — промежуток `sm` / `md` / `lg`.'),
};

/** Wrap держит равный gap; последний ряд упакован влево (без растяжения space-between). */
export const WrapUnevenLabels: Story<ChipProps> = {
	name: 'Edge cases: Wrap uneven labels',
	render: () => (
		<div style={{
			width: 360,
			border: '1px solid var(--altum-color-border)',
			borderRadius: 'var(--altum-g-radius)',
			padding: 'var(--altum-g-space-3)'
		}}
		>
			<ChipGroup gap='md' aria-label='Неравные лейблы'>
				{[
					'Все',
					'Дизайн-система',
					'UI',
					'Доступность',
					'Формы',
					'Оверлеи и порталы',
					'Графики',
					'Документация',
				].map((label) => (
					<Chip
						key={label}
						
						size='sm'
					>
						{label}
					</Chip>
				))}
			</ChipGroup>
		</div>
	),
	parameters: story(
		'~360px контейнер, unequal chips — gap ровный, хвост последней строки left-packed.',
	),
};
