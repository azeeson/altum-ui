import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {
	SelectionGroup,
	type SelectionGroupCheckboxProps,
	type SelectionGroupRadioProps,
	type SelectionOption,
} from './SelectionGroup';
import {Text} from '../../components/Text/Text';
import {Card} from '../../components/Card/Card';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../../components/Flex';

export default {
	title: 'altum/Base/SelectionGroup',
	component: SelectionGroup,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Headless-выбор по `options`: `type` `radio` / `checkbox`, нативный корень и пункты через `customRenderOption`.',
	),
	argTypes: {
		orientation: {
			control: {
				type: 'select',
				options: ['horizontal', 'vertical'],
			},
		},
		disabled: {
			control: 'boolean',
		},
		readOnly: {
			control: 'boolean',
		},
		activateOnFocus: {
			control: 'boolean',
			description: 'Менять value стрелками',
		},
		onChangeValue: {
			action: 'change',
		},
		type: {
			control: {
				type: 'select',
				options: ['radio', 'checkbox'],
			},
		},
	},
} satisfies Meta<typeof SelectionGroup>;

const renderOption: NonNullable<SelectionGroupRadioProps['customRenderOption']> = (
	option,
	{selected, optionProps},
) => (
	<button type='button' {...optionProps}>
		{selected ? (
			<strong>
				{option.label}
			</strong>
		) : option.label}
	</button>
);

const PERIODS: SelectionOption[] = [
	{
		value: 'day',
		label: 'День',
	},
	{
		value: 'week',
		label: 'Неделя',
	},
	{
		value: 'month',
		label: 'Месяц',
	},
];

export const Playground: Story<SelectionGroupRadioProps> = {
	render: function RadiogroupRender(args) {
		const [value, setValue] = useState('day');

		return (
			<SelectionGroup
				{...args}
				customRenderOption={renderOption}
				options={PERIODS}
				value={value}
				onChangeValue={(next) => {
					setValue(next);
					args.onChangeValue?.(next);
				}}
				aria-label='Период'
			/>
		);
	},
	args: {
		orientation: 'horizontal',
		disabled: false,
		readOnly: false,
		activateOnFocus: true,
	},
	parameters: story('Один выбранный пункт из `options`.'),
};

export const Vertical: Story<SelectionGroupRadioProps> = {
	render: function VerticalRender() {
		const [value, setValue] = useState('week');

		return (
			<SelectionGroup
				customRenderOption={renderOption}
				options={PERIODS}
				value={value}
				onChangeValue={setValue}
				orientation='vertical'
				aria-label='Период'
			/>
		);
	},
	parameters: story('`orientation="vertical"` и `customRenderOption`.'),
};

export const Disabled: Story<SelectionGroupRadioProps> = {
	render: () => (
		<SelectionGroup
			customRenderOption={renderOption}
			options={PERIODS}
			value='week'
			disabled
			aria-label='Период'
		/>
	),
	parameters: story('`disabled` на группе — все пункты недоступны.'),
};

export const Interaction: Story<SelectionGroupRadioProps> = {
	render: function InteractionRender() {
		const [value, setValue] = useState('day');
		return (
			<Flex direction='column' gap='sm'>
				<SelectionGroup
					customRenderOption={renderOption}
					options={PERIODS}
					value={value}
					onChangeValue={setValue}
					aria-label='Период'
				/>
				<Text size='sm' color='muted'>
					{value}
				</Text>
			</Flex>
		);
	},
	play: async ({canvasElement}) => {
		const month = Array.from(canvasElement.querySelectorAll('[role="radio"]'))
			.find((item) => item.textContent?.includes('Месяц')) as HTMLButtonElement | undefined;
		month?.click();
		month?.focus();
	},
	parameters: story('Play выбирает «Месяц».'),
};

export const UsageExample: Story<SelectionGroupRadioProps> = {
	render: function UsageExampleRender() {
		const [value, setValue] = useState('week');
		return (
			<Card
				style={{maxWidth: 360}}
			>
				<Card.Header>
					<Text weight='bold'>
						Период отчёта
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<SelectionGroup
							customRenderOption={renderOption}
							options={PERIODS}
							value={value}
							onChangeValue={setValue}
							aria-label='Период'
						/>
						<Text size='sm'>
							Показаны данные за
							{' '}
							{value === 'day' ? 'день' : value === 'week' ? 'неделю' : 'месяц'}
							.
						</Text>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Выбор периода в карточке отчёта.'),
};

const MARKS: SelectionOption[] = [
	{
		value: 'bold',
		label: 'Жирный',
	},
	{
		value: 'italic',
		label: 'Курсив',
	},
];

export const CheckboxButtons: Story<SelectionGroupCheckboxProps> = {
	render: function CheckboxButtonsRender() {
		const [marks, setMarks] = useState<string[]>(['italic']);

		return (
			<Flex direction='column' gap='sm'>
				<SelectionGroup
					customRenderOption={renderOption}
					type='checkbox'
					options={MARKS}
					value={marks}
					onChangeValue={setMarks}
					aria-label='Форматирование'
				/>
				<Text size='sm' color='muted'>
					{marks.join(', ') || 'ничего'}
				</Text>
			</Flex>
		);
	},
	parameters: story('`type="checkbox"`: несколько значений через `customRenderOption`.'),
};
