import type {Meta} from '@storybook/react';
import React from 'react';
import {VisuallyHidden, VisuallyHiddenProps} from './VisuallyHidden';
import {IconCross} from '../../icons/icons/IconCross';
import {Text} from '../Text/Text';
import {componentParameters, story, Story} from '../../storybook/meta';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Flex} from '../Flex';

export default {
	title: 'altum/Utilities/VisuallyHidden',
	component: VisuallyHidden,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Контент скрыт визуально, но доступен скринридерам.',
	),
} satisfies Meta<typeof VisuallyHidden>;

export const Playground: Story<VisuallyHiddenProps> = {
	name: 'Playground',
	render: () => (
		<ButtonIcon
			tone='neutral'
			appearance='ghost'
			size='md'
			aria-label='Закрыть'
		>
			<IconCross size={18} />
			<VisuallyHidden>
				Закрыть диалог
			</VisuallyHidden>
		</ButtonIcon>
	),
	parameters: story('Скрытая подпись внутри icon-only кнопки для SR.'),
};

export const WithFormLabel: Story<VisuallyHiddenProps> = {
	name: 'Compositions: With form label',
	render: () => (
		<label style={{
			display: 'flex',
			alignItems: 'center',
			gap: 'var(--altum-g-space-2)'
		}}
		>
			<input type='checkbox' defaultChecked />
			<VisuallyHidden>
				Получать email-уведомления
			</VisuallyHidden>
			<span aria-hidden>
				🔔
			</span>
		</label>
	),
	parameters: story('Скрытая метка для checkbox с видимой иконкой.'),
};

export const Compositions: Story<VisuallyHiddenProps> = {
	name: 'Compositions: With icon control',
	render: () => (
		<Flex
			direction='column'
			gap='sm'
			style={{maxWidth: 360}}
		>
			<ButtonIcon
				aria-label='Закрыть'
				aria-describedby='visually-hidden-close-description'
				icon={<IconCross size={18} />}
			/>
			<VisuallyHidden
				as='span'
				id='visually-hidden-close-description'
			>
				Закрывает диалог без сохранения изменений
			</VisuallyHidden>
			<Text size='sm' color='muted'>
				Icon-only кнопка получает скрытое описание через aria-describedby.
			</Text>
		</Flex>
	),
	parameters: story('VisuallyHidden как доступное описание для ButtonIcon через aria-describedby.'),
};

export const Variants: Story<VisuallyHiddenProps> = {
	name: 'Variants: As element',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 360}}
		>
			<Flex
				align='center'
				gap='sm'
			>
				<Text
					size='sm'
					color='muted'
					style={{width: 80}}
				>
					as=&quot;span&quot;
				</Text>
				<ButtonIcon
					aria-label='Закрыть'
					icon={<IconCross size={18} />}
				>
					<VisuallyHidden as='span'>
						Закрыть диалог
					</VisuallyHidden>
				</ButtonIcon>
			</Flex>
			<Flex
				align='center'
				gap='sm'
			>
				<Text
					size='sm'
					color='muted'
					style={{width: 80}}
				>
					as=&quot;label&quot;
				</Text>
				<input
					id='visually-hidden-label'
					type='checkbox'
					defaultChecked
				/>
				<VisuallyHidden
					as='label'
					htmlFor='visually-hidden-label'
				>
					Получать email-уведомления
				</VisuallyHidden>
			</Flex>
			<Flex
				align='center'
				gap='sm'
			>
				<Text
					size='sm'
					color='muted'
					style={{width: 80}}
				>
					as=&quot;div&quot;
				</Text>
				<div>
					<span aria-hidden>
						🔔
					</span>
					<VisuallyHidden as='div' role='note'>
						Уведомления включены
					</VisuallyHidden>
				</div>
			</Flex>
		</Flex>
	),
	parameters: story('Корень `span` / `label` / `div` в разных a11y-контекстах.'),
};

export const EdgeCases: Story<VisuallyHiddenProps> = {
	name: 'Edge cases: Empty and long hidden text',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 320}}
		>
			<Flex
				align='center'
				gap='sm'
			>
				<span aria-hidden>
					🔔
				</span>
				<VisuallyHidden>
					Очень длинная скрытая подпись, которая не должна влиять на видимую геометрию
					строки и переносить соседние элементы.
				</VisuallyHidden>
				<Text size='sm'>
					Видимая подпись
				</Text>
			</Flex>
			<Flex
				align='center'
				gap='sm'
			>
				<span aria-hidden>
					🔔
				</span>
				<VisuallyHidden>
					{' '}
				</VisuallyHidden>
				<Text size='sm'>
					Пустой скрытый текст
				</Text>
			</Flex>
		</Flex>
	),
	parameters: story('Длинный и пустой скрытый контент не меняет видимый layout.'),
};
