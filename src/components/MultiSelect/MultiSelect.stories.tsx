import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {MultiSelect, MultiSelectProps} from './MultiSelect';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {Fieldset} from '../Fieldset/Fieldset';
import {TextField} from '../TextField/TextField';
import {
	componentParameters,
	fieldArgTypes,
	story,
	Story,
} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const CITY_OPTIONS = [
	{
		label: 'Москва',
		value: 'moscow'
	},
	{
		label: 'Санкт-Петербург',
		value: 'spb'
	},
	{
		label: 'Казань',
		value: 'kazan'
	},
	{
		label: 'Новосибирск',
		value: 'novosibirsk'
	},
];

export default {
	title: 'altum/Components/FormField/MultiSelect',
	component: MultiSelect,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Multiple-выбор с chips в триггере (декоратор над Select).',
	),
	args: {
		label: 'Города',
		size: 'md',
		width: 'md',
	},
	argTypes: {
		...fieldArgTypes,
		filterable: {
			control: 'boolean',
			description: 'Поле фильтра в панели',
		},
		options: {control: false},
	},
} satisfies Meta<typeof MultiSelect>;

export const Playground: Story<MultiSelectProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [value, setValue] = useState<string[]>(['moscow']);
		return (
			<Flex direction='column' gap='sm'>
				<MultiSelect
					{...args}
					options={CITY_OPTIONS}
					value={value}
					onChangeValue={(next) => {
						args.onChangeValue?.(next);
						setValue(next);
					}}
					onClear={() => setValue([])}
				/>
				<Text size='sm' color='muted'>
					value:
					{' '}
					{value.join(', ') || '—'}
				</Text>
			</Flex>
		);
	},
	parameters: story('Chips выбранных значений; remove через крестик на чипе.'),
};

export const WithFilter: Story<MultiSelectProps> = {
	name: 'Variants: With filter',
	render: function WithFilterRender() {
		const [value, setValue] = useState<string[]>(['moscow', 'kazan']);
		return (
			<div style={{maxWidth: 360}}>
				<MultiSelect
					options={CITY_OPTIONS}
					value={value}
					onChangeValue={setValue}
					label='Города'
					width='full'
					filterable
					filterPlaceholder='Найти город...'
					onClear={() => setValue([])}
				/>
			</div>
		);
	},
	parameters: story('`filterable` — поиск в панели списка.'),
};


export const ChipLayouts: Story<MultiSelectProps> = {
	name: 'Variants: Chip layouts',
	render: function ChipLayoutsRender() {
		const [single, setSingle] = useState(CITY_OPTIONS.map((option) => option.value));
		const [wrap, setWrap] = useState(CITY_OPTIONS.map((option) => option.value));
		return (
			<Flex
				direction='column'
				gap='lg'
				style={{width: 'min(340px, 100%)'}}
			>
				<div
					data-testid='chip-layout-single'
					style={{
						width: '100%',
						minWidth: 0,
					}}
				>
					<MultiSelect
						label='Одна строка'
						options={CITY_OPTIONS}
						value={single}
						onChangeValue={setSingle}
						chipLayout='single'
						width='full'
					/>
				</div>
				<div
					data-testid='chip-layout-wrap'
					style={{
						width: '100%',
						minWidth: 0,
					}}
				>
					<MultiSelect
						label='С переносом'
						options={CITY_OPTIONS}
						value={wrap}
						onChangeValue={setWrap}
						chipLayout='wrap'
						width='full'
					/>
				</div>
			</Flex>
		);
	},
	parameters: story('Одинаковые четыре значения: single с точным +N и wrap без скрытия выбора.'),
};

export const Variants: Story<MultiSelectProps> = {
	name: 'Variants: Sizes and label positions',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 480}}
		>
			<StorySection
				title='Размер'
				description='Размер меняет высоту поля, чипов и типографику.'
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
						<MultiSelect
							label={`Размер ${size}`}
							size={size}
							options={CITY_OPTIONS}
							defaultValue={['moscow', 'kazan']}
							width='full'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Положение подписи'
				description='От положения подписи зависит высота и способ сканирования формы.'
			>
				<ValueCases
					values={[
						{
							value: 'floating',
							description: 'Встроенная подпись внутри поля — эталонный вариант.',
						},
						{
							value: 'top',
							description: 'Подпись над полем для вертикального сканирования.',
						},
						{
							value: 'inline',
							description: 'Подпись в строчной компоновке поля.',
						},
					]}
					render={(labelPosition) => (
						<MultiSelect
							label={`Подпись ${labelPosition}`}
							labelPosition={labelPosition}
							options={CITY_OPTIONS}
							defaultValue={['spb']}
							width='full'
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все размеры и положения подписи MultiSelect с пояснениями.',
	),
};

export const Compositions: Story<MultiSelectProps> = {
	name: 'Compositions: In Fieldset',
	render: function CompositionsRender() {
		const [cities, setCities] = useState<string[]>(['moscow']);
		return (
			<div style={{maxWidth: 420}}>
				<Fieldset
					legend='Офисы'
					description='Города присутствия и название команды.'
					footer={(
						<Flex
							width='auto'
							gap='sm'
							justify='end'
						>
							<Button
								tone='neutral'
								appearance='outline'
								size='sm'
							>
								Отмена
							</Button>
							<Button size='sm'>
								Сохранить
							</Button>
						</Flex>
					)}
				>
					<Flex direction='column' gap='md'>
						<TextField
							label='Название команды'
							defaultValue='Дизайн-система'
							width='full'
						/>
						<MultiSelect
							label='Города'
							options={CITY_OPTIONS}
							value={cities}
							onChangeValue={setCities}
							onClear={() => setCities([])}
							width='full'
						/>
					</Flex>
				</Fieldset>
			</div>
		);
	},
	parameters: story('`MultiSelect` в `Fieldset` рядом с `TextField` и кнопками.'),
};

export const EdgeCases: Story<MultiSelectProps> = {
	name: 'Edge cases: Many values and empty options',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 320}}
		>
			<MultiSelect
				label='Все города'
				options={CITY_OPTIONS}
				defaultValue={CITY_OPTIONS.map((option) => option.value)}
				chipLayout='single'
				width='full'
			/>
			<MultiSelect
				label='Без вариантов'
				options={[]}
				noOptionsText='Нет доступных городов'
				width='full'
			/>
			<MultiSelect
				label='Очень длинная подпись поля с уточнением региона и формата поставки'
				options={CITY_OPTIONS}
				defaultValue={['spb']}
				width='full'
			/>
		</Flex>
	),
	parameters: story('Свёрнутые чипы `+N`, пустой список и длинный floating label.'),
};
