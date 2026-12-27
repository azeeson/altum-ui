import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Popconfirm} from './Popconfirm';
import type {PopconfirmProps} from './Popconfirm';
import {Button} from '../Button/Button';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/Popconfirm',
	component: Popconfirm,
	tags: ['autodocs'],
	parameters: componentParameters('Подтверждение действия в поповере: вопрос, отмена и подтверждение.'),
	argTypes: {
		title: {control: 'text'},
		description: {control: 'text'},
		confirmLabel: {control: 'text'},
		cancelLabel: {control: 'text'},
		tone: {
			control: {
				type: 'select',
				options: ['brand', 'danger'],
			},
		},
		side: {
			control: {
				type: 'select',
				options: [
					'top',
					'bottom',
					'left',
					'right'
				],
			},
		},
		align: {
			control: {
				type: 'select',
				options: ['start', 'center', 'end'],
			},
		},
		loading: {control: 'boolean'},
		disabled: {control: 'boolean'},
	},
} satisfies Meta<typeof Popconfirm>;

export const Playground: Story<PopconfirmProps> = {
	name: 'Playground',
	args: {
		title: 'Удалить файл?',
		description: 'Действие нельзя отменить.',
		tone: 'danger',
	},
	render: function PlaygroundRender(args) {
		const [result, setResult] = useState('idle');
		return (
			<div>
				<Popconfirm
					{...args}
					onConfirm={() => setResult('confirmed')}
					onCancel={() => setResult('cancelled')}
					trigger={(props, ref) => (
						<Button
							{...props}
							rootRef={ref}
							tone='danger'
						>
							Удалить
						</Button>
					)}
				/>
				<output
					data-testid='popconfirm-result'
					style={{
						display: 'block',
						marginTop: 16
					}}
				>
					{result}
				</output>
			</div>
		);
	},
	parameters: story('Поповер с заголовком, описанием и действиями «Отмена» / «Подтвердить».'),
};

export const Variants: Story<PopconfirmProps> = {
	name: 'Variants: Tones and disabled',
	render: () => (
		<Flex
			width='auto'
			gap='sm'
			align='center'
			wrap
		>
			<Popconfirm
				title='Сохранить изменения?'
				description='Поля формы будут обновлены.'
				tone='brand'
				confirmLabel='Сохранить'
				trigger={(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						size='sm'
					>
						Сохранить
					</Button>
				)}
			/>
			<Popconfirm
				title='Удалить файл?'
				description='Действие нельзя отменить.'
				tone='danger'
				confirmLabel='Удалить'
				trigger={(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						tone='danger'
						appearance='soft'
						size='sm'
					>
						Удалить
					</Button>
				)}
			/>
			<Popconfirm
				title='Недоступное действие'
				disabled
				trigger={(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						tone='neutral'
						appearance='outline'
						size='sm'
						disabled
					>
						Арендовать
					</Button>
				)}
			/>
		</Flex>
	),
	parameters: story('Тона `brand` / `danger` и отключённый триггер.'),
};

export const Compositions: Story<PopconfirmProps> = {
	name: 'Compositions: Delete action in a card',
	render: function CompositionsRender() {
		const [visible, setVisible] = useState(true);
		if (!visible) {
			return (
				<Button
					size='sm'
					tone='neutral'
					appearance='outline'
					onClick={() => setVisible(true)}
				>
					Вернуть файл
				</Button>
			);
		}
		return (
			<Card style={{maxWidth: 380}}>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<Flex direction='column' gap='xs'>
							<Text weight='bold'>
								Отчёт за март.pdf
							</Text>
							<Text size='sm' color='muted'>
								2,4 МБ · загружен сегодня
							</Text>
						</Flex>
						<Popconfirm
							title='Удалить файл?'
							description='Файл исчезнет из списка и из общего доступа.'
							tone='danger'
							confirmLabel='Удалить'
							onConfirm={() => setVisible(false)}
							trigger={(props, ref) => (
								<Button
									{...props}
									rootRef={ref}
									tone='danger'
									appearance='soft'
									size='sm'
								>
									Удалить файл
								</Button>
							)}
						/>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('`Popconfirm` в строке файла: удаление из карточки по подтверждению.'),
};

export const EdgeCases: Story<PopconfirmProps> = {
	name: 'Edge cases: Long question and side',
	render: () => (
		<Flex
			direction='column'
			gap='lg'
			style={{maxWidth: 320}}
		>
			<Popconfirm
				defaultOpen
				side='bottom'
				title='Удалить все черновики этого проекта без возможности восстановления?'
				description={
					'Затрагиваются 24 документа, включая вложения и историю версий. '
					+ 'Перед продолжением убедитесь, что нужные копии сохранены.'
				}
				tone='danger'
				confirmLabel='Удалить всё'
				cancelLabel='Оставить черновики'
				trigger={(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						size='sm'
						tone='danger'
						appearance='soft'
					>
						Удалить все черновики
					</Button>
				)}
			/>
			<Popconfirm
				title='Открыть доступ?'
				description='Ссылка станет доступна всем, у кого она есть.'
				disabled
				trigger={(props, ref) => (
					<Button
						{...props}
						rootRef={ref}
						size='sm'
						tone='neutral'
						appearance='outline'
						disabled
					>
						Открыть доступ
					</Button>
				)}
			/>
		</Flex>
	),
	parameters: story('Длинный вопрос с переносом, `side="bottom"` и недоступный триггер.'),
};
