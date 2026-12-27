import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Checkbox, CheckboxGroup, CheckboxProps} from './Checkbox';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/Checkbox',
	component: Checkbox,
	tags: ['autodocs'],
	parameters: componentParameters('Флажок для одиночного выбора или группы связанных опций.'),
	argTypes: {
		label: {
			control: 'text',
			description: 'Метка флажка'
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
		indeterminate: {
			control: 'boolean',
			description: 'Частичный выбор',
		},
		size: {
			control: {
				type: 'select',
				options: ['sm', 'md', 'lg'],
			},
		},
		mode: {
			control: {
				type: 'select',
				options: ['default', 'task'],
			},
			description: 'default — квадрат; task — круглый для задач',
		},
		labelSide: {
			control: {
				type: 'radio',
				options: ['start', 'end'],
			},
		},
		labelVisibility: {
			control: {
				type: 'select',
				options: ['visible', 'hidden'],
			},
		},
		align: {
			control: {
				type: 'select',
				options: ['start', 'center'],
			},
		},
		onChangeValue: {
			action: 'change',
		},
	},
} satisfies Meta<typeof Checkbox>;

export const Playground: Story<CheckboxProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [val, setVal] = useState(false);
		return (
			<Checkbox
				{...args}
				label={args.label ?? 'Запомнить меня на 30 дней'}
				checked={val}
				onChangeValue={(checked) => {
					setVal(checked);
					args.onChangeValue?.(checked);
				}}
			/>
		);
	},
	args: {
		label: 'Запомнить меня на 30 дней',
		size: 'md',
		mode: 'default',
		disabled: false,
		readOnly: false,
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Group: Story<CheckboxProps> = {
	name: 'Compositions: Group',
	render: function GroupRender() {
		const [val, setVal] = useState<string[]>([]);
		return (
			<CheckboxGroup
				label='Каналы'
				options={[
					{
						label: 'Получать Email-уведомления',
						value: 'email'
					},
					{
						label: 'Получать SMS-уведомления',
						value: 'sms'
					},
					{
						label: 'Получать Push-уведомления',
						value: 'push'
					},
				]}
				value={val}
				onChangeValue={setVal}
			/>
		);
	},
	parameters: story('Группа флажков с множественным выбором.'),
};

export const UncontrolledGroup: Story<CheckboxProps> = {
	name: 'Variants: Uncontrolled group',
	render: () => (
		<CheckboxGroup
			label={(
				<strong>
					Каналы связи
				</strong>
			)}
			defaultValue={['email']}
			options={[
				{
					label: (
						<span>
							Email
							{' '}
							<Text size='sm' color='muted'>
								ежедневно
							</Text>
						</span>
					),
					value: 'email',
				},
				{
					label: 'SMS (недоступно)',
					value: 'sms',
					disabled: true,
				},
				{
					label: 'Push',
					value: 'push',
				},
			]}
		/>
	),
	parameters: story('`defaultValue`, ReactNode в подписях и `option.disabled`.'),
};

export const Horizontal: Story<CheckboxProps> = {
	name: 'Variants: Horizontal',
	render: function HorizontalRender() {
		const [val, setVal] = useState<string[]>(['a']);
		return (
			<CheckboxGroup
				orientation='horizontal'
				options={[
					{
						label: 'A',
						value: 'a'
					},
					{
						label: 'B',
						value: 'b'
					},
					{
						label: 'C',
						value: 'c'
					},
				]}
				value={val}
				onChangeValue={setVal}
			/>
		);
	},
	parameters: story('`orientation="horizontal"`.'),
};

export const Indeterminate: Story<CheckboxProps> = {
	name: 'Variants: Indeterminate',
	render: function IndeterminateRender() {
		const [selected, setSelected] = useState<string[]>(['email']);
		const allValues = ['email', 'sms', 'push'];
		const allChecked = selected.length === allValues.length;
		const indeterminate = selected.length > 0 && !allChecked;

		const toggleAll = () => {
			setSelected(allChecked ? [] : allValues);
		};

		return (
			<Flex direction='column' gap='sm'>
				<Checkbox
					label='Выбрать все каналы'
					checked={allChecked}
					indeterminate={indeterminate}
					onChangeValue={toggleAll}
				/>
				{allValues.map((value) => (
					<Checkbox
						key={value}
						label={value.toUpperCase()}
						checked={selected.includes(value)}
						onChangeValue={(checked) => {
							if (checked) {
								setSelected([...selected, value]);
							} else {
								setSelected(selected.filter((item) => item !== value));
							}
						}}
					/>
				))}
			</Flex>
		);
	},
	parameters: story('`indeterminate` — частичный выбор в «Выбрать все».'),
};

export const Sizes: Story<CheckboxProps> = {
	name: 'Variants: Sizes',
	render: function SizesRender() {
		const [sm, setSm] = useState(false);
		const [md, setMd] = useState(true);
		const [lg, setLg] = useState(false);
		return (
			<Flex direction='column' gap='md'>
				<Checkbox
					label='Маленький'
					size='sm'
					checked={sm}
					onChangeValue={setSm}
				/>
				<Checkbox
					label='Средний'
					size='md'
					checked={md}
					onChangeValue={setMd}
				/>
				<Checkbox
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

export const States: Story<CheckboxProps> = {
	name: 'Variants: States',
	render: () => (
		<Flex direction='column' gap='sm'>
			<Checkbox
				label='Не выбран'
				checked={false}
				onChangeValue={() => {}}
			/>
			<Checkbox
				label='Выбран'
				checked
				onChangeValue={() => {}}
			/>
			<Checkbox
				label='Disabled'
				checked={false}
				disabled
				onChangeValue={() => {}}
			/>
			<Checkbox
				label='Disabled + checked'
				checked
				disabled
				onChangeValue={() => {}}
			/>
			<Checkbox
				label='Read-only'
				checked
				readOnly
				onChangeValue={() => {}}
			/>
			<Checkbox
				label='Ошибка'
				error='Проверьте значение'
				checked={false}
				onChangeValue={() => {}}
			/>
			<Checkbox
				label='Ошибка выбрано'
				error='Проверьте значение'
				checked
				onChangeValue={() => {}}
			/>
		</Flex>
	),
	parameters: story('Обычный, выбранный, disabled, readOnly и error.'),
};

export const TaskMode: Story<CheckboxProps> = {
	name: 'Variants: Task mode',
	render: function TaskModeRender() {
		const [tasks, setTasks] = useState([
			{
				id: 1,
				title: 'Проверить pull request',
				done: true
			},
			{
				id: 2,
				title: 'Обновить документацию',
				done: false
			},
			{
				id: 3,
				title: 'Выкатить на staging',
				done: false
			},
		]);

		return (
			<Flex direction='column' gap='sm'>
				{tasks.map((task) => (
					<Flex
						width='auto'
						key={task.id}
						gap='sm'
						align='center'
					>
						<Checkbox
							mode='task'
							checked={task.done}
							aria-label={task.title}
							onChangeValue={() =>
								setTasks((prev) =>
									prev.map((item) => (item.id === task.id ? {
										...item,
										done: !item.done,
									} : item)))
							}
						/>
						<Text
							size='sm'
							style={{
								textDecoration: task.done ? 'line-through' : 'none',
								opacity: task.done ? 0.6 : 1,
							}}
						>
							{task.title}
						</Text>
					</Flex>
				))}
			</Flex>
		);
	},
	parameters: story('`mode="task"` — круглый чекбокс для списков задач.'),
};

export const LabelHidden: Story<CheckboxProps> = {
	name: 'Variants: Label hidden',
	render: function LabelHiddenRender() {
		const [checked, setChecked] = useState(false);
		return (
			<Checkbox
				mode='task'
				labelVisibility='hidden'
				aria-label='Отметить задачу'
				checked={checked}
				onChangeValue={setChecked}
			/>
		);
	},
	parameters: story('`labelVisibility="hidden"` — без места под текст; обязателен aria-label.'),
};

export const TaskMultiLineAlign: Story<CheckboxProps> = {
	name: 'Variants: Task multi-line align',
	render: function TaskMultiLineAlignRender() {
		const [done, setDone] = useState(false);
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 360}}
			>
				<Flex
					width='auto'
					gap='sm'
					align='start'
				>
					<Checkbox
						mode='task'
						align='start'
						labelVisibility='hidden'
						aria-label='Задача'
						checked={done}
						onChangeValue={setDone}
					/>
					<Flex direction='column' gap='xs'>
						<Text weight='bold'>
							Многострочная задача с длинным заголовком
						</Text>
						<Text size='sm' color='muted'>
							Мета: сегодня · проект Design System · 2 комментария
						</Text>
					</Flex>
				</Flex>
				<Checkbox
					mode='task'
					align='center'
					label={(
						<span>
							<strong>
								align=center
							</strong>
							{' '}
							— бокс по центру всего блока
						</span>
					)}
					checked={false}
					readOnly
				/>
			</Flex>
		);
	},
	parameters: story('`align` start (default для task) | center.'),
};

export const OverflowText: Story<CheckboxProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 240}}>
			<Checkbox
				label='Согласен с политикой конфиденциальности и условиями обработки персональных данных'
				checked={false}
				onChangeValue={() => {}}
			/>
		</div>
	),
	parameters: story('Длинная подпись в узком контейнере.'),
};

export const Interaction: Story<CheckboxProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [checked, setChecked] = useState(false);
		return (
			<Flex direction='column' gap='sm'>
				<Checkbox
					label='Принять условия'
					checked={checked}
					onChangeValue={setChecked}
				/>
				<Text size='sm' color='muted'>
					{checked ? 'принято' : 'не принято'}
				</Text>
			</Flex>
		);
	},
	play: async ({canvasElement}) => {
		const input = canvasElement.querySelector('input[type="checkbox"]') as HTMLInputElement | null;
		input?.click();
		input?.focus();
	},
	parameters: story('Play отмечает флажок и ставит фокус.'),
};

export const UsageExample: Story<CheckboxProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [accepted, setAccepted] = useState(false);
		return (
			<Card
				style={{maxWidth: 400}}
			>
				<Card.Header>
					<Text weight='bold'>
						Регистрация
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<Checkbox
							label='Согласен с условиями использования'
							checked={accepted}
							onChangeValue={setAccepted}
						/>
						<Button
							size='sm'
							disabled={!accepted}
						>
							Продолжить
						</Button>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Флажок согласия блокирует кнопку в карточке формы.'),
};
