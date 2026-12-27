import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {TextareaField, TextareaFieldProps} from './TextareaField';
import {TextField} from '../TextField/TextField';
import {Button} from '../Button/Button';
import {Fieldset} from '../Fieldset/Fieldset';
import {
	componentParameters,
	fieldArgTypes,
	STORY_OVERFLOW_LABEL,
	story,
	Story,
} from '../../storybook/meta';
import {playFocus, playType} from '../../storybook/play';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/FormField/TextareaField',
	component: TextareaField,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Многострочное текстовое поле с меткой, валидацией и настраиваемым числом строк.',
	),
	args: {
		label: 'Описание',
		size: 'md',
		width: 'full',
		autoResize: true,
		minRows: 1,
	},
	argTypes: {
		...fieldArgTypes,
		minRows: {
			control: 'number',
			description: 'Минимальное число строк (по умолчанию 1 — как у TextField)',
		},
		maxHeight: {
			control: 'number',
			description: 'Максимальная высота в px до появления скролла',
		},
		autoResize: {
			control: 'boolean',
			description: 'Автоматически растягивать по содержимому',
		},
	},
} satisfies Meta<typeof TextareaField>;

export const Playground: Story<TextareaFieldProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [value, setValue] = useState('');
		return (
			<TextareaField
				{...args}
				value={value}
				onChange={(e) => {
					args.onChange?.(e);
					setValue(e.target.value);
				}}
				id='textarea-playground'
			/>
		);
	},
	args: {
		label: 'Описание',
		placeholder: ' ',
		size: 'md',
		width: 'full',
		minRows: 1,
		autoResize: true,
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Sizes: Story<TextareaFieldProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 400}}
		>
			<TextareaField
				label='Маленький'
				size='sm'
				id='textarea-sm'
				width='full'
			/>
			<TextareaField
				label='Средний'
				size='md'
				id='textarea-md'
				width='full'
			/>
			<TextareaField
				label='Большой'
				size='lg'
				id='textarea-lg'
				width='full'
			/>
		</Flex>
	),
	parameters: story('Три размера многострочного поля: sm, md, lg.'),
};

export const LabelPlacement: Story<TextareaFieldProps> = {
	name: 'Variants: Label placement',
	render: function LabelPlacementRender() {
		const [withLabel, setWithLabel] = useState('');
		const [withoutLabel, setWithoutLabel] = useState('');
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 400}}
			>
				<TextareaField
					label='Заметки'
					value={withLabel}
					onChange={(e) => setWithLabel(e.target.value)}
					width='full'
				/>
				<TextareaField
					aria-label='Заметки'
					placeholder='Текст заметки'
					value={withoutLabel}
					onChange={(e) => setWithoutLabel(e.target.value)}
					width='full'
				/>
			</Flex>
		);
	},
	parameters: story('С `label` — floating-лейбл; без `label` виден placeholder.'),
};

export const Disabled: Story<TextareaFieldProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 400}}
		>
			<TextareaField
				label='Заблокировано'
				disabled
				value='Нельзя изменить'
				width='full'
			/>
			<TextareaField
				label='Только чтение'
				readOnly
				value='Только просмотр'
				width='full'
			/>
		</Flex>
	),
	parameters: story('`disabled` и `readOnly`.'),
};

export const WithValue: Story<TextareaFieldProps> = {
	name: 'Variants: With value',
	render: function WithValueRender() {
		const [value, setValue] = useState('Заметки по задаче.');
		return (
			<TextareaField
				label='Заметки'
				value={value}
				onChange={(e) => setValue(e.target.value)}
				width='full'
				id='textarea-value'
			/>
		);
	},
	parameters: story('Контролируемое поле с предзаполненным значением.'),
};

export const WithError: Story<TextareaFieldProps> = {
	name: 'Edge cases: With error',
	args: {
		label: 'Комментарий',
		error: 'Комментарий обязателен',
		width: 'full',
		id: 'textarea-error',
	},
	parameters: story('Поле с ошибкой валидации.'),
};

export const Empty: Story<TextareaFieldProps> = {
	name: 'Edge cases: Empty',
	args: {
		label: 'Комментарий',
		description: 'Кратко опишите задачу',
		width: 'full',
	},
	parameters: story('Пустое поле с подсказкой.'),
};

export const OverflowText: Story<TextareaFieldProps> = {
	name: 'Edge cases: Overflow text',
	render: function OverflowRender() {
		const [value, setValue] = useState(
			`${STORY_OVERFLOW_LABEL}. `.repeat(8).trim(),
		);
		return (
			<TextareaField
				label={STORY_OVERFLOW_LABEL}
				value={value}
				onChange={(e) => setValue(e.target.value)}
				width='full'
				maxHeight={120}
			/>
		);
	},
	parameters: story('Длинный лейбл и длинный текст — скролл после maxHeight.'),
};

export const AutoResize: Story<TextareaFieldProps> = {
	name: 'Variants: Auto resize',
	render: function AutoResizeRender() {
		const [value, setValue] = useState('');
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 400}}
			>
				<TextField
					label='TextField'
					width='full'
					id='textarea-compare-textfield'
				/>
				<TextareaField
					label='TextareaField'
					value={value}
					onChange={(e) => setValue(e.target.value)}
					width='full'
					autoResize
					id='textarea-auto-resize'
				/>
			</Flex>
		);
	},
	parameters: story('Начальная высота как у TextField. Поле растёт при переносе строк.'),
};

export const WithMaxHeight: Story<TextareaFieldProps> = {
	name: 'Variants: With max height',
	render: function WithMaxHeightRender() {
		const [value, setValue] = useState(
			'Длинный текст, который не помещается в ограниченную высоту.\n'.repeat(6).trim(),
		);
		return (
			<TextareaField
				label='Ограниченная высота'
				value={value}
				onChange={(e) => setValue(e.target.value)}
				width='full'
				maxHeight={120}
				id='textarea-max-height'
			/>
		);
	},
	parameters: story('maxHeight=120 — дальше появляется вертикальный скролл.'),
};

export const UnlimitedGrowth: Story<TextareaFieldProps> = {
	name: 'Variants: Unlimited growth',
	render: function UnlimitedGrowthRender() {
		const [value, setValue] = useState('Строка 1\nСтрока 2\nСтрока 3');
		return (
			<TextareaField
				label='Без лимита высоты'
				value={value}
				onChange={(e) => setValue(e.target.value)}
				width='full'
				id='textarea-unlimited'
			/>
		);
	},
	parameters: story('Без maxHeight поле растёт сколько нужно для текста.'),
};

export const Focused: Story<TextareaFieldProps> = {
	name: 'Edge cases: Focused',
	render: () => (
		<div style={{maxWidth: 400}}>
			<TextareaField
				label='Заметки'
				defaultValue='Черновик'
				width='full'
			/>
		</div>
	),
	play: async ({canvasElement}) => {
		await playFocus(canvasElement, 'textarea');
	},
	parameters: story('Программный фокус — chrome `:focus-within`.'),
};

export const Interaction: Story<TextareaFieldProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [value, setValue] = useState('');
		return (
			<div style={{maxWidth: 400}}>
				<TextareaField
					label='Комментарий'
					value={value}
					onChange={(e) => setValue(e.target.value)}
					width='full'
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		await playType(canvasElement, 'Первая строка\nВторая строка', 'textarea');
	},
	parameters: story('Play: многострочный ввод, авто-рост.'),
};

export const UsageExample: Story<TextareaFieldProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [title, setTitle] = useState('');
		const [body, setBody] = useState('');
		return (
			<div style={{maxWidth: 440}}>
				<Fieldset
					legend='Новая задача'
					description='Краткое название и подробности.'
					footer={(
						<Flex
							align='center'
							width='auto'
							gap='sm'
							justify='end'
						>
							<Button tone='neutral' appearance='outline'>
								Отмена
							</Button>
							<Button >
								Создать
							</Button>
						</Flex>
					)}
				>
					<TextField
						label='Название'
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						width='full'
					/>
					<TextareaField
						label='Описание'
						value={body}
						onChange={(e) => setBody(e.target.value)}
						description='Можно несколько абзацев'
						width='full'
						maxHeight={160}
					/>
				</Fieldset>
			</div>
		);
	},
	parameters: story('TextField + TextareaField в форме задачи.'),
};
