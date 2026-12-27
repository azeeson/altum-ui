import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {ConfirmDialog, ConfirmDialogProps} from './ConfirmDialog';
import {Button} from '../Button/Button';
import {Text} from '../Text/Text';
import {Card} from '../Card/Card';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/ConfirmDialog',
	component: ConfirmDialog,
	tags: ['autodocs'],
	parameters: componentParameters('Диалог подтверждения для деструктивных и критичных действий.'),
	argTypes: {
		title: {
			control: 'text',
			description: 'Заголовок диалога'
		},
		message: {
			control: 'text',
			description: 'Текст сообщения'
		},
		tone: {
			control: {
				type: 'select',
				options: ['brand', 'danger']
			},
			description: 'Семантика подтверждения',
		},
		size: {
			control: {
				type: 'select',
				options: ['sm', 'md', 'lg']
			},
			description: 'Ширина диалога',
		},
		confirmLabel: {
			control: 'text',
			description: 'Текст кнопки подтверждения'
		},
		cancelLabel: {
			control: 'text',
			description: 'Текст кнопки отмены'
		},
		loading: {
			control: 'boolean',
		},
		onConfirm: {action: 'onConfirm'},
		onOpenChange: {action: 'onOpenChange'},
	},
} satisfies Meta<typeof ConfirmDialog>;

function DialogVariantExample({
	tone,
	size = 'md',
	label,
	title,
	message,
}: {
	tone: NonNullable<ConfirmDialogProps['tone']>;
	size?: NonNullable<ConfirmDialogProps['size']>;
	label: string;
	title: string;
	message: string;
}) {
	const [open, setOpen] = useState(false);
	return (
		<>
			<Button
				tone={tone === 'danger' ? 'danger' : 'brand'}
				appearance={tone === 'danger' ? 'solid' : 'soft'}
				onClick={() => setOpen(true)}
			>
				{label}
			</Button>
			<ConfirmDialog
				open={open}
				size={size}
				tone={tone}
				title={title}
				message={message}
				confirmLabel='Подтвердить'
				cancelLabel='Отмена'
				onConfirm={() => setOpen(false)}
				onOpenChange={setOpen}
			/>
		</>
	);
}

export const Playground: Story<ConfirmDialogProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [isOpen, setIsOpen] = useState(false);
		return (
			<>
				<Button
					tone='danger'
					onClick={() => setIsOpen(true)}
				>
					Удалить список
				</Button>
				<ConfirmDialog
					{...args}
					open={isOpen}
					title={args.title ?? 'Удалить список?'}
					message={args.message ?? 'Это действие нельзя отменить.'}
					confirmLabel={args.confirmLabel ?? 'Удалить'}
					cancelLabel={args.cancelLabel ?? 'Отмена'}
					tone={args.tone ?? 'danger'}
					onConfirm={() => setIsOpen(false)}
					onOpenChange={setIsOpen}
				/>
			</>
		);
	},
	args: {
		title: 'Удалить список?',
		message: 'Это действие нельзя отменить. Все задачи в списке будут удалены безвозвратно.',
		confirmLabel: 'Удалить',
		cancelLabel: 'Отмена',
		tone: 'danger',
		size: 'md',
		loading: false,
	},
	parameters: story('Используйте панель Controls для настройки. Начальный фокус — безопасная кнопка «Отмена».'),
};

export const UnsavedChanges: Story<ConfirmDialogProps> = {
	name: 'Compositions: Unsaved changes',
	render: function UnsavedChangesRender() {
		const [isOpen, setIsOpen] = useState(false);
		return (
			<>
				<Button
					tone='neutral'
					appearance='outline'
					onClick={() => setIsOpen(true)}
				>
					Уйти со страницы
				</Button>
				<ConfirmDialog
					open={isOpen}
					title='Несохранённые изменения'
					message='У вас есть несохранённые изменения. Точно уйти?'
					confirmLabel='Уйти'
					cancelLabel='Остаться'
					tone='brand'
					onConfirm={() => setIsOpen(false)}
					onOpenChange={setIsOpen}
				/>
			</>
		);
	},
	parameters: story('Диалог подтверждения при несохранённых изменениях.'),
};

export const Variants: Story<ConfirmDialogProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 720}}
		>
			<StorySection
				title='Тон'
				description='Тон меняет цвет подтверждающей кнопки и роль диалога.'
			>
				<ValueCases
					values={[
						{
							value: 'brand',
							description: 'Обычное подтверждение: основная кнопка действия.',
						},
						{
							value: 'danger',
							description: 'Опасное действие: красная кнопка подтверждения.',
						},
					]}
					render={(tone) => (
						<DialogVariantExample
							tone={tone}
							label={tone === 'danger' ? 'Удалить проект' : 'Продолжить'}
							title={tone === 'danger' ? 'Удалить проект?' : 'Продолжить?'}
							message={tone === 'danger'
								? 'Все данные будут удалены без возможности восстановления.'
								: 'Действие изменит настройки приложения.'}
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Размер диалога — ширина поверхности, общая для всех тонов.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Компактный диалог для короткого вопроса.',
						},
						{
							value: 'md',
							description: 'Стандартная ширина диалога по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Широкий диалог для подробного подтверждения.',
						},
					]}
					render={(size) => (
						<DialogVariantExample
							tone='danger'
							size={size}
							label={`Размер ${size}`}
							title={`Удалить проект (${size})?`}
							message='Поверхность меняет ширину, но сохраняет одинаковую структуру заголовка, текста и действий.'
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Оба тона подтверждения и все три размера диалога. Подписи объясняют, когда выбирать вариант.',
	),
};

export const Loading: Story<ConfirmDialogProps> = {
	name: 'Edge cases: Loading',
	render: () => (
		<ConfirmDialog
			open
			title='Удаление…'
			message='Идёт удаление списка. Не закрывайте вкладку.'
			confirmLabel='Удалить'
			cancelLabel='Отмена'
			tone='danger'
			loading
			onConfirm={() => undefined}
			onOpenChange={() => undefined}
		/>
	),
	parameters: story('`loading` блокирует кнопки и закрытие на время запроса.'),
};

export const SecondaryAction: Story<ConfirmDialogProps> = {
	name: 'Compositions: Secondary action',
	render: function SecondaryActionRender() {
		const [open, setOpen] = useState(true);
		return (
			<ConfirmDialog
				open={open}
				title={(
					<>
						Удалить файл «Отчёт.pdf»?
					</>
				)}
				message='Можно отправить в архив вместо безвозвратного удаления.'
				confirmLabel='Удалить'
				cancelLabel='Отмена'
				tone='danger'
				secondaryAction={{
					label: 'В архив',
					onClick: () => setOpen(false),
				}}
				onConfirm={() => setOpen(false)}
				onOpenChange={setOpen}
			/>
		);
	},
	parameters: story('Дополнительное действие слева в футере.'),
};

export const OverflowText: Story<ConfirmDialogProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<ConfirmDialog
			open
			title='Удалить очень длинный производственный регламент и все связанные черновики?'
			message='Это действие нельзя отменить. Будут удалены все версии документа, комментарии согласующих, вложения и история изменений за последние несколько лет. Экспортируйте архив, если данные ещё нужны.'
			confirmLabel='Удалить безвозвратно'
			cancelLabel='Оставить как есть'
			tone='danger'
			onConfirm={() => undefined}
			onOpenChange={() => undefined}
		/>
	),
	parameters: story('Длинный заголовок и сообщение в диалоге.'),
};

export const UsageExample: Story<ConfirmDialogProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [open, setOpen] = useState(false);
		const [deleted, setDeleted] = useState(false);

		return (
			<Card
				variant='outlined'
				style={{maxWidth: 360}}
			>
				<Card.Header>
					<Text weight='bold'>
						Список «Входящие»
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<Text size='sm'>
							{deleted ? 'Список удалён.' : '12 задач, последнее обновление — сегодня.'}
						</Text>
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							<Button
								tone='danger'
								disabled={deleted}
								onClick={() => setOpen(true)}
							>
								Удалить список
							</Button>
						</Flex>
					</Flex>
					<ConfirmDialog
						open={open}
						title='Удалить список?'
						message='Все задачи в списке будут удалены безвозвратно.'
						confirmLabel='Удалить'
						cancelLabel='Отмена'
						tone='danger'
						onConfirm={() => {
							setDeleted(true);
							setOpen(false);
						}}
						onOpenChange={setOpen}
					/>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Подтверждение удаления из карточки списка.'),
};

export const Interaction: Story<ConfirmDialogProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [open, setOpen] = useState(false);
		return (
			<>
				<Button
					tone='danger'
					onClick={() => setOpen(true)}
				>
					Удалить список
				</Button>
				<ConfirmDialog
					open={open}
					title='Удалить список?'
					message='Это действие нельзя отменить.'
					confirmLabel='Удалить'
					cancelLabel='Отмена'
					tone='danger'
					onConfirm={() => setOpen(false)}
					onOpenChange={setOpen}
				/>
			</>
		);
	},
	play: async ({canvasElement}) => {
		const trigger = canvasElement.querySelector('button');
		trigger?.click();
	},
	parameters: story('Play: открытие диалога с триггера.'),
};
