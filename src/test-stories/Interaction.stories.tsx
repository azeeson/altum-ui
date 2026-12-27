import type {Meta, StoryObj} from '@storybook/react';
import React, {useState} from 'react';
import {Modal} from '../components/Modal/Modal';
import {Button} from '../components/Button/Button';
import {Checkbox} from '../components/Checkbox/Checkbox';
import {Text} from '../components/Text/Text';
import {Title} from '../components/Title/Title';
import {Item} from '../components/Item/Item';

const meta = {
	title: 'altum/Test/Interaction',
	parameters: {
		layout: 'padded',
		docs: {disable: true},
	},
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const ModalBlocksBackground: Story = {
	render: function ModalBlocksBackgroundRender() {
		const [open, setOpen] = useState(false);
		const [bgClicks, setBgClicks] = useState(0);

		return (
			<div>
				<Button
					data-testid='bg-button'
					tone='neutral'
					appearance='outline'
					onClick={() => setBgClicks((n) => n + 1)}
				>
					Кнопка под модалкой
				</Button>
				<span data-testid='bg-clicks'>
					{bgClicks}
				</span>
				<div style={{marginTop: 16}}>
					<Button
						data-testid='open-modal'
						
						onClick={() => setOpen(true)}
					>
						Открыть модалку
					</Button>
				</div>
				<Modal open={open} onOpenChange={setOpen}>
					<Modal.Header>
						<Title level={3}>
							Тестовая модалка
						</Title>
					</Modal.Header>
					<Modal.Body>
						<Text>
							Контент модального окна
						</Text>
					</Modal.Body>
				</Modal>
			</div>
		);
	},
};

export const CheckboxControlled: Story = {
	render: function CheckboxControlledRender() {
		const [checked, setChecked] = useState(false);

		return (
			<div>
				<Checkbox
					label='Тестовый флажок'
					checked={checked}
					onChangeValue={setChecked}
					data-testid='test-checkbox'
				/>
				<output
					data-testid='checkbox-state'
					style={{
						display: 'block',
						marginTop: 8
					}}
				>
					{checked ? 'checked' : 'unchecked'}
				</output>
			</div>
		);
	},
};

export const CheckboxNativeChange: Story = {
	render: function CheckboxNativeChangeRender() {
		const [checked, setChecked] = useState(false);
		const [eventCalls, setEventCalls] = useState(0);
		const [valueCalls, setValueCalls] = useState(0);

		return (
			<div>
				<Checkbox
					label='Нативное событие'
					checked={checked}
					onChange={(event) => {
						setChecked(event.target.checked);
						setEventCalls((count) => count + 1);
					}}
					onChangeValue={() => setValueCalls((count) => count + 1)}
					data-testid='native-checkbox'
				/>
				<output data-testid='native-checkbox-state'>
					{checked ? 'checked' : 'unchecked'}
				</output>
				<output data-testid='native-checkbox-events'>
					{eventCalls}
				</output>
				<output data-testid='native-checkbox-values'>
					{valueCalls}
				</output>
			</div>
		);
	},
};

export const CheckboxForcedChecked: Story = {
	render: () => (
		<Checkbox
			label='Принудительно включён'
			checked
			onChangeValue={() => undefined}
			data-testid='forced-checkbox'
		/>
	),
};

export const ModalScrollLock: Story = {
	render: function ModalScrollLockRender() {
		const [open, setOpen] = useState(false);

		return (
			<div>
				<div style={{height: 2500}} />
				<Button
					data-testid='open-modal'
					
					onClick={() => setOpen(true)}
				>
					Открыть модалку
				</Button>
				<Modal open={open} onOpenChange={setOpen}>
					<Modal.Header>
						<Title level={3}>
							Модалка со скроллом
						</Title>
					</Modal.Header>
					<Modal.Body>
						<Text>
							Контент модального окна
						</Text>
					</Modal.Body>
				</Modal>
			</div>
		);
	},
};

export const ItemNonInteractive: Story = {
	render: function ItemNonInteractiveRender() {
		const [clicks, setClicks] = useState(0);

		return (
			<div>
				<Item
					data-testid='non-interactive-item'
					title='Статичная строка'
					description='Без hover и клика'
					interactive={false}
					onClick={() => setClicks((n) => n + 1)}
				/>
				<output data-testid='item-clicks'>
					{clicks}
				</output>
			</div>
		);
	},
};
