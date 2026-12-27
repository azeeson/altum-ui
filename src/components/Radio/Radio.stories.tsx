import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Radio, RadioGroup, RadioProps} from './Radio';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/Radio',
	component: Radio,
	tags: ['autodocs'],
	parameters: componentParameters('Переключатель для выбора одного значения из группы опций.'),
	argTypes: {
		label: {
			control: 'text',
			description: 'Метка переключателя'
		},
		checked: {
			control: 'boolean',
			description: 'Состояние выбора'
		},
		disabled: {
			control: 'boolean',
			description: 'Заблокированное состояние'
		},
		readOnly: {
			control: 'boolean',
		},
		error: {
			control: 'text',
		},
		size: {
			control: {
				type: 'select',
				options: ['sm', 'md', 'lg'],
			},
		},
		onChangeValue: {
			action: 'change',
		},
	},
} satisfies Meta<typeof Radio>;

export const Playground: Story<RadioProps> = {
	name: 'Playground',
	args: {
		label: 'Режим: Ручной',
		checked: true,
		size: 'md',
		onChangeValue: () => {},
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Group: Story<RadioProps> = {
	name: 'Compositions: Group',
	render: function GroupRender() {
		const [val, setVal] = useState('card');
		return (
			<RadioGroup
				name='payment'
				label='Способ оплаты'
				options={[
					{
						label: 'Кредитная карта',
						value: 'card'
					},
					{
						label: 'PayPal',
						value: 'paypal'
					},
					{
						label: 'ЮKassa',
						value: 'yandex'
					},
				]}
				value={val}
				onChangeValue={setVal}
			/>
		);
	},
	parameters: story('Группа переключателей для выбора способа оплаты.'),
};

export const UncontrolledGroup: Story<RadioProps> = {
	name: 'Variants: Uncontrolled group',
	render: () => (
		<RadioGroup
			name='uncontrolled-plan'
			label={(
				<strong>
					Тариф
				</strong>
			)}
			defaultValue='pro'
			options={[
				{
					label: 'Базовый',
					value: 'basic',
				},
				{
					label: (
						<span>
							Pro
							{' '}
							<Text size='sm' color='muted'>
								990 ₽ / мес
							</Text>
						</span>
					),
					value: 'pro',
				},
				{
					label: 'Корпоративный (недоступно)',
					value: 'enterprise',
					disabled: true,
				},
			]}
		/>
	),
	parameters: story('`defaultValue`, ReactNode в подписях и `option.disabled`.'),
};

export const Horizontal: Story<RadioProps> = {
	name: 'Variants: Horizontal',
	render: function HorizontalRender() {
		const [val, setVal] = useState('md');
		return (
			<RadioGroup
				name='size'
				label='Размер'
				orientation='horizontal'
				options={[
					{
						label: 'S',
						value: 'sm'
					},
					{
						label: 'M',
						value: 'md'
					},
					{
						label: 'L',
						value: 'lg'
					},
				]}
				value={val}
				onChangeValue={setVal}
			/>
		);
	},
	parameters: story('`orientation="horizontal"`.'),
};

export const Sizes: Story<RadioProps> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex direction='column' gap='md'>
			<Radio
				name='sz'
				label='sm'
				size='sm'
				checked
				onChangeValue={() => {}}
			/>
			<Radio
				name='sz'
				label='md'
				size='md'
				onChangeValue={() => {}}
			/>
			<Radio
				name='sz'
				label='lg'
				size='lg'
				onChangeValue={() => {}}
			/>
		</Flex>
	),
	parameters: story('Размеры sm / md / lg.'),
};

export const Disabled: Story<RadioProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<Flex direction='column' gap='sm'>
			<Radio
				name='plan'
				label='Бесплатный'
				value='free'
				checked
				onChangeValue={() => {}}
			/>
			<Radio
				name='plan'
				label='Pro (недоступно)'
				value='pro'
				disabled
				onChangeValue={() => {}}
			/>
			<Radio
				name='plan'
				label='Корпоративный'
				value='enterprise'
				onChangeValue={() => {}}
			/>
		</Flex>
	),
	parameters: story('Отдельная опция с `disabled`.'),
};

export const ReadOnly: Story<RadioProps> = {
	name: 'Edge cases: Read only',
	render: () => (
		<RadioGroup
			name='readonly-plan'
			label='Тариф'
			readOnly
			options={[
				{
					label: 'Базовый',
					value: 'basic'
				},
				{
					label: 'Pro',
					value: 'pro'
				},
			]}
			value='pro'
			onChangeValue={() => {}}
		/>
	),
	parameters: story('Группа `readOnly` — выбор виден, клик не меняет значение.'),
};

export const OverflowText: Story<RadioProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 240}}>
			<Radio
				name='long'
				label='Соглашаюсь на обработку персональных данных и получение информационных рассылок'
				checked
				onChangeValue={() => {}}
			/>
		</div>
	),
	parameters: story('Длинная подпись в узком контейнере.'),
};

export const Interaction: Story<RadioProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [val, setVal] = useState('card');
		return (
			<Flex direction='column' gap='sm'>
				<RadioGroup
					name='pay-play'
					options={[
						{
							label: 'Карта',
							value: 'card'
						},
						{
							label: 'Счёт',
							value: 'invoice'
						},
					]}
					value={val}
					onChangeValue={setVal}
				/>
				<Text size='sm' color='muted'>
					{val}
				</Text>
			</Flex>
		);
	},
	play: async ({canvasElement}) => {
		const invoice = Array.from(canvasElement.querySelectorAll('input[type="radio"]'))
			.find((input) => (input as HTMLInputElement).value === 'invoice') as HTMLInputElement | undefined;
		invoice?.click();
		invoice?.focus();
	},
	parameters: story('Play выбирает «Счёт» и ставит фокус.'),
};

export const UsageExample: Story<RadioProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [plan, setPlan] = useState('pro');
		return (
			<Card
				style={{maxWidth: 360}}
			>
				<Card.Header>
					<Text weight='bold'>
						Тариф
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<RadioGroup
							name='plan-card'
							options={[
								{
									label: 'Базовый — 0 ₽',
									value: 'free'
								},
								{
									label: 'Pro — 990 ₽ / мес',
									value: 'pro'
								},
								{
									label: 'Корпоративный',
									value: 'enterprise'
								},
							]}
							value={plan}
							onChangeValue={setPlan}
						/>
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							<Button size='sm'>
								Продолжить
							</Button>
							<Button
								size='sm'
								tone='neutral'
								appearance='ghost'
							>
								Позже
							</Button>
						</Flex>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Выбор тарифа в карточке с кнопками.'),
};
