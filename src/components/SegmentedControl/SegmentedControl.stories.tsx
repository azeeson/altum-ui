import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {SegmentedControl, SegmentedControlProps} from './SegmentedControl';
import {Text} from '../Text/Text';
import {TextField} from '../TextField/TextField';
import {Card} from '../Card/Card';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const OPTIONS = [
	{
		label: 'Панель 1',
		value: 'one'
	},
	{
		label: 'Панель 2',
		value: 'two'
	},
];

const MULTI_LINE_OPTIONS = [
	{
		label: 'День месяца',
		value: 'day'
	},
	{
		label: 'N-й день недели',
		value: 'nth'
	},
	{
		label: 'Последний день',
		value: 'last'
	},
	{
		label: 'Последний будний',
		value: 'weekday'
	},
];

function SegmentedVariantExample({
	options = OPTIONS,
	...props
}: Omit<SegmentedControlProps, 'options' | 'value' | 'onChangeValue'> & {
	options?: Array<{
		label: string;
		value: string
	}>;
}) {
	const [value, setValue] = useState('one');
	return (
		<SegmentedControl
			{...props}
			options={options}
			value={value}
			onChangeValue={setValue}
		/>
	);
}

export default {
	title: 'altum/Components/SegmentedControl',
	component: SegmentedControl,
	tags: ['autodocs'],
	parameters: componentParameters('Переключатель одного значения с нативными сегментами и клавиатурной навигацией.'),
	argTypes: {
		size: {
			control: {
				type: 'select',
				options: ['sm', 'md', 'lg']
			},
			description: 'Размер переключателя',
		},
		variant: {
			control: {
				type: 'select',
				options: ['secondary', 'primary', 'tinted']
			},
			description: 'secondary — нейтральный бегунок без тени; primary — brand; tinted — стальной трек',
		},
		itemFit: {
			control: {
				type: 'select',
				options: ['equal', 'content']
			},
			description: 'equal — равная ширина; content — по контенту, суммарно на всю ширину',
		},
		disabled: {
			control: 'boolean',
		},
		readOnly: {
			control: 'boolean',
		},
		orientation: {
			control: {
				type: 'select',
				options: ['horizontal', 'vertical'],
			},
			description: 'Ряд или колонка',
		},
		onChangeValue: {
			action: 'change',
		},
	},
} satisfies Meta<typeof SegmentedControl>;

export const Playground: Story<SegmentedControlProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [value, setValue] = useState('one');
		return (
			<SegmentedControl
				{...args}
				options={OPTIONS}
				value={value}
				onChangeValue={setValue}
			/>
		);
	},
	args: {
		size: 'md',
		variant: 'secondary',
		itemFit: 'equal',
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const HeightsVsTextField: Story<SegmentedControlProps> = {
	name: 'Compositions: Heights vs TextField',
	render: function HeightsVsTextFieldRender() {
		const [md, setMd] = useState('day');
		const [lg, setLg] = useState('day');

		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 720}}
			>
				{(
					['sm', 'md', 'lg',] as const
				).map((size) => (
					<div key={size}>
						<Text size='sm' color='secondary'>
							{size}
						</Text>
						<Flex
							width='auto'
							gap='sm'
							align='center'
						>
							<TextField
								label={`Field ${size}`}
								size={size}
								width='md'
								defaultValue='1'
							/>
							<div style={{
								flex: 1,
								minWidth: 0
							}}
							>
								<SegmentedControl
									options={OPTIONS}
									value='one'
									onChangeValue={() => {}}
									size={size}
									variant='secondary'
								/>
							</div>
						</Flex>
					</div>
				))}
				<div>
					<Text size='sm' color='secondary'>
						md — 1–2 строки (высота не растёт)
					</Text>
					<SegmentedControl
						options={MULTI_LINE_OPTIONS}
						value={md}
						onChangeValue={setMd}
						size='md'
						variant='secondary'
					/>
				</div>
				<div>
					<Text size='sm' color='secondary'>
						lg — 1–2 строки (высота не растёт)
					</Text>
					<SegmentedControl
						options={MULTI_LINE_OPTIONS}
						value={lg}
						onChangeValue={setLg}
						size='lg'
						variant='secondary'
					/>
				</div>
			</Flex>
		);
	},
	parameters: story('Высота = chrome TextField; md/lg с длинными лейблами не раздвигаются.'),
};

export const AllVariants: Story<SegmentedControlProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 720}}
		>
			<StorySection
				title='Вариант'
				description='Вариант задаёт контраст трека и выбранного сегмента.'
			>
				<ValueCases
					values={[
						{
							value: 'secondary',
							description: 'Нейтральный трек и светлый выбранный сегмент — значение по умолчанию.',
						},
						{
							value: 'primary',
							description: 'Brand-подложка выбранного сегмента для основного переключателя.',
						},
						{
							value: 'tinted',
							description: 'Стальной трек и тонированный выбранный сегмент.',
						},
					]}
					render={(variant) => (
						<SegmentedVariantExample variant={variant} />
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Размер меняет высоту контрола и совпадает с соседними кнопками и полями.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Компактный переключатель для плотных панелей.',
						},
						{
							value: 'md',
							description: 'Стандартный размер по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупный переключатель для основных форм.',
						},
					]}
					render={(size) => (
						<SegmentedVariantExample size={size} />
					)}
				/>
			</StorySection>
			<StorySection
				title='Ориентация'
				description='Горизонтальный ряд — тулбар; вертикальная колонка — список разделов.'
			>
				<ValueCases
					values={[
						{
							value: 'horizontal',
							description: 'Сегменты в ряд.',
						},
						{
							value: 'vertical',
							description: 'Сегменты в колонку.',
						},
					]}
					render={(orientation) => (
						<SegmentedVariantExample orientation={orientation} />
					)}
				/>
			</StorySection>
			<StorySection
				title='Ширина элементов'
				description='`itemFit` распределяет ширину сегментов внутри трека.'
			>
				<ValueCases
					values={[
						{
							value: 'equal',
							description: 'Все сегменты одинаковой ширины.',
						},
						{
							value: 'content',
							description: 'Ширина сегмента по его подписи.',
						},
					]}
					render={(itemFit) => (
						<SegmentedVariantExample itemFit={itemFit} />
					)}
				/>
			</StorySection>
			<StorySection
				title='Ширина контрола'
				description='Контрол может занимать ширину контента или растягиваться на родителя.'
			>
				<ValueCases
					values={[
						{
							value: 'auto',
							description: 'Ширина по содержимому — по умолчанию.',
						},
						{
							value: 'full',
							description: 'Контрол растягивается на доступную ширину.',
						},
					]}
					render={(width) => (
						<SegmentedVariantExample width={width} />
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все варианты, размеры, ориентации, `itemFit` и ширины SegmentedControl.',
	),
};

const CONTENT_FIT_OPTIONS = [
	{
		label: '1-й',
		value: '1'
	},
	{
		label: '2-й',
		value: '2'
	},
	{
		label: '3-й',
		value: '3'
	},
	{
		label: '4-й',
		value: '4'
	},
	{
		label: '5-й',
		value: '5'
	},
	{
		label: 'Последний',
		value: 'last'
	},
];

export const ItemFitContent: Story<SegmentedControlProps> = {
	name: 'Variants: Item fit content',
	render: function ItemFitContentRender() {
		const [equal, setEqual] = useState('5');
		const [content, setContent] = useState('5');

		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 560}}
			>
				<div style={{
					width: '100%',
					maxWidth: '100%',
					minWidth: 0
				}}
				>
					<div style={{marginBottom: '6px'}}>
						<Text size='sm' color='secondary'>
							itemFit=&quot;equal&quot; (по умолчанию)
						</Text>
					</div>
					<SegmentedControl
						options={CONTENT_FIT_OPTIONS}
						width='full'
						value={equal}
						onChangeValue={setEqual}
						variant='secondary'
						itemFit='equal'
					/>
				</div>
				<div style={{
					width: '100%',
					maxWidth: '100%',
					minWidth: 0
				}}
				>
					<div style={{marginBottom: '6px'}}>
						<Text size='sm' color='secondary'>
							itemFit=&quot;content&quot; — ширина от подписи, трек на 100%
						</Text>
					</div>
					<SegmentedControl
						options={CONTENT_FIT_OPTIONS}
						width='full'
						value={content}
						onChangeValue={setContent}
						variant='secondary'
						itemFit='content'
					/>
				</div>
			</Flex>
		);
	},
	parameters: story('Сравнение равных сегментов и ширины по контенту.'),
};

export const Disabled: Story<SegmentedControlProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<SegmentedControl
			options={OPTIONS}
			value='one'
			onChangeValue={() => {}}
			disabled
		/>
	),
	parameters: story('`disabled` блокирует смену сегмента.'),
};

export const Interaction: Story<SegmentedControlProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [value, setValue] = useState('one');
		return (
			<Flex direction='column' gap='sm'>
				<SegmentedControl
					options={OPTIONS}
					value={value}
					onChangeValue={setValue}
				/>
				<Text size='sm' color='muted'>
					{value}
				</Text>
			</Flex>
		);
	},
	play: async ({canvasElement}) => {
		const two = Array.from(canvasElement.querySelectorAll('button'))
			.find((button) => button.textContent?.includes('Панель 2'));
		two?.click();
		two?.focus();
	},
	parameters: story('Play выбирает «Панель 2».'),
};

export const UsageExample: Story<SegmentedControlProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [period, setPeriod] = useState('week');
		return (
			<Card
				style={{maxWidth: 420}}
			>
				<Card.Header>
					<Text weight='bold'>
						Аналитика
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<SegmentedControl
							options={[
								{
									label: 'День',
									value: 'day'
								},
								{
									label: 'Неделя',
									value: 'week'
								},
								{
									label: 'Месяц',
									value: 'month'
								},
							]}
							value={period}
							onChangeValue={setPeriod}
							size='sm'
							variant='secondary'
						/>
						<Text size='sm'>
							Сводка за
							{' '}
							{period === 'day' ? 'день' : period === 'week' ? 'неделю' : 'месяц'}
							.
						</Text>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Сегменты периода в карточке аналитики.'),
};

export const Vertical: Story<SegmentedControlProps> = {
	name: 'Variants: Vertical',
	render: function VerticalRender() {
		const [value, setValue] = useState('one');
		return (
			<div style={{width: 180}}>
				<SegmentedControl
					orientation='vertical'
					options={OPTIONS}
					value={value}
					onChangeValue={setValue}
				/>
			</div>
		);
	},
	parameters: story('Вертикальный трек.'),
};

export const Multiple: Story<SegmentedControlProps<string, true>> = {
	name: 'Variants: Multiple',
	render: function MultipleRender() {
		const [value, setValue] = useState<string[]>(['one']);
		return (
			<SegmentedControl
				multiple
				options={OPTIONS}
				value={value}
				onChangeValue={setValue}
				aria-label='Панели'
			/>
		);
	},
	parameters: story('`multiple`: пункты — независимые checkbox, `value` и `onChangeValue` работают с массивом.'),
};
