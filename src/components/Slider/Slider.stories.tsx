import type {Meta} from '@storybook/react';
import type {ComponentType} from 'react';
import React, {useState} from 'react';
import {Slider, type RangeValue} from './Slider';
import {Text} from '../Text/Text';
import {Card} from '../Card/Card';
import {Button} from '../Button/Button';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

type SliderStoryProps = {
	min?: number;
	max?: number;
	step?: number;
	disabled?: boolean;
	readOnly?: boolean;
	showValues?: boolean;
	value?: number;
	defaultValue?: number;
	onChangeValue?: (value: number) => void;
};

export default {
	title: 'altum/Components/Slider',
	component: Slider as unknown as ComponentType<SliderStoryProps>,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Ползунок: одно значение или диапазон «от–до» (два thumb).',
	),
	argTypes: {
		min: {
			control: 'number',
			description: 'Минимум',
		},
		max: {
			control: 'number',
			description: 'Максимум',
		},
		step: {
			control: 'number',
			description: 'Шаг',
		},
		disabled: {
			control: 'boolean',
		},
		readOnly: {
			control: 'boolean',
		},
		showValues: {
			control: 'boolean',
			description: 'Подписи над ползунками',
		},
		onChangeValue: {
			action: 'change',
		},
	},
} satisfies Meta<SliderStoryProps>;

export const Playground: Story<SliderStoryProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [val, setVal] = useState(35);
		return (
			<div style={{maxWidth: 300}}>
				<Slider
					min={0}
					max={100}
					step={1}
					{...args}
					value={val}
					onChangeValue={setVal}
				/>
			</div>
		);
	},
	args: {
		showValues: true,
		disabled: false,
		readOnly: false,
	},
	parameters: story('Одиночный ползунок. Controls: min/max/step, disabled, readOnly.'),
};

export const Uncontrolled: Story<SliderStoryProps> = {
	name: 'Variants: Uncontrolled',
	render: function UncontrolledRender() {
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 300}}
			>
				<Slider defaultValue={35} aria-label='Громкость' />
				<Slider defaultValue={[20, 80]} aria-label='Диапазон' />
			</Flex>
		);
	},
	parameters: story('Неконтролируемые одиночный и range-ползунки с `defaultValue`.'),
};

export const Range: Story<SliderStoryProps> = {
	name: 'Variants: Range',
	render: function RangeRender() {
		const [range, setRange] = useState<RangeValue>([200, 800]);

		return (
			<Flex
				direction='column'
				gap='sm'
				style={{maxWidth: 400}}
			>
				<Slider
					value={range}
					onChangeValue={setRange}
					min={0}
					max={1000}
					step={10}
				/>
				<Text size='sm'>
					От
					{' '}
					{range[0]}
					{' '}
					до
					{' '}
					{range[1]}
					{' '}
					₽
				</Text>
			</Flex>
		);
	},
	parameters: story('Диапазон цен (`value: [from, to]`).'),
};

export const RangeWithoutValues: Story<SliderStoryProps> = {
	name: 'Variants: Range without values',
	render: function WithoutValuesRender() {
		const [range, setRange] = useState<RangeValue>([20, 80]);

		return (
			<div style={{maxWidth: 400}}>
				<Slider
					value={range}
					onChangeValue={setRange}
					showValues={false}
				/>
			</div>
		);
	},
	parameters: story('Диапазон без тултипов (`showValues={false}`).'),
};

export const States: Story<SliderStoryProps> = {
	name: 'Variants: States',
	render: function StatesRender() {
		const [val, setVal] = useState(60);
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 300}}
			>
				<Flex direction='column' gap='xs'>
					<Text size='xs' color='muted'>
						disabled
					</Text>
					<Slider
						value={val}
						onChangeValue={setVal}
						disabled
					/>
				</Flex>
				<Flex direction='column' gap='xs'>
					<Text size='xs' color='muted'>
						readOnly
					</Text>
					<Slider
						value={35}
						onChangeValue={() => {}}
						readOnly
					/>
				</Flex>
				<Flex direction='column' gap='xs'>
					<Text size='xs' color='muted'>
						range + disabled
					</Text>
					<Slider
						value={[30, 70]}
						onChangeValue={() => {}}
						disabled
					/>
				</Flex>
			</Flex>
		);
	},
	parameters: story('`disabled` и `readOnly` — без интерактива.'),
};

export const Interaction: Story<SliderStoryProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [val, setVal] = useState(40);
		return (
			<div style={{maxWidth: 300}}>
				<Slider
					value={val}
					onChangeValue={setVal}
					aria-label='Громкость'
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		const thumb = canvasElement.querySelector<HTMLInputElement>('input[type="range"]');
		if (!thumb) return;
		thumb.focus();
		thumb.stepUp();
		thumb.dispatchEvent(new Event('input', {bubbles: true}));
		thumb.dispatchEvent(new Event('change', {bubbles: true}));
	},
	parameters: story('Play фокусирует thumb и увеличивает значение на шаг.'),
};

export const UsageExample: Story<SliderStoryProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [price, setPrice] = useState<RangeValue>([1500, 7800]);
		return (
			<Card
				style={{maxWidth: 400}}
			>
				<Card.Header>
					<Text weight='bold'>
						Фильтр по цене
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<Slider
							value={price}
							onChangeValue={setPrice}
							min={0}
							max={10000}
							step={100}
						/>
						<Flex
							align='center'
							width='auto'
							gap='sm'
						>
							<Text size='sm'>
								{price[0]}
								{' '}
								—
								{' '}
								{price[1]}
								{' '}
								₽
							</Text>
							<Button
								size='sm'
								tone='neutral'
								appearance='outline'
								onClick={() => setPrice([0, 10000])}
							>
								Сбросить
							</Button>
						</Flex>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Диапазон цен в карточке фильтра с кнопкой сброса.'),
};

export const EdgeCases: Story<SliderStoryProps> = {
	name: 'Edge cases: Min, max and full range',
	render: () => (
		<Flex
			direction='column'
			gap='lg'
			style={{maxWidth: 320}}
		>
			<Flex direction='column' gap='xs'>
				<Text size='xs' color='muted'>
					Значение на минимуме
				</Text>
				<Slider
					min={0}
					max={100}
					value={0}
					onChangeValue={() => {}}
					aria-label='Минимум'
				/>
			</Flex>
			<Flex direction='column' gap='xs'>
				<Text size='xs' color='muted'>
					Значение на максимуме
				</Text>
				<Slider
					min={0}
					max={100}
					value={100}
					onChangeValue={() => {}}
					aria-label='Максимум'
				/>
			</Flex>
			<Flex direction='column' gap='xs'>
				<Text size='xs' color='muted'>
					Диапазон на всю шкалу
				</Text>
				<Slider
					min={0}
					max={100}
					value={[0, 100]}
					onChangeValue={() => {}}
					aria-label='Полный диапазон'
				/>
			</Flex>
		</Flex>
	),
	parameters: story('Граничные значения одиночного ползунка и диапазона.'),
};
