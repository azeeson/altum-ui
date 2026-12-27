import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {DateField, DateFieldProps} from './DateField';
import {TimeField} from '../TimeField/TimeField';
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

const STORY_DATE = new Date(2026, 8, 8);

export default {
	title: 'altum/Components/FormField/DateField',
	component: DateField,
	tags: ['autodocs'],
	parameters: componentParameters('Поле выбора даты с выпадающим календарём.'),
	args: {
		label: 'Укажите дату',
		size: 'md',
	},
	argTypes: {
		...fieldArgTypes,
		maskAsPlaceholder: {
			control: 'boolean',
			description: 'Маска как placeholder вне inline',
		},
		value: {control: false},
	},
} satisfies Meta<typeof DateField>;

export const Playground: Story<DateFieldProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [date, setDate] = useState<Date | undefined>(STORY_DATE);
		return (
			<DateField
				{...args}
				value={date}
				onChangeValue={(next) => {
					args.onChangeValue?.(next);
					setDate(next);
				}}
			/>
		);
	},
	args: {
		label: 'Укажите дату',
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Sizes: Story<DateFieldProps> = {
	name: 'Variants: Sizes',
	render: function SizesRender() {
		const [date, setDate] = useState<Date | undefined>();
		return (
			<Flex
				direction='column'
				gap='sm'
				style={{maxWidth: 280}}
			>
				{(['sm', 'md', 'lg'] as const).map((size) => (
					<DateField
						key={size}
						label={`Размер ${size}`}
						value={date}
						onChangeValue={setDate}
						size={size}
					/>
				))}
			</Flex>
		);
	},
	parameters: story('Размеры `ControlSize`: `sm`–`lg`.'),
};

export const LabelPlacement: Story<DateFieldProps> = {
	name: 'Variants: Label placement',
	render: function LabelPlacementRender() {
		const [withLabel, setWithLabel] = useState<Date | undefined>();
		const [withoutLabel, setWithoutLabel] = useState<Date | undefined>();
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 280}}
			>
				<DateField
					label='Дата'
					value={withLabel}
					onChangeValue={setWithLabel}
				/>
				<DateField
					aria-label='Дата'
					value={withoutLabel}
					onChangeValue={setWithoutLabel}
					maskAsPlaceholder
				/>
			</Flex>
		);
	},
	parameters: story('С `label` — floating-лейбл; без `label` маска видна как placeholder.'),
};

export const Disabled: Story<DateFieldProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 280}}
		>
			<DateField
				label='Дата'
				value={STORY_DATE}
				onChangeValue={() => undefined}
				disabled
			/>
			<DateField
				label='Дата'
				value={undefined}
				onChangeValue={() => undefined}
				error='Укажите дату'
			/>
		</Flex>
	),
	parameters: story('`disabled` и ошибка.'),
};

export const Empty: Story<DateFieldProps> = {
	name: 'Edge cases: Empty',
	render: function EmptyRender() {
		const [date, setDate] = useState<Date | undefined>();
		return (
			<div style={{maxWidth: 280}}>
				<DateField
					label='Дата'
					value={date}
					onChangeValue={setDate}
					description='Формат ДД.ММ.ГГГГ'
				/>
			</div>
		);
	},
	parameters: story('Пустое поле с подсказкой.'),
};

export const OverflowText: Story<DateFieldProps> = {
	name: 'Edge cases: Overflow text',
	render: function OverflowRender() {
		const [date, setDate] = useState<Date | undefined>(STORY_DATE);
		return (
			<div style={{maxWidth: 240}}>
				<DateField
					label={STORY_OVERFLOW_LABEL}
					value={date}
					onChangeValue={setDate}
					width='full'
				/>
			</div>
		);
	},
	parameters: story('Длинный floating label на узком поле.'),
};

export const WithClear: Story<DateFieldProps> = {
	name: 'Variants: With clear',
	render: function WithClearRender() {
		const [date, setDate] = useState<Date | undefined>(STORY_DATE);
		return (
			<div style={{maxWidth: 280}}>
				<DateField
					label='Дата'
					value={date}
					onChangeValue={setDate}
					onClear={() => setDate(undefined)}
				/>
			</div>
		);
	},
	parameters: story('Кнопка очистки при `onClear` — сбрасывает дату в `undefined`.'),
};

export const Focused: Story<DateFieldProps> = {
	name: 'Edge cases: Focused',
	render: function FocusedRender() {
		const [date, setDate] = useState<Date | undefined>(STORY_DATE);
		return (
			<div style={{maxWidth: 280}}>
				<DateField
					label='Дата'
					value={date}
					onChangeValue={setDate}
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		await playFocus(canvasElement, 'input');
	},
	parameters: story('Фокус поля открывает календарь.'),
};

export const Interaction: Story<DateFieldProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [date, setDate] = useState<Date | undefined>(STORY_DATE);
		return (
			<div style={{maxWidth: 280}}>
				<DateField
					label='Дата'
					value={date}
					onChangeValue={setDate}
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		await playClick(canvasElement, 'input');
	},
	parameters: story('Play: клик по полю — сетка календаря.'),
};

export const UsageExample: Story<DateFieldProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [date, setDate] = useState<Date | undefined>(STORY_DATE);
		const [time, setTime] = useState('09:30');
		return (
			<div style={{maxWidth: 400}}>
				<Fieldset
					legend='Встреча'
					description='Дата и время начала.'
					footer={(
						<Flex
							align='center'
							width='auto'
							gap='sm'
							justify='end'
						>
							<Button >
								Создать
							</Button>
						</Flex>
					)}
				>
					<DateField
						label='Дата'
						value={date}
						onChangeValue={setDate}
						onClear={() => setDate(undefined)}
						width='full'
					/>
					<TimeField
						label='Время'
						value={time}
						onChangeValue={setTime}
						width='full'
					/>
				</Fieldset>
			</div>
		);
	},
	parameters: story('Связка DateField + TimeField в форме встречи.'),
};
