import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {PinInput, PinInputProps} from './PinInput';
import {Button} from '../Button/Button';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {
	componentParameters,
	fieldArgTypes,
	story,
	Story,
} from '../../storybook/meta';
import {playFocus, playType} from '../../storybook/play';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/FormField/PinInput',
	component: PinInput,
	tags: ['autodocs'],
	parameters: componentParameters('PIN / OTP ввод.'),
	args: {
		length: 6,
		size: 'md',
		numeric: true,
		masked: false,
	},
	argTypes: {
		...fieldArgTypes,
		length: {
			control: 'number',
			description: 'Число ячеек',
		},
		numeric: {
			control: 'boolean',
			description: 'Только цифры',
		},
		masked: {
			control: 'boolean',
			description: 'Скрыть символы (как пароль)',
		},
		autoFocus: {
			control: 'boolean',
			description: 'Фокус первой ячейки',
		},
		size: {
			control: 'inline-radio',
			options: ['sm', 'md', 'lg'],
			description: 'Размер ячеек',
		},
		width: {
			control: 'inline-radio',
			options: ['full', 'md'],
			description: 'Ширина контейнера: full или md',
		},
	},
} satisfies Meta<typeof PinInput>;

export const Playground: Story<PinInputProps> = {
	name: 'Playground',
	render: function Render(args) {
		const [value, setValue] = useState('');
		return (
			<PinInput
				{...args}
				value={value}
				onChangeValue={(next) => {
					args.onChangeValue?.(next);
					setValue(next);
				}}
			/>
		);
	},
	args: {
		length: 6,
		size: 'md',
		autoFocus: true,
	},
	parameters: story('Шесть цифр, paste поддерживается. `size` = `--altum-control-height-*`.'),
};

export const FourDigits: Story<PinInputProps> = {
	name: 'Variants: Four digits',
	render: function Render() {
		const [value, setValue] = useState('');
		return (
			<PinInput
				length={4}
				value={value}
				onChangeValue={setValue}
			/>
		);
	},
	parameters: story('Короткий код из 4 цифр.'),
};

export const Sizes: Story<PinInputProps> = {
	name: 'Variants: Sizes',
	render: function SizesRender() {
		const [value, setValue] = useState('12');
		return (
			<Flex direction='column' gap='lg'>
				{(['sm', 'md', 'lg'] as const).map((size) => (
					<PinInput
						key={size}
						label={`Код (${size})`}
						length={4}
						size={size}
						value={value}
						onChangeValue={setValue}
					/>
				))}
			</Flex>
		);
	},
	parameters: story('Размеры ячеек `sm`–`lg`.'),
};

export const States: Story<PinInputProps> = {
	name: 'Variants: States',
	render: function StatesRender() {
		const [value, setValue] = useState('12');
		return (
			<Flex direction='column' gap='md'>
				<PinInput
					length={4}
					value={value}
					onChangeValue={setValue}
					error='Неверный код'
				/>
				<PinInput
					length={4}
					value='1234'
					onChangeValue={() => {}}
					disabled
				/>
				<PinInput
					length={4}
					value='1234'
					onChangeValue={() => {}}
					masked
				/>
			</Flex>
		);
	},
	parameters: story('error, disabled и masked.'),
};

export const Empty: Story<PinInputProps> = {
	name: 'Edge cases: Empty',
	render: () => (
		<PinInput
			label='Код из SMS'
			length={6}
			description='Придёт в течение минуты'
			value=''
			onChangeValue={() => undefined}
		/>
	),
	parameters: story('Пустые ячейки с подсказкой.'),
};

export const OverflowText: Story<PinInputProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 280}}>
			<PinInput
				label='Код подтверждения из письма, которое мы отправили на почту'
				length={6}
				value='12'
				onChangeValue={() => undefined}
			/>
		</div>
	),
	parameters: story('Длинный лейбл над группой ячеек.'),
};

export const Focused: Story<PinInputProps> = {
	name: 'Edge cases: Focused',
	render: function FocusedRender() {
		const [value, setValue] = useState('');
		return (
			<PinInput
				length={4}
				value={value}
				onChangeValue={setValue}
			/>
		);
	},
	play: async ({canvasElement}) => {
		await playFocus(canvasElement, 'input');
	},
	parameters: story('Фокус первой ячейки.'),
};

export const Interaction: Story<PinInputProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [value, setValue] = useState('');
		return (
			<PinInput
				length={4}
				value={value}
				onChangeValue={setValue}
			/>
		);
	},
	play: async ({canvasElement}) => {
		await playType(canvasElement, '1234', 'input');
	},
	parameters: story('Play: ввод 4 цифр в первую ячейку (paste-семантика).'),
};

export const UsageExample: Story<PinInputProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [code, setCode] = useState('');
		const complete = code.length === 6;
		return (
			<Card
				style={{maxWidth: 400}}
			>
				<Card.Header>
					Подтверждение
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<Text size='sm' color='secondary'>
							Введите код из SMS, отправленный на +7 ••• ••• 12-34
						</Text>
						<PinInput
							length={6}
							value={code}
							onChangeValue={setCode}
						/>
					</Flex>
				</Card.Body>
				<Card.Footer>
					<Flex
						align='center'
						width='auto'
						gap='sm'
						justify='end'
					>
						<Button
							
							disabled={!complete}
						>
							Продолжить
						</Button>
					</Flex>
				</Card.Footer>
			</Card>
		);
	},
	parameters: story('OTP в карточке подтверждения с кнопкой.'),
};
