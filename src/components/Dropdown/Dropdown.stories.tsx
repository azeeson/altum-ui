import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Dropdown, type DropdownProps} from './Dropdown';
import {Button} from '../Button/Button';
import {Text} from '../Text/Text';
import {Stack} from '../Layout';
import {ActionList} from '../ActionList/ActionList';
import type {ActionListItem} from '../ActionList/ActionList.types';
import {FieldGroup} from '../FieldGroup/FieldGroup';
import {NumberField} from '../NumberField/NumberField';
import {PopupSwitch} from '../PopupSwitch/PopupSwitch';
import {Select} from '../Select/Select';
import {componentParameters, story, Story} from '../../storybook/meta';

const MENU_ITEMS: ActionListItem[] = [
	{
		id: 'open',
		label: 'Открыть',
		shortcut: '↵',
	},
	{
		id: 'rename',
		label: 'Переименовать',
	},
	{
		id: 'delete',
		label: 'Удалить',
		shortcut: '⌫',
	},
];

const KEEP_OPEN_ITEMS: ActionListItem[] = [
	{
		id: 'open',
		label: 'Открыть',
		shortcut: '↵',
	},
	{
		id: 'rename',
		label: 'Переименовать',
		buttonProps: {'data-keep-open': ''},
	},
	{
		id: 'delete',
		label: 'Удалить',
		shortcut: '⌫',
	},
];

const DURATION_UNITS = [
	{
		value: 'minutes',
		label: 'мин'
	},
	{
		value: 'hours',
		label: 'ч'
	},
	{
		value: 'days',
		label: 'дн'
	},
];

const TIMEZONES = [
	{
		value: 'Europe/Moscow',
		label: 'Москва'
	},
	{
		value: 'Europe/London',
		label: 'Лондон'
	},
	{
		value: 'UTC',
		label: 'UTC'
	},
];

export default {
	title: 'altum/Components/Dropdown',
	component: Dropdown,
	tags: ['autodocs'],
	parameters: {
		...componentParameters('Список или меню у кнопки. Выбор пункта закрывает панель. На экранах ≤768px — Sheet.'),
		controls: {
			exclude: [
				'children',
				'trigger',
				'onOpenChange',
				'boxProps'
			],
		},
	},
	argTypes: {
		widthMode: {
			control: 'select',
			options: ['content', 'trigger', 'trigger-fit'],
		},
		align: {
			control: 'select',
			options: [
				'auto',
				'start',
				'center',
				'end'
			],
		},
		triggerMode: {
			control: 'select',
			options: ['toggle', 'combobox'],
		},
		popupRole: {
			control: 'select',
			options: [
				'none',
				'menu',
				'listbox',
				'dialog'
			],
		},
		panelScroll: {
			control: 'select',
			options: ['overlay', 'content'],
		},
		mobileTitle: {control: 'text'},
		closeOnSelect: {control: 'boolean'},
		onOpenChange: {action: 'onOpenChange'},
	},
} satisfies Meta<typeof Dropdown>;

export const Playground: Story<DropdownProps> = {
	render: (args) => (
		<Dropdown
			widthMode={args.widthMode ?? 'content'}
			align={args.align}
			triggerMode={args.triggerMode}
			popupRole={args.popupRole}
			panelScroll={args.panelScroll}
			closeOnSelect={args.closeOnSelect}
			mobileTitle={args.mobileTitle ?? 'Меню'}
			trigger={(props, ref) => (
				<Button
					variant='primary'
					{...props}
					rootRef={ref}
				>
					Открыть ▼
				</Button>
			)}
		>
			<div style={{padding: '12px'}}>
				<Text size='sm'>
					Содержимое выпадающей панели
				</Text>
			</div>
		</Dropdown>
	),
	args: {
		widthMode: 'content',
		align: 'auto',
		triggerMode: 'toggle',
		popupRole: 'none',
		closeOnSelect: true,
		mobileTitle: 'Меню',
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const WithWidthModes: Story<DropdownProps> = {
	render: () => (
		<Stack gap='xl' style={{maxWidth: 400}}>
			<div>
				<Text weight='bold'>
					Ширина по контенту (widthMode=&quot;content&quot;)
				</Text>
				<Dropdown
					widthMode='content'
					trigger={(props, ref) => (
						<Button
							variant='primary'
							{...props}
							rootRef={ref}
						>
							Узкая кнопка и широкий контент ▼
						</Button>
					)}
				>
					<div style={{padding: '12px'}}>
						<Text size='sm' weight='medium'>
							Очень широкий контент, который шире самой кнопки!
						</Text>
					</div>
				</Dropdown>
			</div>
			<div>
				<Text weight='bold'>
					Ширина по триггеру (widthMode=&quot;trigger&quot;)
				</Text>
				<Dropdown
					widthMode='trigger'
					trigger={(props, ref) => (
						<Button
							variant='secondary'
							{...props}
							rootRef={ref}
						>
							Широкий элемент-триггер ▼
						</Button>
					)}
				>
					<div style={{padding: '12px'}}>
						<Text size='sm'>
							Опция А
						</Text>
					</div>
				</Dropdown>
			</div>
		</Stack>
	),
	parameters: story('Сравнение режимов ширины выпадающей панели.'),
};

export const Alignments: Story<DropdownProps> = {
	render: () => (
		<Stack gap='md' align='start'>
			{(['start', 'center', 'end'] as const).map((align) => (
				<Dropdown
					key={align}
					align={align}
					widthMode='content'
					trigger={(props, ref) => (
						<Button
							variant='secondary'
							{...props}
							rootRef={ref}
						>
							align=
							{align}
						</Button>
					)}
				>
					<div style={{
						padding: 12,
						minWidth: 180
					}}
					>
						<Text size='sm'>
							Панель
							{' '}
							{align}
						</Text>
					</div>
				</Dropdown>
			))}
		</Stack>
	),
	parameters: story('Выравнивание панели: start / center / end.'),
};

export const Opened: Story<DropdownProps> = {
	render: () => (
		<Dropdown
			defaultOpen
			widthMode='content'
			mobileTitle='Меню'
			trigger={(props, ref) => (
				<Button
					variant='primary'
					{...props}
					rootRef={ref}
				>
					Панель открыта
				</Button>
			)}
		>
			<div style={{padding: 12}}>
				<Text size='sm'>
					Состояние open для визуальной регрессии.
				</Text>
			</div>
		</Dropdown>
	),
	parameters: story('`defaultOpen` — панель сразу видна.'),
};

export const Disabled: Story<DropdownProps> = {
	render: () => (
		<Dropdown
			trigger={(props, ref) => (
				<Button
					variant='secondary'
					{...props}
					rootRef={ref}
					disabled
				>
					Недоступно
				</Button>
			)}
		>
			<div style={{padding: 12}}>
				<Text size='sm'>
					Панель не откроется
				</Text>
			</div>
		</Dropdown>
	),
	parameters: story('Заблокированный триггер не открывает панель.'),
};

export const OverflowText: Story<DropdownProps> = {
	render: () => (
		<Dropdown
			widthMode='trigger'
			trigger={(props, ref) => (
				<Button
					variant='secondary'
					{...props}
					rootRef={ref}
				>
					Короткий триггер
				</Button>
			)}
		>
			<div style={{padding: 12}}>
				<Text size='sm'>
					Очень длинное содержимое выпадающей панели которое шире кнопки
					и проверяет перенос текста внутри панели.
				</Text>
			</div>
		</Dropdown>
	),
	parameters: story('Длинный текст в панели с widthMode=trigger.'),
};

export const UsageExample: Story<DropdownProps> = {
	render: function UsageExampleRender() {
		const [last, setLast] = useState('—');
		return (
			<Stack gap='sm' align='start'>
				<Dropdown
					popupRole='menu'
					widthMode='content'
					mobileTitle='Действия'
					trigger={(props, ref) => (
						<Button
							variant='secondary'
							{...props}
							rootRef={ref}
						>
							Действия
						</Button>
					)}
				>
					<ActionList
						items={MENU_ITEMS}
						onAction={(item) => setLast(String(item.label))}
					/>
				</Dropdown>
				<Text size='sm' color='muted'>
					Выбрано:
					{' '}
					{last}
				</Text>
			</Stack>
		);
	},
	parameters: story('Dropdown + ActionList: выбор пункта закрывает панель.'),
};

export const KeepOpen: Story<DropdownProps> = {
	render: function KeepOpenRender() {
		const [last, setLast] = useState('—');
		return (
			<Stack gap='sm' align='start'>
				<Dropdown
					defaultOpen
					popupRole='menu'
					widthMode='content'
					mobileTitle='Действия'
					trigger={(props, ref) => (
						<Button
							variant='secondary'
							{...props}
							rootRef={ref}
						>
							Действия
						</Button>
					)}
				>
					<ActionList
						items={KEEP_OPEN_ITEMS}
						onAction={(item) => setLast(String(item.label))}
					/>
				</Dropdown>
				<Text size='sm' color='muted'>
					Выбрано:
					{' '}
					{last}
				</Text>
			</Stack>
		);
	},
	play: async ({canvasElement}) => {
		const rename = canvasElement.querySelector<HTMLElement>('[data-keep-open]');
		rename?.click();
	},
	parameters: story('Пункт «Переименовать» с `data-keep-open` выбран сценарием play; панель остаётся открытой.'),
};

export const NestedPopupSwitch: Story<DropdownProps> = {
	render: function NestedPopupSwitchRender() {
		const [amount, setAmount] = useState(30);
		const [unit, setUnit] = useState('minutes');
		return (
			<Dropdown
				widthMode='content'
				mobileTitle='Длительность'
				trigger={(props, ref) => (
					<Button
						variant='secondary'
						{...props}
						rootRef={ref}
					>
						Длительность
					</Button>
				)}
			>
				<div style={{
					padding: 12,
					minWidth: 220,
				}}
				>
					<Text size='sm'>
						Панель длительности открыта
					</Text>
					<FieldGroup width='full' style={{marginTop: 12}}>
						<NumberField
							size='sm'
							width='full'
							min={1}
							aria-label='Число'
							value={amount}
							onChange={(next) => {
								if (next !== undefined) setAmount(next);
							}}
						/>
						<PopupSwitch
							size='sm'
							width='options'
							variant='secondary'
							aria-label='Единица'
							value={unit}
							onChange={setUnit}
							options={DURATION_UNITS}
						/>
					</FieldGroup>
				</div>
			</Dropdown>
		);
	},
	parameters: story('PopupSwitch внутри Dropdown: выбор единицы не закрывает родителя.'),
};

export const NestedSelect: Story<DropdownProps> = {
	render: function NestedSelectRender() {
		const [zone, setZone] = useState('Europe/Moscow');
		return (
			<Dropdown
				widthMode='content'
				mobileTitle='Время'
				trigger={(props, ref) => (
					<Button
						variant='secondary'
						{...props}
						rootRef={ref}
					>
						Время
					</Button>
				)}
			>
				<div style={{
					padding: 12,
					minWidth: 240,
				}}
				>
					<Text size='sm'>
						Панель времени открыта
					</Text>
					<div style={{marginTop: 12}}>
						<Select
							size='sm'
							width='full'
							label='Часовой пояс'
							options={TIMEZONES}
							value={zone}
							onChange={(next) => setZone(next as string)}
						/>
					</div>
				</div>
			</Dropdown>
		);
	},
	parameters: story('Select внутри Dropdown: выбор зоны не закрывает родителя.'),
};

export const Interaction: Story<DropdownProps> = {
	render: () => (
		<Dropdown
			widthMode='content'
			mobileTitle='Меню'
			trigger={(props, ref) => (
				<Button
					variant='primary'
					{...props}
					rootRef={ref}
				>
					Открыть меню
				</Button>
			)}
		>
			<div style={{padding: 12}}>
				<Text size='sm'>
					Панель открыта сценарием play
				</Text>
			</div>
		</Dropdown>
	),
	play: async ({canvasElement}) => {
		const trigger = canvasElement.querySelector('button');
		trigger?.click();
	},
	parameters: story('Play: клик по триггеру открывает панель.'),
};
