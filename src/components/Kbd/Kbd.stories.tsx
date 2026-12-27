import type {Meta} from '@storybook/react';
import React from 'react';
import {Kbd, KbdGroup, KbdProps} from './Kbd';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/Kbd',
	component: Kbd,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Отображение клавиш и сочетаний клавиатуры. Группировка — KbdGroup.',
	),
	argTypes: {
		children: {
			control: 'text',
			description: 'Текст клавиши',
		},
		symbol: {
			control: 'boolean',
			description: 'Оптический центр для стрелок и символов',
		},
	},
} satisfies Meta<typeof Kbd>;

export const Playground: Story<KbdProps> = {
	name: 'Playground',
	args: {
		children: '⌘',
		symbol: false,
	},
	render: function PlaygroundRender(args) {
		return (
			<Flex direction='column' gap='md'>
				<Kbd {...args} />
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: 'var(--altum-g-space-4)',
					}}
				>
					<KbdGroup>
						<Kbd>
							⌘
						</Kbd>
						<Kbd>
							⇧
						</Kbd>
						<Kbd>
							⌥
						</Kbd>
						<Kbd>
							⌃
						</Kbd>
					</KbdGroup>
					<KbdGroup>
						<Kbd>
							Ctrl
						</Kbd>
						<span aria-hidden>
							+
						</span>
						<Kbd>
							B
						</Kbd>
					</KbdGroup>
				</div>
			</Flex>
		);
	},
	parameters: story('Controls для одной клавиши; ниже — модификаторы и Ctrl + B.'),
};

export const WithCommonShortcuts: Story<KbdProps> = {
	name: 'Variants: With common shortcuts',
	render: () => (
		<Flex direction='column' gap='sm'>
			<KbdGroup>
				<Kbd>
					⌘
				</Kbd>
				<Kbd>
					K
				</Kbd>
				<span aria-hidden>
					— палитра команд
				</span>
			</KbdGroup>
			<KbdGroup>
				<Kbd>
					⌘
				</Kbd>
				<Kbd>
					⇧
				</Kbd>
				<Kbd>
					P
				</Kbd>
				<span aria-hidden>
					— печать
				</span>
			</KbdGroup>
			<Kbd>
				Esc
			</Kbd>
		</Flex>
	),
	parameters: story('Типичные сочетания в подсказках интерфейса.'),
};

/** Стрелки делят базовую линию с буквенными клавишами. */
export const ArrowKeys: Story<KbdProps> = {
	name: 'Variants: Arrow keys',
	render: () => (
		<Flex direction='column' gap='sm'>
			<KbdGroup>
				<Kbd symbol>
					↑
				</Kbd>
				<Kbd symbol>
					↓
				</Kbd>
				<Kbd symbol>
					←
				</Kbd>
				<Kbd symbol>
					→
				</Kbd>
			</KbdGroup>
			<KbdGroup>
				<Kbd>
					W
				</Kbd>
				<Kbd>
					A
				</Kbd>
				<Kbd>
					S
				</Kbd>
				<Kbd>
					D
				</Kbd>
				<span aria-hidden>
					—
				</span>
				<Kbd symbol>
					↑
				</Kbd>
				<Kbd symbol>
					↓
				</Kbd>
			</KbdGroup>
		</Flex>
	),
	parameters: story('Стрелки с `.kbdSymbol` рядом с буквенными клавишами.'),
};

export const OverflowText: Story<KbdProps> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<Kbd>
			PageDown
		</Kbd>
	),
	parameters: story('Длинная подпись клавиши без аббревиатуры.'),
};

export const UsageExample: Story<KbdProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Card
			variant='outlined'
			style={{maxWidth: 360}}
		>
			<Card.Header>
				<Text weight='bold'>
					Навигация
				</Text>
			</Card.Header>
			<Card.Body>
				<Flex direction='column' gap='sm'>
					<Flex
						width='auto'
						gap='sm'
						align='center'
						justify='between'
					>
						<Text size='sm'>
							Палитра команд
						</Text>
						<KbdGroup>
							<Kbd>
								⌘
							</Kbd>
							<Kbd>
								K
							</Kbd>
						</KbdGroup>
					</Flex>
					<Flex
						width='auto'
						gap='sm'
						align='center'
						justify='between'
					>
						<Text size='sm'>
							Закрыть
						</Text>
						<Kbd>
							Esc
						</Kbd>
					</Flex>
				</Flex>
			</Card.Body>
		</Card>
	),
	parameters: story('Kbd в карточке горячих клавиш.'),
};
