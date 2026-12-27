import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {TextField, TextFieldProps} from './TextField';
import {FieldBaseButton, FieldBaseIcon} from './TextField';
import {IconUser} from '../../icons/icons/IconUser';
import {IconCamera} from '../../icons/icons/IconCamera';
import {IconPencil} from '../../icons/icons/IconPencil';
import {IconClock} from '../../icons/icons/IconClock';
import {Button} from '../Button/Button';
import {Fieldset} from '../Fieldset/Fieldset';
import {
	componentParameters,
	fieldArgTypes,
	STORY_OVERFLOW_LABEL,
	STORY_OVERFLOW_VALUE,
	story,
	Story,
} from '../../storybook/meta';
import {playFocus, playType} from '../../storybook/play';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/FormField/TextField',
	component: TextField,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Однострочное текстовое поле с меткой, иконками, очисткой, ошибками и размерами.',
	),
	args: {
		label: 'Электронная почта',
		size: 'md',
		width: 'md',
	},
	argTypes: fieldArgTypes,
} satisfies Meta<typeof TextField>;

export const Playground: Story<TextFieldProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [val, setVal] = useState('');
		return (
			<TextField
				{...args}
				value={val}
				onChange={(e) => {
					args.onChange?.(e);
					setVal(e.target.value);
				}}
				onClear={args.onClear ? () => setVal('') : undefined}
				id='story-text-playground'
			/>
		);
	},
	args: {
		label: 'Электронная почта',
		width: 'md',
		onClear: () => undefined,
	},
	parameters: story('Используйте панель Controls для настройки. С `onClear` появляется кнопка очистки.'),
};

export const Sizes: Story<TextFieldProps> = {
	name: 'Variants: Sizes',
	render: function SizesRender() {
		const [val, setVal] = useState('');
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 360}}
			>
				{(['sm', 'md', 'lg'] as const).map((size) => (
					<Flex
						width='auto'
						key={size}
						gap='sm'
						align='end'
					>
						<TextField
							label={`Размер ${size}`}
							size={size}
							value={val}
							onChange={(e) => setVal(e.target.value)}
							width='full'
						/>
						<Button size={size}>
							OK
						</Button>
					</Flex>
				))}
			</Flex>
		);
	},
	parameters: story('`ControlSize` `sm`–`lg` рядом с Button того же размера.'),
};

export const LabelPlacement: Story<TextFieldProps> = {
	name: 'Variants: Label placement',
	render: function LabelPlacementRender() {
		const [withLabel, setWithLabel] = useState('');
		const [withoutLabel, setWithoutLabel] = useState('');
		return (
			<Flex direction='column' gap='md'>
				<Flex
					width='auto'
					gap='sm'
					align='end'
				>
					<TextField
						label='Поиск'
						size='md'
						value={withLabel}
						onChange={(e) => setWithLabel(e.target.value)}
						width='md'
					/>
					<Button size='md'>
						Найти
					</Button>
				</Flex>
				<Flex
					width='auto'
					gap='sm'
					align='end'
				>
					<TextField
						aria-label='Поиск'
						placeholder='Введите запрос'
						size='md'
						value={withoutLabel}
						onChange={(e) => setWithoutLabel(e.target.value)}
						width='md'
					/>
					<Button size='md'>
						Найти
					</Button>
				</Flex>
			</Flex>
		);
	},
	parameters: story('С `label` — floating-лейбл внутри поля; без `label` — placeholder и `aria-label`.'),
};

export const Disabled: Story<TextFieldProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 360}}
		>
			<TextField
				label='Заблокированный инпут'
				disabled
				value='Защищённые данные'
				width='full'
			/>
			<TextField
				label='Только чтение'
				readOnly
				value='Нельзя изменить'
				width='full'
			/>
		</Flex>
	),
	parameters: story('`disabled` и `readOnly`.'),
};

export const Error: Story<TextFieldProps> = {
	name: 'Edge cases: Error',
	args: {
		label: 'Электронная почта',
		error: 'Поле заполнено некорректно. Пожалуйста, укажите верный формат.',
		value: 'неверный_текст',
		width: 'full',
		id: 'story-text-error',
	},
	parameters: story('Ошибка валидации: рамка и текст `error`.'),
};

export const Empty: Story<TextFieldProps> = {
	name: 'Edge cases: Empty',
	args: {
		label: 'Электронная почта',
		description: 'Мы не передаём адрес третьим лицам',
		width: 'full',
	},
	parameters: story('Пустое поле с `description`.'),
};

export const OverflowText: Story<TextFieldProps> = {
	name: 'Edge cases: Overflow text',
	render: function OverflowRender() {
		const [val, setVal] = useState(STORY_OVERFLOW_VALUE);
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 320}}
			>
				<TextField
					label={STORY_OVERFLOW_LABEL}
					value={val}
					onChange={(e) => setVal(e.target.value)}
					description='Длинные подписи лучше выносить в FieldLabel / description'
					prefix={(
						<FieldBaseIcon>
							<IconUser />
						</FieldBaseIcon>
					)}
					width='full'
				/>
			</Flex>
		);
	},
	parameters: story('Длинный label + длинное значение + prefix.'),
};

export const AllVariants: Story<TextFieldProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 640}}
		>
			<StorySection
				title='Вариант'
				description='`default` — обычный chrome поля; `subtle` — тихий вариант для toolbar-панелей.'
			>
				<ValueCases
					values={[
						{
							value: 'default',
							description: 'Стандартная рамка и поверхность поля.',
						},
						{
							value: 'subtle',
							description: 'Тихий chrome без лишней визуальной нагрузки.',
						},
					]}
					render={(variant) => (
						<TextField
							label={`variant="${variant}"`}
							variant={variant}
							defaultValue='user@example.com'
							width='full'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Размер'
				description='Высота и типографика поля синхронизированы с соседними контролами.'
			>
				<ValueCases
					values={[
						{
							value: 'sm',
							description: 'Компактное поле для плотных форм.',
						},
						{
							value: 'md',
							description: 'Стандартный размер по умолчанию.',
						},
						{
							value: 'lg',
							description: 'Крупное поле для основных форм.',
						},
					]}
					render={(size) => (
						<TextField
							label={`Размер ${size}`}
							size={size}
							defaultValue='user@example.com'
							width='full'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Положение подписи'
				description='Подпись может быть встроена в поле, стоять сверху или в строке.'
			>
				<ValueCases
					values={[
						{
							value: 'floating',
							description: 'Floating label внутри поля — эталонный вариант.',
						},
						{
							value: 'top',
							description: 'Подпись над полем для вертикального сканирования.',
						},
						{
							value: 'inline',
							description: 'Подпись в строчной компоновке.',
						},
					]}
					render={(labelPosition) => (
						<TextField
							label={`Подпись ${labelPosition}`}
							labelPosition={labelPosition}
							defaultValue='user@example.com'
							width='full'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Слоты и аффиксы'
				description='Icon и button в prefix/postfix меняют геометрию поля и остаются доступными с клавиатуры.'
			>
				<ValueCases
					values={[
						{
							value: 'none',
							description: 'Без аффиксов — базовое поле.',
						},
						{
							value: 'prefixIcon',
							description: 'Декоративная иконка в начале control.',
						},
						{
							value: 'postfixIcon',
							description: 'Декоративная иконка в конце control.',
						},
						{
							value: 'prefixButton',
							description: 'Кнопка-действие в начале control.',
						},
						{
							value: 'postfixButton',
							description: 'Кнопка-действие в конце control.',
						},
					]}
					render={(affix) => (
						<TextField
							label={`Аффикс: ${affix}`}
							defaultValue='user@example.com'
							prefix={affix === 'prefixIcon'
								? <FieldBaseIcon>
									<IconUser />
								</FieldBaseIcon>
								: affix === 'prefixButton'
									? <FieldBaseButton aria-label='Редактировать' icon={<IconPencil />} />
									: undefined}
							postfix={affix === 'postfixIcon'
								? <FieldBaseIcon>
									<IconCamera />
								</FieldBaseIcon>
								: affix === 'postfixButton'
									? <FieldBaseButton aria-label='Время' icon={<IconClock />} />
									: undefined}
							width='full'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Ширина'
				description='`md` ограничивает поле, `full` занимает доступную ширину.'
			>
				<ValueCases
					values={[
						{
							value: 'md',
							description: 'Ограниченная ширина для форм.',
						},
						{
							value: 'full',
							description: 'Поле на всю ширину родителя.',
						},
					]}
					render={(width) => (
						<TextField
							label={`width="${width}"`}
							defaultValue='user@example.com'
							width={width}
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все визуальные оси TextField: вариант, размер, подпись, аффиксы и ширина.',
	),
};

export const WithClear: Story<TextFieldProps> = {
	name: 'Variants: With clear',
	render: function WithClearRender() {
		const [val, setVal] = useState('user@example.com');
		return (
			<div style={{maxWidth: 360}}>
				<TextField
					label='Электронная почта'
					value={val}
					onChange={(e) => setVal(e.target.value)}
					onClear={() => setVal('')}
					width='full'
					id='story-text-clear'
				/>
			</div>
		);
	},
	parameters: story('Кнопка очистки при `onClear` — сбрасывает значение.'),
};

/** Длинный плавающий лейбл + prefix не должны сталкиваться со значением. */
export const LongFloatingLabelWithPrefix: Story<TextFieldProps> = {
	name: 'Edge cases: Long floating label with prefix',
	render: function LongLabelRender() {
		const [val, setVal] = useState('42');
		return (
			<div style={{maxWidth: 320}}>
				<TextField
					label={STORY_OVERFLOW_LABEL}
					value={val}
					onChange={(e) => setVal(e.target.value)}
					description='Длинные подписи лучше выносить в FieldLabel / description'
					prefix={(
						<span aria-hidden style={{fontSize: 14}}>
							#
						</span>
					)}
					width='full'
				/>
			</div>
		);
	},
	parameters: story('Длинный label ellipsis + prefix gap; value остаётся читаемым.'),
};

export const Focused: Story<TextFieldProps> = {
	name: 'Edge cases: Focused',
	render: () => (
		<div style={{maxWidth: 360}}>
			<TextField
				label='Электронная почта'
				defaultValue='user@example.com'
				width='full'
			/>
		</div>
	),
	play: async ({canvasElement}) => {
		await playFocus(canvasElement);
	},
	parameters: story('Программный фокус — chrome `:focus-within`.'),
};

export const Highlighted: Story<TextFieldProps> = {
	name: 'Edge cases: Highlighted',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 360}}
		>
			<TextField
				label='Активное в редакторе'
				highlighted
				defaultValue='user@example.com'
				width='full'
			/>
			<TextField
				label='Ошибка сохраняется'
				highlighted
				error='Проверьте адрес'
				defaultValue='неверный_адрес'
				width='full'
			/>
			<TextField
				label='Только чтение'
				highlighted
				readOnly
				defaultValue='Нельзя изменить'
				width='full'
			/>
			<TextField
				label='Заблокировано'
				highlighted
				disabled
				defaultValue='Недоступно'
				width='full'
			/>
		</Flex>
	),
	parameters: story('`highlighted` добавляет внутренний контур без сдвига layout; error и реальный focus остаются самостоятельными, disabled/read-only не перекрашиваются.'),
};

export const Interaction: Story<TextFieldProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [val, setVal] = useState('');
		return (
			<div style={{maxWidth: 360}}>
				<TextField
					label='Электронная почта'
					value={val}
					onChange={(e) => setVal(e.target.value)}
					onClear={() => setVal('')}
					width='full'
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		await playType(canvasElement, 'hello@altum.ui');
	},
	parameters: story('Play: ввод адреса — значение и кнопка очистки.'),
};

export const UsageExample: Story<TextFieldProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [name, setName] = useState('Алексей');
		const [email, setEmail] = useState('');
		return (
			<div style={{maxWidth: 420}}>
				<Fieldset
					legend='Профиль'
					description='Имя и рабочая почта для уведомлений.'
					footer={(
						<Flex
							align='center'
							width='auto'
							gap='sm'
							justify='end'
						>
							<Button tone='neutral' appearance='outline'>
								Отмена
							</Button>
							<Button >
								Сохранить
							</Button>
						</Flex>
					)}
				>
					<TextField
						label='Имя'
						value={name}
						onChange={(e) => setName(e.target.value)}
						width='full'
					/>
					<TextField
						label='Эл. почта'
						type='email'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						onClear={() => setEmail('')}
						description='На этот адрес придёт письмо подтверждения'
						width='full'
					/>
				</Fieldset>
			</div>
		);
	},
	parameters: story('Поля внутри Fieldset с кнопками в футере.'),
};
