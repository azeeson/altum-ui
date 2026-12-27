import type {Meta} from '@storybook/react';
import React, {useMemo, useState} from 'react';
import type {ActionListItem} from '../ActionList/ActionList.types';
import {Menu, type MenuProps} from './Menu';
import {Button} from '../Button/Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {IconMenu} from '../../icons/icons/IconMenu';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

const BASE_GROUPS = [
	{
		id: 'edit',
		label: 'Правка'
	},
	{
		id: 'share',
		label: 'Поделиться'
	},
];

const BASE_ITEMS: ActionListItem[] = [
	{
		id: 'rename',
		groupId: 'edit',
		label: 'Переименовать',
		shortcut: '↵'
	},
	{
		id: 'duplicate',
		groupId: 'edit',
		label: 'Дублировать',
		shortcut: '⌘D'
	},
	{
		id: 'delete',
		groupId: 'edit',
		label: 'Удалить',
		shortcut: '⌫',
	},
	{
		id: 'copy-link',
		groupId: 'share',
		label: 'Копировать ссылку'
	},
	{
		id: 'export',
		groupId: 'share',
		label: 'Экспорт'
	},
];

export default {
	title: 'altum/Components/Menu',
	component: Menu,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Меню действий: клик по триггеру или `trigger="context"` (ПКМ / Shift+F10).',
	),
	argTypes: {
		align: {
			control: 'select',
			options: [
				'start',
				'center',
				'end',
				'auto',
			],
			description: 'Выравнивание панели относительно триггера',
		},
		widthMode: {
			control: 'select',
			options: ['trigger', 'content', 'trigger-fit'],
		},
		emptyText: {
			control: 'text',
		},
		onOpenChange: {
			action: 'onOpenChange',
		},
		onAction: {
			action: 'onAction',
		},
	},
} satisfies Meta<typeof Menu>;

export const Playground: Story<MenuProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [last, setLast] = useState('—');

		return (
			<Flex
				width='auto'
				gap='md'
				align='center'
			>
				<Menu
					trigger={(props, ref) => (
						<ButtonIcon
							{...props}
							rootRef={ref}
							tone='neutral'
							appearance='ghost'
							aria-label='Меню действий'
							icon={<IconMenu size={18}/>}
						/>
					)}
					items={BASE_ITEMS}
					groups={BASE_GROUPS}
					align={args.align}
					widthMode={args.widthMode}
					onAction={(item) => setLast(String(item.label))}
				/>
				<Text size='sm' color='secondary'>
					Выбрано:
					{' '}
					{last}
				</Text>
			</Flex>
		);
	},
	args: {
		align: 'end',
		widthMode: 'content',
	},
	parameters: story('Меню по клику на иконку.'),
};

export const Context: Story<MenuProps> = {
	name: 'Compositions: Context',
	render: function ContextRender() {
		const [last, setLast] = useState('—');

		return (
			<div style={{maxWidth: 360}}>
				<Menu
					trigger='context'
					items={BASE_ITEMS}
					groups={BASE_GROUPS}
					onAction={(item) => setLast(String(item.label))}
				>
					<Card>
						<Text>
							Правый клик по карточке откроет контекстное меню.
						</Text>
						<Text size='sm' color='secondary'>
							Последнее действие:
							{' '}
							{last}
						</Text>
					</Card>
				</Menu>
				<div style={{marginTop: 12}}>
					<Button
						tone='neutral'
						appearance='outline'
						size='sm'
						onClick={() => setLast('—')}
					>
						Сбросить
					</Button>
				</div>
			</div>
		);
	},
	parameters: story('`trigger="context"` — меню у курсора по ПКМ.'),
};

export const Separators: Story<MenuProps> = {
	name: 'Variants: Separators',
	render: () => (
		<Menu
			trigger={(props, ref) => (
				<Button
					{...props}
					rootRef={ref}
					size='sm'
					tone='neutral'
					appearance='outline'
				>
					Действия
				</Button>
			)}
			items={[
				{
					id: 'rename',
					label: 'Переименовать',
				},
				{
					type: 'separator',
				},
				{
					id: 'duplicate',
					label: 'Дублировать',
				},
				{
					type: 'separator',
					id: 'before-danger',
				},
				{
					id: 'delete',
					label: 'Удалить',
				},
			]}
		/>
	),
	parameters: story('Линия `{ type: "separator" }` между пунктами, как в Listbox.'),
};

export const DisabledItem: Story<MenuProps> = {
	name: 'Edge cases: Disabled item',
	render: function DisabledRender() {
		const items = useMemo(() => BASE_ITEMS.map((item) => (
			item.id === 'delete' ? {
				...item,
				disabled: true
			} : item
		)), []);
		return (
			<Menu
				trigger={(props, ref) => (
					<ButtonIcon
						{...props}
						rootRef={ref}
						tone='neutral'
						appearance='ghost'
						aria-label='Меню действий'
						icon={<IconMenu size={18}/>}
					/>
				)}
				items={items}
				groups={BASE_GROUPS}
			/>
		);
	},
	parameters: story('Пункт «Удалить» заблокирован.'),
};

export const Empty: Story<MenuProps> = {
	name: 'Edge cases: Empty',
	render: () => (
		<Menu
			trigger={(props, ref) => (
				<ButtonIcon
					{...props}
					rootRef={ref}
					tone='neutral'
					appearance='ghost'
					aria-label='Меню действий'
					icon={<IconMenu size={18}/>}
				/>
			)}
			items={[]}
			emptyText='Нет действий'
		/>
	),
	parameters: story('Пустой список действий.'),
};

export const OverflowLabels: Story<MenuProps> = {
	name: 'Edge cases: Overflow labels',
	render: () => (
		<Menu
			trigger={(props, ref) => (
				<Button
					{...props}
					rootRef={ref}
					size='sm'
					tone='neutral'
					appearance='outline'
				>
					Действия
				</Button>
			)}
			items={[
				{
					id: 'long',
					label: 'Экспортировать ежеквартальный финансовый отчёт с приложениями',
					description: 'PDF, водяной знак, подписи ответственных лиц',
					shortcut: '⌘⇧E',
				}
			]}
		/>
	),
	parameters: story('Длинные label / description в пункте меню.'),
};

export const Interaction: Story<MenuProps> = {
	name: 'Interaction',
	render: Playground.render,
	args: {
		align: 'end',
	},
	play: async ({canvasElement}) => {
		const trigger = canvasElement.querySelector('button[aria-label="Меню действий"]');
		if (!(trigger instanceof HTMLButtonElement)) {
			throw new Error('Не найден триггер Menu');
		}
		trigger.click();
	},
	parameters: story('Play: открывает меню по клику на иконку.'),
};

export const UsageExample: Story<MenuProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [last, setLast] = useState('—');
		return (
			<Card
				variant='outlined'
				style={{maxWidth: 360}}
			>
				<Card.Header>
					<Flex
						width='auto'
						gap='sm'
						align='center'
						justify='between'
					>
						<Text weight='bold'>
							Отчёт за май
						</Text>
						<Menu
							trigger={(props, ref) => (
								<ButtonIcon
									{...props}
									rootRef={ref}
									tone='neutral'
									appearance='ghost'
									aria-label='Меню действий'
									icon={<IconMenu size={18}/>}
									size='sm'
								/>
							)}
							items={BASE_ITEMS}
							groups={BASE_GROUPS}
							onAction={(item) => setLast(String(item.label))}
						/>
					</Flex>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='xs'>
						<Text size='sm'>
							12 страниц, без замечаний.
						</Text>
						<Text size='xs' color='muted'>
							Последнее действие:
							{' '}
							{last}
						</Text>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Menu в шапке Card — overflow-действия строки.'),
};
