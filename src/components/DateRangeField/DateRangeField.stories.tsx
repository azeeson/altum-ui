import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {DateRangeField, DateRangeFieldProps, type DateRangeValue} from './DateRangeField';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {Fieldset} from '../Fieldset/Fieldset';
import {
	componentParameters,
	fieldArgTypes,
	STORY_OVERFLOW_LABEL,
	story,
	Story,
} from '../../storybook/meta';
import {playClick, playFocus} from '../../storybook/play';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const STORY_RANGE: DateRangeValue = {
	start: new Date(2026, 8, 1),
	end: new Date(2026, 8, 8),
};

function RangeVariantExample({
	layout = 'single',
	size = 'md',
	labelPosition = 'floating',
	label = 'Период',
}: Pick<DateRangeFieldProps, 'layout' | 'size' | 'labelPosition'> & {
	label?: string;
}) {
	const [value, setValue] = useState<DateRangeValue>({});
	return (
		<DateRangeField
			label={label}
			layout={layout}
			size={size}
			labelPosition={labelPosition}
			value={value}
			onChangeValue={setValue}
			width='full'
		/>
	);
}

export default {
	title: 'altum/Components/FormField/DateRangeField',
	component: DateRangeField,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Выбор диапазона дат: поле + календарь в режиме range.',
	),
	args: {
		label: 'Период отчёта',
		layout: 'single',
		size: 'md',
	},
	argTypes: {
		...fieldArgTypes,
		layout: {
			control: {
				type: 'inline-radio',
				options: ['single', 'split'],
			},
			description: 'Одно поле или два поля «С» / «По»',
		},
		startLabel: {
			control: 'text',
			description: 'Лейбл начала (split)',
		},
		endLabel: {
			control: 'text',
			description: 'Лейбл конца (split)',
		},
		value: {control: false},
	},
} satisfies Meta<typeof DateRangeField>;

export const Playground: Story<DateRangeFieldProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [range, setRange] = useState<DateRangeValue>({});
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 360}}
			>
				<DateRangeField
					{...args}
					value={range}
					onChangeValue={(next) => {
						args.onChangeValue?.(next);
						setRange(next);
					}}
				/>
				<Text size='sm' color='secondary'>
					{range.start?.toLocaleDateString('ru-RU') ?? '—'}
					{' — '}
					{range.end?.toLocaleDateString('ru-RU') ?? '—'}
				</Text>
			</Flex>
		);
	},
	args: {
		label: 'Период отчёта',
		layout: 'single',
	},
	parameters: story('Одно поле диапазона и календарь. Playground пустой — лейбл не приподнят.'),
};

export const Variants: Story<DateRangeFieldProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 420}}
		>
			<StorySection
				title='Раскладка'
				description='`layout` выбирает одно общее поле диапазона или пару полей «С» / «По».'
			>
				<ValueCases
					values={[
						{
							value: 'single',
							title: 'layout="single"',
							description: 'Одно поле с диапазоном и общим календарём.',
						},
						{
							value: 'split',
							title: 'layout="split"',
							description: 'Два поля «С» и «По» для явного ввода границ.',
						},
					]}
					render={(layout) => (
						<RangeVariantExample layout={layout} />
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Размер оболочки синхронизирован с соседними полями и кнопками.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Компактное поле для плотных форм.',
						},
						{
							value: 'md',
							description: 'Стандартный размер по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупное поле для основных форм.',
						},
					]}
					render={(size) => (
						<RangeVariantExample
							size={size}
							label={`Размер ${size}`}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Положение подписи'
				description='`labelPosition` определяет, где находится подпись поля.'
			>
				<ValueCases
					values={[
						{
							value: 'floating',
							description: 'Встроенная подпись внутри поля, поднимается при фокусе.',
						},
						{
							value: 'top',
							description: 'Подпись над полем для сканирования формы.',
						},
						{
							value: 'inline',
							description: 'Подпись в строчной компоновке поля.',
						},
					]}
					render={(labelPosition) => (
						<RangeVariantExample
							labelPosition={labelPosition}
							label={`Подпись ${labelPosition}`}
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Обе раскладки, все размеры и все положения подписи DateRangeField.',
	),
};

export const Sizes: Story<DateRangeFieldProps> = {
	name: 'Variants: Sizes',
	render: function SizesRender() {
		const [range, setRange] = useState<DateRangeValue>(STORY_RANGE);
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 360}}
			>
				{(['sm', 'md', 'lg'] as const).map((size) => (
					<DateRangeField
						key={size}
						label={`Период (${size})`}
						size={size}
						value={range}
						onChangeValue={setRange}
						width='full'
					/>
				))}
			</Flex>
		);
	},
	parameters: story('Размеры `sm`–`lg`.'),
};

export const Disabled: Story<DateRangeFieldProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 360}}
		>
			<DateRangeField
				label='Период'
				value={STORY_RANGE}
				onChangeValue={() => undefined}
				disabled
			/>
			<DateRangeField
				label='Период'
				value={{}}
				onChangeValue={() => undefined}
				error='Укажите обе границы'
			/>
		</Flex>
	),
	parameters: story('`disabled` и ошибка.'),
};

export const Empty: Story<DateRangeFieldProps> = {
	name: 'Edge cases: Empty',
	render: function EmptyRender() {
		const [range, setRange] = useState<DateRangeValue>({});
		return (
			<div style={{maxWidth: 360}}>
				<DateRangeField
					label='Период отчёта'
					value={range}
					onChangeValue={setRange}
					description='Выберите начало и конец'
				/>
			</div>
		);
	},
	parameters: story('Пустой диапазон — лейбл не приподнят.'),
};

export const OverflowText: Story<DateRangeFieldProps> = {
	name: 'Edge cases: Overflow text',
	render: function OverflowRender() {
		const [range, setRange] = useState<DateRangeValue>(STORY_RANGE);
		return (
			<div style={{maxWidth: 260}}>
				<DateRangeField
					label={STORY_OVERFLOW_LABEL}
					value={range}
					onChangeValue={setRange}
					width='full'
				/>
			</div>
		);
	},
	parameters: story('Длинный лейбл на узком поле диапазона.'),
};

export const Focused: Story<DateRangeFieldProps> = {
	name: 'Edge cases: Focused',
	render: function FocusedRender() {
		const [range, setRange] = useState<DateRangeValue>(STORY_RANGE);
		return (
			<div style={{maxWidth: 360}}>
				<DateRangeField
					label='Период отчёта'
					value={range}
					onChangeValue={setRange}
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		await playFocus(canvasElement, 'input');
	},
	parameters: story('Фокус поля открывает календарь диапазона.'),
};

export const Interaction: Story<DateRangeFieldProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [range, setRange] = useState<DateRangeValue>(STORY_RANGE);
		return (
			<div style={{maxWidth: 360}}>
				<DateRangeField
					label='Период отчёта'
					value={range}
					onChangeValue={setRange}
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		await playClick(canvasElement, 'input');
	},
	parameters: story('Play: клик по полю — сетка календаря.'),
};

export const UsageExample: Story<DateRangeFieldProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [range, setRange] = useState<DateRangeValue>({});
		return (
			<div style={{maxWidth: 440}}>
				<Fieldset
					legend='Отчёт'
					description='Период, за который нужно выгрузить данные.'
					footer={(
						<Flex
							align='center'
							width='auto'
							gap='sm'
							justify='end'
						>
							<Button tone='neutral' appearance='outline'>
								Сбросить
							</Button>
							<Button >
								Скачать
							</Button>
						</Flex>
					)}
				>
					<DateRangeField
						label='Период отчёта'
						value={range}
						onChangeValue={setRange}
						onClear={() => setRange({})}
						width='full'
					/>
				</Fieldset>
			</div>
		);
	},
	parameters: story('Диапазон дат в форме выгрузки отчёта.'),
};
