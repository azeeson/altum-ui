import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {AutocompleteField, AutocompleteFieldProps} from './AutocompleteField';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {Fieldset} from '../Fieldset/Fieldset';
import {
	componentParameters,
	fieldArgTypes,
	story,
	Story,
} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const TAG_OPTIONS = [
	{
		label: 'React',
		value: 'react'
	},
	{
		label: 'TypeScript',
		value: 'typescript'
	},
	{
		label: 'CSS Modules',
		value: 'css-modules'
	},
	{
		label: 'Accessibility',
		value: 'a11y'
	},
];

export default {
	title: 'altum/Components/FormField/AutocompleteField',
	component: AutocompleteField,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Freestyle-комбобокс: произвольный ввод или выбор из options.',
	),
	args: {
		label: 'Тег',
		size: 'md',
		width: 'md',
	},
	argTypes: {
		...fieldArgTypes,
		options: {control: false},
	},
} satisfies Meta<typeof AutocompleteField>;

export const Playground: Story<AutocompleteFieldProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [value, setValue] = useState('');
		return (
			<Flex direction='column' gap='sm'>
				<AutocompleteField
					{...args}
					options={TAG_OPTIONS}
					value={value}
					onChangeValue={(next) => {
						args.onChangeValue?.(next);
						setValue(next);
					}}
				/>
				<Text size='sm' color='muted'>
					value:
					{' '}
					{value || '—'}
				</Text>
			</Flex>
		);
	},
	parameters: story('Произвольный ввод; выбор из списка подставляет option.value.'),
};

export const PickFromList: Story<AutocompleteFieldProps> = {
	name: 'Variants: Pick from list',
	render: function PickFromListRender() {
		const [value, setValue] = useState('react');
		return (
			<div style={{maxWidth: 360}}>
				<AutocompleteField
					label='Стек'
					options={TAG_OPTIONS}
					value={value}
					onChangeValue={setValue}
					width='full'
					onClear={() => setValue('')}
				/>
			</div>
		);
	},
	parameters: story('Выбор из списка; можно дописать своё значение.'),
};

export const Variants: Story<AutocompleteFieldProps> = {
	name: 'Variants: Sizes and label positions',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 480}}
		>
			<StorySection
				title='Размер'
				description='Высота поля и шрифт синхронизированы с соседними контролами.'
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
						<AutocompleteField
							label={`Размер ${size}`}
							size={size}
							options={TAG_OPTIONS}
							defaultValue='react'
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
						<AutocompleteField
							label={`Подпись ${labelPosition}`}
							labelPosition={labelPosition}
							options={TAG_OPTIONS}
							defaultValue='typescript'
							width='full'
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все размеры и положения подписи AutocompleteField с описанием.',
	),
};

export const Compositions: Story<AutocompleteFieldProps> = {
	name: 'Compositions: In Fieldset',
	render: function CompositionsRender() {
		const [value, setValue] = useState('react');
		return (
			<div style={{maxWidth: 420}}>
				<Fieldset
					legend='Компетенции'
					description='Основной стек и дополнительные технологии команды.'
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
					<AutocompleteField
						label='Основной стек'
						options={TAG_OPTIONS}
						value={value}
						onChangeValue={setValue}
						onClear={() => setValue('')}
						description='Можно выбрать из списка или ввести своё значение.'
						width='full'
					/>
				</Fieldset>
			</div>
		);
	},
	parameters: story('Комбобокс внутри `Fieldset` с футером действий.'),
};

export const EdgeCases: Story<AutocompleteFieldProps> = {
	name: 'Edge cases: Empty options and long label',
	render: function EdgeCasesRender() {
		const [value, setValue] = useState('custom');
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 360}}
			>
				<AutocompleteField
					label='Без вариантов'
					options={[]}
					noOptionsText='Нет совпадений'
					value={value}
					onChangeValue={setValue}
					width='full'
				/>
				<AutocompleteField
					label='Очень длинная подпись поля с уточнением по формату и источнику данных'
					options={TAG_OPTIONS}
					defaultValue='a11y'
					width='full'
				/>
			</Flex>
		);
	},
	parameters: story('Пустой список, свободное значение и длинный floating label.'),
};
