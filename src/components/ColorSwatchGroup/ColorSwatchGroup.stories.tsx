import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {ColorSwatchGroup, ColorSwatchGroupProps} from './ColorSwatchGroup';
import {Text} from '../Text/Text';
import {Card} from '../Card/Card';
import {Button} from '../Button/Button';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

const LIST_COLORS = [
	'#ef4444',
	'#f97316',
	'#eab308',
	'#22c55e',
	'#3b82f6',
	'#8b5cf6',
	'#ec4899'
];

const CHECKMARK_COLORS = [
	'#fff',
	'#0f172a',
	'rgb(34 197 94)',
	'rgba(0 0 0 / 0.5)',
	'hsl(210 40% 96%)',
	'rebeccapurple',
	'var(--altum-color-status-info)',
	'color-mix(in oklch, var(--altum-color-status-success) 70%, var(--altum-color-surface))'
];

export default {
	title: 'altum/Components/ColorSwatchGroup',
	component: ColorSwatchGroup,
	tags: ['autodocs'],
	parameters: componentParameters('Группа цветовых образцов для выбора одного цвета из палитры.'),
	argTypes: {
		label: {
			control: 'text',
			description: 'Метка группы'
		},
		size: {
			control: {
				type: 'select',
				options: ['sm', 'md', 'lg']
			},
			description: 'Размер образцов',
		},
		showCheckmark: {
			control: 'boolean',
			description: 'Галочка на выбранном образце',
		},
		disabled: {
			control: 'boolean',
		},
		readOnly: {
			control: 'boolean',
		},
		onChangeValue: {
			action: 'change',
		},
	},
} satisfies Meta<typeof ColorSwatchGroup>;

export const Playground: Story<ColorSwatchGroupProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [color, setColor] = useState(LIST_COLORS[4]);
		return (
			<ColorSwatchGroup
				{...args}
				colors={LIST_COLORS}
				value={color}
				onChangeValue={(next) => {
					setColor(next);
					args.onChangeValue?.(next);
				}}
			/>
		);
	},
	args: {
		label: 'Цвет списка',
		size: 'md',
		showCheckmark: true,
		disabled: false,
		readOnly: false,
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Sizes: Story<ColorSwatchGroupProps> = {
	name: 'Variants: Sizes',
	render: function SizesRender() {
		const [smColor, setSmColor] = useState(LIST_COLORS[2]);
		const [mdColor, setMdColor] = useState(LIST_COLORS[4]);
		const [lgColor, setLgColor] = useState(LIST_COLORS[5]);

		return (
			<Flex direction='column' gap='md'>
				<ColorSwatchGroup
					label='sm'
					colors={LIST_COLORS}
					value={smColor}
					onChangeValue={setSmColor}
					size='sm'
				/>
				<ColorSwatchGroup
					label='md (по умолчанию)'
					colors={LIST_COLORS}
					value={mdColor}
					onChangeValue={setMdColor}
					size='md'
				/>
				<ColorSwatchGroup
					label='lg'
					colors={LIST_COLORS}
					value={lgColor}
					onChangeValue={setLgColor}
					size='lg'
				/>
			</Flex>
		);
	},
	parameters: story('Диаметры `sm`, `md` и `lg` — 24, 32 и 40px. Независимая hit-зона каждой кнопки — 44×44px; зазор 8px исключает пересечение соседних зон.'),
};

export const Checkmarks: Story<ColorSwatchGroupProps> = {
	name: 'Variants: Checkmarks',
	render: function CheckmarksRender() {
		const [lightColor, setLightColor] = useState(CHECKMARK_COLORS[0]);
		const [darkColor, setDarkColor] = useState(CHECKMARK_COLORS[1]);
		return (
			<Flex direction='column' gap='md'>
				<ColorSwatchGroup
					label='Тёмная галочка на светлом образце'
					colors={CHECKMARK_COLORS}
					value={lightColor}
					onChangeValue={setLightColor}
				/>
				<ColorSwatchGroup
					label='Светлая галочка на тёмном образце'
					colors={CHECKMARK_COLORS}
					value={darkColor}
					onChangeValue={setDarkColor}
				/>
			</Flex>
		);
	},
	parameters: story('Две группы показывают автоматический контраст для hex/rgb/rgba, named/hsl, CSS variables и color-mix. Alpha композитится с фактическим фоном светлой или тёмной темы, а не всегда с белым.'),
};

export const CheckmarkHidden: Story<ColorSwatchGroupProps> = {
	name: 'Variants: Checkmark hidden',
	render: function CheckmarkHiddenRender() {
		const [color, setColor] = useState(LIST_COLORS[4]);
		return (
			<ColorSwatchGroup
				label='Выбор без галочки'
				colors={LIST_COLORS}
				value={color}
				onChangeValue={setColor}
				showCheckmark={false}
			/>
		);
	},
	parameters: story('`showCheckmark={false}` отключает встроенный cue; выбранный swatch остаётся различим по внешнему кольцу и `aria-checked`.'),
};

export const States: Story<ColorSwatchGroupProps> = {
	name: 'Variants: States',
	render: () => (
		<Flex direction='column' gap='md'>
			<ColorSwatchGroup
				label='disabled'
				colors={LIST_COLORS}
				value={LIST_COLORS[4]}
				onChangeValue={() => {}}
				disabled
			/>
			<ColorSwatchGroup
				label='readOnly'
				colors={LIST_COLORS}
				value={LIST_COLORS[1]}
				onChangeValue={() => {}}
				readOnly
			/>
		</Flex>
	),
	parameters: story('Выбранные `disabled` и `readOnly` swatches сохраняют галочку и кольцо; обычное взаимодействие и roving focus заблокированы.'),
};

export const Empty: Story<ColorSwatchGroupProps> = {
	name: 'Edge cases: Empty',
	render: () => (
		<ColorSwatchGroup
			label='Пустая палитра'
			colors={[]}
			onChangeValue={() => {}}
		/>
	),
	parameters: story('Пустой массив `colors`.'),
};

export const Unselected: Story<ColorSwatchGroupProps> = {
	name: 'Variants: Unselected',
	render: function UnselectedRender() {
		const [color, setColor] = useState<string>();
		return (
			<ColorSwatchGroup
				label='Палитра без начального выбора'
				colors={LIST_COLORS}
				value={color}
				onChangeValue={setColor}
			/>
		);
	},
	parameters: story('До выбора ни один swatch не получает selected, но первый enabled swatch остаётся Tab-входом в группу. После выбора roving tabindex переходит к selected.'),
};

export const Interaction: Story<ColorSwatchGroupProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [color, setColor] = useState(LIST_COLORS[0]);
		return (
			<Flex direction='column' gap='sm'>
				<ColorSwatchGroup
					label='Палитра'
					colors={LIST_COLORS}
					value={color}
					onChangeValue={setColor}
				/>
				<Text size='sm' color='muted'>
					{color}
				</Text>
			</Flex>
		);
	},
	play: async ({canvasElement}) => {
		const swatch = canvasElement.querySelector(`[aria-label="${LIST_COLORS[4]}"]`) as HTMLButtonElement | null;
		swatch?.focus();
		swatch?.click();
	},
	parameters: story('Play выбирает синий образец.'),
};

export const UsageExample: Story<ColorSwatchGroupProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [color, setColor] = useState(LIST_COLORS[4]);
		return (
			<Card
				style={{maxWidth: 360}}
			>
				<Card.Header>
					<Text weight='bold'>
						Цвет метки
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<ColorSwatchGroup
							colors={LIST_COLORS}
							value={color}
							onChangeValue={setColor}
							size='sm'
						/>
						<Button
							size='sm'
							tone='neutral'
							appearance='outline'
							onClick={() => setColor(LIST_COLORS[4])}
						>
							Сбросить
						</Button>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Выбор цвета метки в карточке настроек.'),
};
