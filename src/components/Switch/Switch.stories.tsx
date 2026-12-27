import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Switch, SwitchProps} from './Switch';
import {Text} from '../Text/Text';
import {Card} from '../Card/Card';
import {Button} from '../Button/Button';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/Switch',
	component: Switch,
	tags: ['autodocs'],
	parameters: componentParameters('Переключатель вкл/выкл для булевых настроек.'),
	argTypes: {
		label: {
			control: 'text',
			description: 'Метка переключателя'
		},
		checked: {
			control: 'boolean',
			description: 'Состояние включения'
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
		labelSide: {
			control: {
				type: 'radio',
				options: ['start', 'end'],
			},
			description: 'Сторона метки',
		},
		onChangeValue: {
			action: 'change',
		},
	},
} satisfies Meta<typeof Switch>;

export const Playground: Story<SwitchProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [active, setActive] = useState(false);
		return (
			<Switch
				{...args}
				label={args.label ?? 'Включить тёмный режим'}
				checked={active}
				onChangeValue={(next) => {
					args.onChangeValue?.(next);
					setActive(next);
				}}
			/>
		);
	},
	args: {
		label: 'Включить тёмный режим',
		size: 'md',
		labelSide: 'end',
		disabled: false,
		readOnly: false,
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Uncontrolled: Story<SwitchProps> = {
	name: 'Variants: Uncontrolled',
	render: () => (
		<Switch
			defaultChecked
			label={(
				<span>
					Уведомления
					{' '}
					<Text size='sm' color='muted'>
						Email
					</Text>
				</span>
			)}
		/>
	),
	parameters: story('Неконтролируемый `defaultChecked` и ReactNode в `label`.'),
};

export const Sizes: Story<SwitchProps> = {
	name: 'Variants: Sizes',
	render: function SizesRender() {
		const [sm, setSm] = useState(false);
		const [md, setMd] = useState(true);
		const [lg, setLg] = useState(false);
		return (
			<Flex direction='column' gap='md'>
				<Switch
					label='Маленький'
					size='sm'
					checked={sm}
					onChangeValue={setSm}
				/>
				<Switch
					label='Средний'
					size='md'
					checked={md}
					onChangeValue={setMd}
				/>
				<Switch
					label='Большой'
					size='lg'
					checked={lg}
					onChangeValue={setLg}
				/>
			</Flex>
		);
	},
	parameters: story('Размеры sm / md / lg.'),
};

export const LabelSide: Story<SwitchProps> = {
	name: 'Variants: Label side',
	render: function LabelSideRender() {
		const [end, setEnd] = useState(true);
		const [start, setStart] = useState(false);
		return (
			<Flex direction='column' gap='md'>
				<Switch
					label='Метка справа (end)'
					labelSide='end'
					checked={end}
					onChangeValue={setEnd}
				/>
				<Switch
					label='Метка слева (start)'
					labelSide='start'
					checked={start}
					onChangeValue={setStart}
				/>
			</Flex>
		);
	},
	parameters: story('`labelSide`: end (по умолчанию) и start.'),
};

export const States: Story<SwitchProps> = {
	name: 'Variants: States',
	render: () => (
		<Flex direction='column' gap='md'>
			<Switch
				label='Выключен'
				checked={false}
			/>
			<Switch
				label='Включён'
				checked
			/>
			<Switch
				label='Disabled'
				checked={false}
				disabled
			/>
			<Switch
				label='Disabled + on'
				checked
				disabled
			/>
			<Switch
				label='Read-only'
				checked
				readOnly
			/>
			<Switch
				label='Ошибка'
				error='Проверьте значение'
				checked={false}
			/>
			<Switch
				label='Ошибка включено'
				error='Проверьте значение'
				checked
			/>
		</Flex>
	),
	parameters: story('Выкл / вкл, disabled, readOnly и error.'),
};

export const OverflowText: Story<SwitchProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 240}}>
			<Switch
				label='Получать маркетинговые рассылки и персональные рекомендации по продуктам'
				checked={false}
			/>
		</div>
	),
	parameters: story('Длинная подпись в узком контейнере.'),
};

export const Interaction: Story<SwitchProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [on, setOn] = useState(false);
		return (
			<Flex direction='column' gap='sm'>
				<Switch
					label='Уведомления'
					checked={on}
					onChangeValue={setOn}
				/>
				<Text size='sm' color='muted'>
					{on ? 'вкл' : 'выкл'}
				</Text>
			</Flex>
		);
	},
	play: async ({canvasElement}) => {
		const input = canvasElement.querySelector('input[role="switch"]') as HTMLInputElement | null;
		input?.click();
		input?.focus();
	},
	parameters: story('Play кликает переключатель и ставит фокус.'),
};

export const UsageExample: Story<SwitchProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [email, setEmail] = useState(true);
		const [push, setPush] = useState(false);
		return (
			<Card
				style={{maxWidth: 360}}
			>
				<Card.Header>
					<Text weight='bold'>
						Уведомления
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<Switch
							label='Email'
							checked={email}
							onChangeValue={setEmail}
						/>
						<Switch
							label='Push'
							checked={push}
							onChangeValue={setPush}
						/>
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							<Button
								size='sm'
								onClick={() => {
									setEmail(true);
									setPush(true);
								}}
							>
								Включить все
							</Button>
							<Button
								size='sm'
								tone='neutral'
								appearance='ghost'
								onClick={() => {
									setEmail(false);
									setPush(false);
								}}
							>
								Сбросить
							</Button>
						</Flex>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Пара переключателей в карточке настроек.'),
};
