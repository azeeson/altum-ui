import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {LiveRegion, type LiveRegionProps} from './LiveRegion';
import {Button} from '../Button/Button';
import {FormMessage} from '../FormMessage/FormMessage';
import {TextField} from '../TextField/TextField';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

export default {
	title: 'altum/Utilities/LiveRegion',
	component: LiveRegion,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Скрытая область: скринридер озвучивает `message`. Пустое сообщение ничего не рендерит.',
	),
	argTypes: {
		politeness: {
			control: 'select',
			options: ['polite', 'assertive'],
		},
	},
} satisfies Meta<typeof LiveRegion>;

export const Playground: Story<LiveRegionProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [message, setMessage] = useState('Файл сохранён');
		return (
			<>
				<Button
					tone='neutral'
					appearance='outline'
					onClick={() => setMessage('Изменения сохранены')}
				>
					Сохранить
				</Button>
				<LiveRegion
					message={message}
					politeness={args.politeness}
				/>
			</>
		);
	},
	args: {
		politeness: 'polite',
	},
	parameters: story('Кнопка меняет текст, который озвучит скринридер.'),
};

export const Assertive: Story<LiveRegionProps> = {
	name: 'Variants: Assertive',
	render: () => (
		<LiveRegion
			message='Соединение потеряно'
			politeness='assertive'
		/>
	),
	parameters: story('`assertive` перебивает текущую речь.'),
};

export const Compositions: Story<LiveRegionProps> = {
	name: 'Compositions: Form validation',
	render: function CompositionsRender() {
		const [email, setEmail] = useState('');
		const valid = email.includes('@');
		const message = valid
			? 'Email принят'
			: email.length > 0
				? 'Укажите email в формате имя@домен'
				: '';
		return (
			<div style={{maxWidth: 360}}>
				<Flex direction='column' gap='sm'>
					<TextField
						label='Эл. почта'
						value={email}
						onChange={(event) => setEmail(event.target.value)}
						error={email.length > 0 && !valid}
						width='full'
					/>
					<Button
						size='sm'
						tone='neutral'
						appearance='outline'
						onClick={() => setEmail('team@example.com')}
					>
						Заполнить примером
					</Button>
					<FormMessage tone={valid ? 'success' : 'error'}>
						{valid ? 'Email принят' : 'Проверьте формат email'}
					</FormMessage>
					<LiveRegion message={message} />
				</Flex>
			</div>
		);
	},
	parameters: story('LiveRegion озвучивает результат проверки поля рядом с видимым `FormMessage`.'),
};

export const EdgeCases: Story<LiveRegionProps> = {
	name: 'Edge cases: Empty message',
	render: () => (
		<Flex
			direction='column'
			gap='sm'
			style={{maxWidth: 320}}
		>
			<LiveRegion message='' />
			<LiveRegion message='Сохранение завершено' />
			<FormMessage tone='hint'>
				Пустое сообщение не создаёт DOM-узел.
			</FormMessage>
		</Flex>
	),
	parameters: story('Пустое `message` ничего не рендерит; непустое — создаёт live-регион.'),
};
