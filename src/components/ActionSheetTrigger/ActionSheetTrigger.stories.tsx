import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {ActionSheetTrigger, type ActionSheetTriggerProps} from './ActionSheetTrigger';
import {Overflow} from '../Overflow/Overflow';
import {Item} from '../Item/Item';
import {Text} from '../Text/Text';
import {Card} from '../Card/Card';
import {IconCopy} from '../../icons/icons/IconCopy';
import {IconTrash} from '../../icons/icons/IconTrash';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/ActionSheetTrigger',
	component: ActionSheetTrigger,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Обёртка: long-press открывает вложенный Overflow. На touch+mobile скрывает кнопку ⋯. Публичный шорткат — `Overflow longPress`.',
	),
	argTypes: {
		showOverflowTrigger: {
			control: 'boolean',
			description: 'Показать кнопку ⋯ даже на touch+mobile',
		},
		longPressMs: {
			control: 'number',
			description: 'Задержка long-press, мс',
		},
		moveThreshold: {
			control: 'number',
			description: 'Порог смещения (px) для отмены жеста',
		},
		disabled: {
			control: 'boolean',
		},
	},
} satisfies Meta<typeof ActionSheetTrigger>;

export const Playground: Story<ActionSheetTriggerProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [log, setLog] = useState('—');
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 360}}
			>
				<Text size='sm' color='muted'>
					Зажмите карточку. На узком экране / touch эмулируйте device toolbar — ⋯ исчезнет,
					меню откроется long-press.
				</Text>
				<ActionSheetTrigger {...args}>
					<Item
						title='Карточка задачи'
						description='Зажмите, чтобы открыть меню'
					/>
					<Overflow
						visibleCount={0}
						display='icon'
						items={[
							{
								icon: <IconCopy size={16} />,
								label: 'Дублировать',
								onSelect: () => setLog('Дублировать'),
							},
							{
								icon: <IconTrash size={16} />,
								label: 'Удалить',
								onSelect: () => setLog('Удалить'),
							},
						]}
					/>
				</ActionSheetTrigger>
				<Text size='sm' color='muted'>
					Действие:
					{' '}
					{log}
				</Text>
			</Flex>
		);
	},
	args: {
		showOverflowTrigger: false,
		longPressMs: 500,
		disabled: false,
	},
	parameters: story('`ActionSheetTrigger` + `Overflow`: long-press по хосту открывает меню.'),
};

export const WithDesktopOverflow: Story<ActionSheetTriggerProps> = {
	name: 'Variants: With desktop overflow',
	render: function DesktopOverflowRender() {
		const [log, setLog] = useState('—');
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 360}}
			>
				<Text size='sm' color='muted'>
					`showOverflowTrigger` — кнопка ⋯ всегда видна.
				</Text>
				<ActionSheetTrigger showOverflowTrigger>
					<Item
						title='Заметка'
						description='На десктопе откройте ⋯'
					/>
					<Overflow
						visibleCount={0}
						display='icon'
						items={[
							{
								icon: <IconCopy size={16} />,
								label: 'Копировать',
								onSelect: () => setLog('Копировать'),
							},
							{
								icon: <IconTrash size={16} />,
								label: 'Удалить',
								onSelect: () => setLog('Удалить'),
							},
						]}
					/>
				</ActionSheetTrigger>
				<Text size='sm' color='muted'>
					Действие:
					{' '}
					{log}
				</Text>
			</Flex>
		);
	},
	parameters: story('`showOverflowTrigger` — кнопка ⋯ всегда видна.'),
};

export const Disabled: Story<ActionSheetTriggerProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<ActionSheetTrigger disabled>
			<Item
				title='Заблокировано'
				description='Long-press не открывает меню'
			/>
			<Overflow
				visibleCount={0}
				display='icon'
				items={[
					{
						icon: <IconCopy size={16} />,
						label: 'Копировать',
					},
				]}
			/>
		</ActionSheetTrigger>
	),
	parameters: story('`disabled` отменяет long-press.'),
};

export const UsageExample: Story<ActionSheetTriggerProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [log, setLog] = useState('—');
		return (
			<Card style={{maxWidth: 400}}>
				<Flex direction='column' gap='md'>
					<Text weight='bold'>
						Список задач
					</Text>
					<Text size='sm' color='muted'>
						Каноничный API: `Overflow longPress` сам оборачивает хост в ActionSheetTrigger.
					</Text>
					<Overflow
						longPress
						visibleCount={0}
						display='icon'
						items={[
							{
								icon: <IconCopy size={16} />,
								label: 'Дублировать',
								onSelect: () => setLog('Дублировать'),
							},
							{
								icon: <IconTrash size={16} />,
								label: 'Удалить',
								onSelect: () => setLog('Удалить'),
							},
						]}
					>
						<Item
							title='Подготовить релиз'
							description='Зажмите строку'
						/>
					</Overflow>
					<Text size='sm' color='muted'>
						Действие:
						{' '}
						{log}
					</Text>
				</Flex>
			</Card>
		);
	},
	parameters: story('Рекомендуемый юзкейс: `Overflow longPress` внутри карточки списка.'),
};
