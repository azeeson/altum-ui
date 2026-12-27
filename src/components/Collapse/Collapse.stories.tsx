import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {Collapse, type CollapseProps} from './Collapse';
import {Button} from '../Button/Button';
import {Card} from '../Card/Card';
import {Flex} from '../Flex';
import {Link} from '../Link/Link';
import {Text} from '../Text/Text';
import {componentParameters, story, Story} from '../../storybook/meta';
import {playClick} from '../../storybook/play';
import {StoryCase, StoryCases} from '../../storybook/showcase';

const LONG_TEXT = 'Дополнительные детали секции с очень длинным текстом, который проверяет перенос строк и переполнение блока: описание условий, ограничений и сопутствующих примечаний. '.repeat(3);

function Details() {
	return (
		<Flex direction='column' gap='sm'>
			<Text size='sm' color='secondary'>
				Заказы до 16:00 уезжают в тот же день. Самовывоз бесплатный.
			</Text>
			<Link href='#' size='sm'>
				Открыть настройки
			</Link>
		</Flex>
	);
}

function CardRevealDemo() {
	const [open, setOpen] = useState(false);
	const toggle = () => setOpen((value) => !value);

	return (
		<Card style={{maxWidth: 460}}>
			<Card.Header>
				Условия доставки
			</Card.Header>
			<Card.Body>
				<Flex
					direction='column'
					align='start'
					gap='sm'
				>
					<Text size='sm'>
						Доставка по городу — 1–2 рабочих дня.
					</Text>
					<Button
						tone='neutral'
						appearance='ghost'
						size='sm'
						aria-expanded={open}
						onClick={toggle}
					>
						{open ? 'Свернуть' : 'Подробнее'}
					</Button>
					<Collapse open={open}>
						<Details />
					</Collapse>
				</Flex>
			</Card.Body>
		</Card>
	);
}

export default {
	title: 'altum/Components/Collapse',
	component: Collapse,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Управляемое раскрытие содержимого по высоте через `open`, без собственного триггера.',
	),
	argTypes: {
		open: {
			control: 'boolean',
			description: 'Состояние раскрытия',
		},
		children: {
			control: 'text',
			description: 'Содержимое блока',
		},
	},
} satisfies Meta<typeof Collapse>;

export const Playground: Story<CollapseProps> = {
	name: 'Playground',
	args: {
		open: true,
		children: 'Плавно раскрывающийся текст под спойлером.',
	},
	render: (args) => (
		<div style={{maxWidth: 420}}>
			<Collapse {...args} />
		</div>
	),
	parameters: story('Controls: `open`, текст содержимого.'),
};

export const States: Story<CollapseProps> = {
	name: 'Variants: States',
	render: () => (
		<StoryCases columns={2}>
			<StoryCase
				title='open={false}'
				description='Контент в DOM, но свёрнут, исключён из Tab и скрыт от скринридеров.'
			>
				<Collapse open={false}>
					<Text size='sm'>
						Этот текст недоступен в свёрнутом состоянии.
					</Text>
				</Collapse>
			</StoryCase>
			<StoryCase
				title='open={true}'
				description='Содержимое занимает фактическую высоту и доступно для фокуса и чтения.'
			>
				<Collapse open>
					<Text size='sm'>
						Контент виден сразу при `open`.
					</Text>
				</Collapse>
			</StoryCase>
		</StoryCases>
	),
	parameters: story('Свёрнутое и раскрытое состояния.'),
};

export const CardReveal: Story<CollapseProps> = {
	name: 'Compositions: Card reveal',
	render: () => <CardRevealDemo />,
	parameters: story('Card + Button + Collapse: кнопка снаружи управляет `open` и `aria-expanded`.'),
};

export const LongContent: Story<CollapseProps> = {
	name: 'Edge cases: Long content',
	render: () => (
		<div style={{maxWidth: 320}}>
			<Collapse open>
				<Flex direction='column' gap='sm'>
					<Text size='sm'>
						{LONG_TEXT}
					</Text>
					<Text size='xs' color='muted'>
						Узкий контейнер не должен создавать горизонтальный overflow.
					</Text>
				</Flex>
			</Collapse>
		</div>
	),
	parameters: story('Длинный текст внутри раскрытого блока в узком контейнере.'),
};

export const Interaction: Story<CollapseProps> = {
	name: 'Interaction',
	render: () => <CardRevealDemo />,
	play: async ({canvasElement}) => {
		await playClick(canvasElement, 'button');
	},
	parameters: story('Play: клик по кнопке раскрывает блок.'),
};
