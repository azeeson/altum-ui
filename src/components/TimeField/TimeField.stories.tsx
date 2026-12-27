import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {TimeField, type TimeFieldProps} from './TimeField';
import {DateField} from '../DateField/DateField';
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
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/FormField/TimeField',
	component: TimeField,
	tags: ['autodocs'],
	parameters: componentParameters('Поле времени с маской ЧЧ:ММ и барабанами часов и минут.'),
	args: {
		label: 'Время',
		size: 'md',
	},
	argTypes: {
		...fieldArgTypes,
		value: {
			control: 'text',
			description: 'Строка `ЧЧ:ММ`',
		},
	},
} satisfies Meta<typeof TimeField>;

export const Playground: Story<TimeFieldProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [val, setVal] = useState('12:00');
		return (
			<TimeField
				{...args}
				value={val}
				onChangeValue={(next) => {
					args.onChangeValue?.(next);
					setVal(next);
				}}
			/>
		);
	},
	args: {
		label: 'Время',
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const CustomMinute: Story<TimeFieldProps> = {
	name: 'Variants: Custom minute',
	render: function CustomMinuteRender() {
		const [val, setVal] = useState('14:32');
		return (
			<TimeField
				label='Укажите точное время'
				value={val}
				onChangeValue={setVal}
			/>
		);
	},
	parameters: story('Произвольные минуты в значении поля.'),
};

export const Sizes: Story<TimeFieldProps> = {
	name: 'Variants: Sizes',
	render: function SizesRender() {
		const [val, setVal] = useState('09:30');
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 280}}
			>
				{(['sm', 'md', 'lg'] as const).map((size) => (
					<TimeField
						key={size}
						label={`Время (${size})`}
						size={size}
						value={val}
						onChangeValue={setVal}
						width='full'
					/>
				))}
			</Flex>
		);
	},
	parameters: story('Размеры `sm`–`lg`.'),
};

export const LabelPlacement: Story<TimeFieldProps> = {
	name: 'Variants: Label placement',
	render: function LabelPlacementRender() {
		const [withLabel, setWithLabel] = useState('');
		const [withoutLabel, setWithoutLabel] = useState('');
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 280}}
			>
				<TimeField
					label='Время'
					value={withLabel}
					onChangeValue={setWithLabel}
					width='full'
				/>
				<TimeField
					aria-label='Время'
					value={withoutLabel}
					onChangeValue={setWithoutLabel}
					maskAsPlaceholder
					width='full'
				/>
			</Flex>
		);
	},
	parameters: story('С `label` — floating-лейбл; без `label` маска видна как placeholder.'),
};

export const Disabled: Story<TimeFieldProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 280}}
		>
			<TimeField
				label='Время'
				value='12:00'
				onChangeValue={() => undefined}
				disabled
			/>
			<TimeField
				label='Время'
				value=''
				onChangeValue={() => undefined}
				error='Укажите время'
			/>
		</Flex>
	),
	parameters: story('`disabled` и ошибка.'),
};

export const Empty: Story<TimeFieldProps> = {
	name: 'Edge cases: Empty',
	render: function EmptyRender() {
		const [val, setVal] = useState('');
		return (
			<div style={{maxWidth: 280}}>
				<TimeField
					label='Время'
					value={val}
					onChangeValue={setVal}
					description='Формат ЧЧ:ММ'
				/>
			</div>
		);
	},
	parameters: story('Пустое поле с подсказкой.'),
};

export const OverflowText: Story<TimeFieldProps> = {
	name: 'Edge cases: Overflow text',
	render: function OverflowRender() {
		const [val, setVal] = useState('18:45');
		return (
			<div style={{maxWidth: 240}}>
				<TimeField
					label={STORY_OVERFLOW_LABEL}
					value={val}
					onChangeValue={setVal}
					width='full'
				/>
			</div>
		);
	},
	parameters: story('Длинный floating label на узком поле.'),
};

export const WithClear: Story<TimeFieldProps> = {
	name: 'Variants: With clear',
	render: function WithClearRender() {
		const [val, setVal] = useState('12:00');
		return (
			<div style={{maxWidth: 280}}>
				<TimeField
					label='Время'
					value={val}
					onChangeValue={setVal}
					onClear={() => setVal('')}
					width='full'
				/>
			</div>
		);
	},
	parameters: story('Кнопка очистки сбрасывает время.'),
};

export const Focused: Story<TimeFieldProps> = {
	name: 'Edge cases: Focused',
	render: function FocusedRender() {
		const [val, setVal] = useState('12:00');
		return (
			<div style={{maxWidth: 280}}>
				<TimeField
					label='Время'
					value={val}
					onChangeValue={setVal}
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		await playFocus(canvasElement, 'input');
	},
	parameters: story('Фокус поля открывает барабаны часов и минут.'),
};

export const Interaction: Story<TimeFieldProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [val, setVal] = useState('12:00');
		return (
			<div style={{maxWidth: 280}}>
				<TimeField
					label='Время'
					value={val}
					onChangeValue={setVal}
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		await playClick(canvasElement, 'input');
	},
	parameters: story('Play: клик по полю — барабаны часов и минут.'),
};

export const UsageExample: Story<TimeFieldProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [date, setDate] = useState<Date | undefined>(new Date(2026, 8, 8));
		const [start, setStart] = useState('09:00');
		const [end, setEnd] = useState('10:30');
		return (
			<div style={{maxWidth: 400}}>
				<Fieldset
					legend='Слот'
					description='Дата и интервал времени.'
					footer={(
						<Flex
							align='center'
							width='auto'
							gap='sm'
							justify='end'
						>
							<Button >
								Забронировать
							</Button>
						</Flex>
					)}
				>
					<DateField
						label='Дата'
						value={date}
						onChangeValue={setDate}
						width='full'
					/>
					<Flex
						width='auto'
						gap='sm'
						align='end'
					>
						<TimeField
							label='С'
							value={start}
							onChangeValue={setStart}
							width='full'
						/>
						<TimeField
							label='По'
							value={end}
							onChangeValue={setEnd}
							width='full'
						/>
					</Flex>
				</Fieldset>
			</div>
		);
	},
	parameters: story('Дата и два TimeField в форме бронирования.'),
};
