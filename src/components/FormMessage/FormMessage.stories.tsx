import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {FormMessage, FormMessageProps} from './FormMessage';
import {TextField} from '../TextField/TextField';
import {Card} from '../Card/Card';
import {Button} from '../Button/Button';
import {Text} from '../Text/Text';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/FormMessage',
	component: FormMessage,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Inline hint / error / success под полем.',
	),
	argTypes: {
		tone: {
			control: 'radio',
			options: ['hint', 'success', 'error'],
			description: 'Семантика сообщения',
		},
		children: {
			control: 'text',
			description: 'Текст сообщения',
		},
	},
} satisfies Meta<typeof FormMessage>;

export const Playground: Story<FormMessageProps> = {
	name: 'Playground',
	render: (args) => (
		<div style={{maxWidth: 360}}>
			<TextField label='Эл. почта' width='full' />
			<FormMessage {...args} />
		</div>
	),
	args: {
		tone: 'hint',
		children: 'Мы не передаём email третьим лицам',
	},
	parameters: story('Подсказка под полем.'),
};

export const Types: Story<FormMessageProps> = {
	name: 'Variants: Types',
	render: () => (
		<Flex
			direction='column'
			gap='sm'
			style={{maxWidth: 360}}
		>
			<FormMessage tone='hint'>
				Подсказка к полю
			</FormMessage>
			<FormMessage tone='success'>
				Пароль надёжный
			</FormMessage>
			<FormMessage tone='error'>
				Обязательное поле
			</FormMessage>
		</Flex>
	),
	parameters: story('Подсказка / успех / ошибка.'),
};

export const WithError: Story<FormMessageProps> = {
	name: 'Edge cases: With error',
	render: function WithErrorRender() {
		const [email, setEmail] = useState('');
		const error = email.trim() ? undefined : 'Укажите email';

		return (
			<div style={{maxWidth: 360}}>
				<TextField
					label='Эл. почта'
					width='full'
					value={email}
					onChange={(event) => setEmail(event.target.value)}
					error={!!error}
				/>
				{error ? (
					<FormMessage tone='error'>
						{error}
					</FormMessage>
				) : (
					<FormMessage tone='hint'>
						Введите рабочий email
					</FormMessage>
				)}
			</div>
		);
	},
	parameters: story('Связка поля с FormMessage tone="error".'),
};

export const OverflowText: Story<FormMessageProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 240}}>
			<FormMessage tone='error'>
				Не удалось сохранить черновик: превышена допустимая длина комментария,
				проверьте формулировку и повторите отправку.
			</FormMessage>
		</div>
	),
	parameters: story('Длинный текст ошибки переносится, не обрезая смысл.'),
};

export const UsageExample: Story<FormMessageProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [password, setPassword] = useState('');
		const tooShort = password.length > 0 && password.length < 8;

		return (
			<Card
				variant='outlined'
				style={{maxWidth: 360}}
			>
				<Card.Header>
					<Text weight='bold'>
						Новый пароль
					</Text>
				</Card.Header>
				<Card.Body>
					<form onSubmit={(event) => event.preventDefault()}>
						<Flex direction='column' gap='sm'>
							<TextField
								label='Пароль'
								type='password'
								value={password}
								onChange={(event) => setPassword(event.target.value)}
								error={tooShort ? 'Минимум 8 символов' : undefined}
								width='full'
							/>
							{tooShort ? (
								<FormMessage tone='error'>
									Минимум 8 символов
								</FormMessage>
							) : password ? (
								<FormMessage tone='success'>
									Пароль достаточно длинный
								</FormMessage>
							) : (
								<FormMessage tone='hint'>
									Используйте буквы, цифры и символ
								</FormMessage>
							)}
							<Button  disabled={tooShort || !password}>
								Сохранить
							</Button>
						</Flex>
					</form>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Поле пароля с живой подсказкой hint / success / error.'),
};

export const Interaction: Story<FormMessageProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [email, setEmail] = useState('');
		const error = email.includes('@') ? undefined : 'Укажите email';

		return (
			<div style={{maxWidth: 360}}>
				<TextField
					label='Эл. почта'
					width='full'
					value={email}
					onChange={(event) => setEmail(event.target.value)}
					error={!!error}
				/>
				{error ? (
					<FormMessage tone='error'>
						{error}
					</FormMessage>
				) : (
					<FormMessage tone='success'>
						Адрес принят
					</FormMessage>
				)}
			</div>
		);
	},
	play: async ({canvasElement}) => {
		const input = canvasElement.querySelector('input');
		if (!(input instanceof HTMLInputElement)) return;
		input.focus();
		const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
		setter?.call(input, 'alex@example.com');
		input.dispatchEvent(new Event('input', {bubbles: true}));
	},
	parameters: story('Play: ввод валидного email снимает ошибку.'),
};
