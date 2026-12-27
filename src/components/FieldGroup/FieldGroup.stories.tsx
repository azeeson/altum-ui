import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {FieldGroup, type FieldGroupProps} from './FieldGroup';
import {TextField} from '../TextField/TextField';
import {Button} from '../Button/Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {ButtonGroup} from '../ButtonGroup/ButtonGroup';
import {Select} from '../Select/Select';
import {MultiSelect} from '../MultiSelect/MultiSelect';
import {NumberField} from '../NumberField/NumberField';
import {PopupSwitch} from '../PopupSwitch/PopupSwitch';
import {IconPlus} from '../../icons/icons/IconPlus';
import {Text} from '../Text/Text';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

const CITIES = [
	{
		label: 'Москва',
		value: 'msk',
	},
	{
		label: 'Казань',
		value: 'kzn',
	},
];

const DISTRICTS = [
	{
		label: 'Центр',
		value: 'center',
	},
	{
		label: 'Север',
		value: 'north',
	},
];

const PERIODS = [
	{
		label: 'День',
		value: 'day',
	},
	{
		label: 'Неделя',
		value: 'week',
	},
	{
		label: 'Месяц',
		value: 'month',
	},
];

export default {
	title: 'altum/Components/FieldGroup',
	component: FieldGroup,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Ряд без своего визуала: TextField, Select и другие поля на TextField, а также Button, icon-only Button, ButtonGroup и PopupSwitch встают вплотную. На стыке пропадает скругление и двойная рамка.',
	),
	argTypes: {
		width: {
			control: {
				type: 'select',
				options: ['auto', 'full'],
			},
			description: 'auto — по содержимому; full — поля делят ширину родителя',
		},
		children: {control: false},
	},
} satisfies Meta<typeof FieldGroup>;

export const Playground: Story<FieldGroupProps> = {
	name: 'Playground',
	args: {
		width: 'auto',
	},
	render: function PlaygroundRender(args) {
		return (
			<FieldGroup {...args}>
				<TextField
					aria-label='Сумма'
					placeholder='Сумма'
				/>
				<Button tone='neutral' appearance='outline'>
					OK
				</Button>
			</FieldGroup>
		);
	},
};

export const SelectWithIconButton: Story<FieldGroupProps> = {
	name: 'Compositions: Select with icon button',
	render: () => (
		<FieldGroup>
			<Select
				aria-label='Город'
				options={CITIES}
				defaultValue='msk'
			/>
			<ButtonIcon
				tone='neutral'
				appearance='outline'
				aria-label='Добавить'
				icon={<IconPlus/>}
			/>
		</FieldGroup>
	),
	parameters: story('Select и icon-only Button: внешние углы скруглены, стык прямой.'),
};

export const NumberWithPopupSwitch: Story<FieldGroupProps> = {
	name: 'Compositions: Number with PopupSwitch',
	render: function NumberWithPopupSwitchRender() {
		const [qty, setQty] = useState(2);
		const [period, setPeriod] = useState('week');

		return (
			<FieldGroup>
				<NumberField
					aria-label='Количество'
					value={qty}
					min={1}
					max={99}
					onChangeValue={(next) => {
						if (next !== undefined) setQty(next);
					}}
				/>
				<PopupSwitch
					aria-label='Период'
					options={PERIODS}
					value={period}
					onChangeValue={setPeriod}
				/>
			</FieldGroup>
		);
	},
	parameters: story('NumberField и PopupSwitch. Панель периода не входит в ряд.'),
};

export const TwoSelects: Story<FieldGroupProps> = {
	name: 'Compositions: Two selects',
	render: () => (
		<FieldGroup>
			<Select
				aria-label='Город'
				options={CITIES}
				defaultValue='msk'
			/>
			<Select
				aria-label='Район'
				options={DISTRICTS}
				defaultValue='center'
			/>
		</FieldGroup>
	),
	parameters: story('Два Select делят одну линию рамки.'),
};

export const WithButtonGroup: Story<FieldGroupProps> = {
	name: 'Compositions: With ButtonGroup',
	render: () => (
		<FieldGroup>
			<TextField
				aria-label='Поиск'
				placeholder='Поиск'
			/>
			<ButtonGroup aria-label='Вид'>
				<Button>
					Список
				</Button>
				<Button>
					Сетка
				</Button>
			</ButtonGroup>
		</FieldGroup>
	),
	parameters: story('Скругляется внешний контур ButtonGroup, не пункты внутри.'),
};

export const FullWidth: Story<FieldGroupProps> = {
	name: 'Variants: Full width',
	render: () => (
		<FieldGroup width='full'>
			<TextField
				aria-label='Запрос'
				placeholder='Запрос'
			/>
			<Button >
				Найти
			</Button>
		</FieldGroup>
	),
	parameters: story('`width="full"`: поле забирает свободную ширину, кнопка остаётся по тексту.'),
};

export const ThreeSegments: Story<FieldGroupProps> = {
	name: 'Compositions: Three segments',
	render: () => (
		<FieldGroup>
			<TextField
				aria-label='Название'
				placeholder='Название'
			/>
			<Button tone='neutral' appearance='outline'>
				Проверить
			</Button>
			<ButtonIcon
				tone='neutral'
				appearance='outline'
				aria-label='Добавить'
				icon={<IconPlus/>}
			/>
		</FieldGroup>
	),
	parameters: story('Средний сегмент без скругления с обеих сторон.'),
};

export const DisabledButton: Story<FieldGroupProps> = {
	name: 'Edge cases: Disabled button',
	render: () => (
		<FieldGroup>
			<TextField
				aria-label='Своё значение'
				placeholder='Своё значение'
			/>
			<Button
				tone='neutral'
				appearance='outline'
				disabled
			>
				Добавить
			</Button>
		</FieldGroup>
	),
	parameters: story('Заблокированная кнопка остаётся в общей рамке и заливке ряда, текст приглушён.'),
};

export const Circle: Story<FieldGroupProps> = {
	name: 'Variants: Circle',
	render: () => (
		<FieldGroup>
			<TextField
				aria-label='Тег'
				placeholder='Тег'
			/>
			<ButtonIcon
				tone='neutral'
				appearance='outline'
				data-shape='circle'
				aria-label='Добавить'
				icon={<IconPlus/>}
			/>
		</FieldGroup>
	),
	parameters: story('Круглый icon-only Button на стыке прямой, снаружи остаётся полукругом.'),
};

export const EditorSynchronization: Story<FieldGroupProps> = {
	name: 'Compositions: Editor synchronization',
	render: function EditorSynchronizationRender() {
		const [active, setActive] = useState('');
		return (
			<Flex direction='column' gap='md'>
				<FieldGroup width='full'>
					<TextField
						label='Название'
						highlighted={active === 'name'}
						onFocus={() => setActive('name')}
						onBlur={() => setActive('')}
					/>
					<Select
						label='Город'
						options={CITIES}
						defaultValue='msk'
						highlighted={active === 'city'}
						onFocus={() => setActive('city')}
						onBlur={() => setActive('')}
					/>
					<MultiSelect
						label='Районы'
						options={DISTRICTS}
						defaultValue={['center']}
						highlighted={active === 'districts'}
						onFocus={() => setActive('districts')}
						onBlur={() => setActive('')}
					/>
				</FieldGroup>
				<Text
					size='sm'
					color='muted'
					aria-live='polite'
				>
					{`Справочник: ${active || 'поле не выбрано'}`}
				</Text>
			</Flex>
		);
	},
	parameters: story('Верхнеуровневые `highlighted`, `onFocus` и `onBlur` синхронизируют поле со справочником без потребительской DOM-обёртки. Подсвеченный сегмент остаётся над швом FieldGroup.'),
};

export const Interaction: Story<FieldGroupProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [query, setQuery] = useState('');
		const [city, setCity] = useState('msk');
		const [period, setPeriod] = useState('day');

		return (
			<Flex direction='column' gap='md'>
				<FieldGroup>
					<TextField
						aria-label='Запрос'
						placeholder='Запрос'
						value={query}
						onChange={(event) => {
							setQuery(event.target.value);
						}}
					/>
					<Button tone='neutral' appearance='outline'>
						Найти
					</Button>
				</FieldGroup>
				<FieldGroup>
					<Select
						aria-label='Город'
						options={CITIES}
						value={city}
						onChangeValue={(next) => {
							if (typeof next === 'string') setCity(next);
						}}
					/>
					<ButtonIcon
						tone='neutral'
						appearance='outline'
						aria-label='Добавить'
						icon={<IconPlus/>}
					/>
				</FieldGroup>
				<FieldGroup>
					<PopupSwitch
						aria-label='Период'
						options={PERIODS}
						value={period}
						onChangeValue={setPeriod}
					/>
					<Button >
						Применить
					</Button>
				</FieldGroup>
			</Flex>
		);
	},
	parameters: story('Ввод, список Select и панель PopupSwitch не ломают стык ряда.'),
};
