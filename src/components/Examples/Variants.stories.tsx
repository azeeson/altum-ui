import type {Meta} from '@storybook/react';
import {Fragment, useEffect, useLayoutEffect, useRef, type ReactNode, type Ref} from 'react';
import {VisuallyHidden} from '../VisuallyHidden/VisuallyHidden';
import {Button} from '../Button/Button';
import {IconInbox} from '../../icons/icons/IconInbox';
import {IconPlus} from '../../icons/icons/IconPlus';
import {ButtonGroup} from '../ButtonGroup/ButtonGroup';
import {Alert} from '../Alert/Alert';
import {Avatar} from '../Avatar/Avatar';
import {Badge} from '../Badge/Badge';
import {Checkbox} from '../Checkbox/Checkbox';
import {Calendar} from '../Calendar/Calendar';
import {Card} from '../Card/Card';
import {Chip} from '../Chip/Chip';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {DateField} from '../DateField/DateField';
import {DescriptionList} from '../DescriptionList/DescriptionList';
import {EmptyState} from '../EmptyState/EmptyState';
import {FieldGroup} from '../FieldGroup/FieldGroup';
import {Listbox, type ListboxHandle} from '../Listbox/Listbox';
import {MaskedField} from '../MaskedField/MaskedField';
import {MultiSelect} from '../MultiSelect/MultiSelect';
import {Notification} from '../Notification/Notification';
import {NumberField} from '../NumberField/NumberField';
import {PopupSwitch} from '../PopupSwitch/PopupSwitch';
import {Progress} from '../Progress/Progress';
import {Radio} from '../Radio/Radio';
import {SearchField} from '../SearchField/SearchField';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import type {SegmentOption, SegmentedControlVariant} from '../SegmentedControl/SegmentedControl.types';
import {Select} from '../Select/Select';
import {Skeleton} from '../Skeleton/Skeleton';
import {Slider} from '../Slider/Slider';
import {Spinner} from '../Spinner/Spinner';
import {Switch} from '../Switch/Switch';
import {Tabs, type TabsItem} from '../Tabs/Tabs';
import {TextField} from '../TextField/TextField';
import {TimeField} from '../TimeField/TimeField';
import {cn} from '../../core/utils/cn';
import {Grid} from '../Grid/Grid';
import {Text} from '../Text/Text';
import {Title} from '../Title/Title';
import {TYPE, type TypePresetName} from '../Type/Type';
import type {Story} from '../../storybook/meta';
import styles from './Variants.stories.module.css';
import {Flex} from '../Flex';
import type {AltumAppearance, AltumTone} from '../../types';

type VariantSpec = {
	name: string;
	tone: AltumTone;
	appearance: AltumAppearance
};

const BUTTON_VARIANTS = [
	{
		name: 'brand-solid',
		tone: 'brand',
		appearance: 'solid'
	},
	{
		name: 'brand-soft',
		tone: 'brand',
		appearance: 'soft'
	},
	{
		name: 'neutral-outline',
		tone: 'neutral',
		appearance: 'outline'
	},
	{
		name: 'neutral-ghost',
		tone: 'neutral',
		appearance: 'ghost'
	},
	{
		name: 'danger-solid',
		tone: 'danger',
		appearance: 'solid'
	},
	{
		name: 'danger-soft',
		tone: 'danger',
		appearance: 'soft'
	},
] as const satisfies readonly VariantSpec[];

const ALERT_TONES = [
	'info',
	'success',
	'warning',
	'danger',
] as const satisfies readonly AltumTone[];

const STATUS_VARIANTS = [
	'info',
	'success',
	'warning',
	'error',
] as const;

const POPUP_VARIANTS = [
	{
		name: 'neutral-outline',
		tone: 'neutral',
		appearance: 'outline'
	},
	{
		name: 'brand-soft',
		tone: 'brand',
		appearance: 'soft'
	},
	{
		name: 'neutral-ghost',
		tone: 'neutral',
		appearance: 'ghost'
	},
] as const satisfies readonly VariantSpec[];

const TYPE_SCALE = [
	'xs',
	'sm',
	'md',
	'lg',
	'xl',
] as const;

const TYPE_NAMES = [
	'page',
	'modal',
	'section',
	'card',
	'lead',
	'body',
	'subtitle',
	'label',
	'caption',
] as const satisfies readonly TypePresetName[];

const TEXT_COLORS = [
	'primary',
	'secondary',
	'tertiary',
	'muted',
	'info',
	'success',
	'warning',
	'error',
	'disabled',
] as const;

const BUTTON_SIZES = ['sm', 'md', 'lg',] as const;

const AVATAR_SIZES = [
	'xs',
	'sm',
	'md',
	'lg',
	'xl',
] as const;

const SPINNER_VARIANTS = ['spin', 'dots'] as const;

const SPINNER_COLUMNS = SPINNER_VARIANTS.map((variant) => ({
	kind: variant,
	title: variant,
}));

const GROUP_VARIANTS = [
	{
		name: 'brand-solid',
		tone: 'brand',
		appearance: 'solid'
	},
	{
		name: 'brand-soft',
		tone: 'brand',
		appearance: 'soft'
	},
	{
		name: 'neutral-outline',
		tone: 'neutral',
		appearance: 'outline'
	},
	{
		name: 'danger-solid',
		tone: 'danger',
		appearance: 'solid'
	},
	{
		name: 'danger-soft',
		tone: 'danger',
		appearance: 'soft'
	},
] as const satisfies readonly VariantSpec[];

const SEGMENTED_VARIANTS = ['secondary', 'primary', 'tinted'] as const satisfies readonly SegmentedControlVariant[];

const CHIP_VARIANTS = [
	{
		name: 'brand-soft',
		tone: 'brand',
		appearance: 'soft'
	},
	{
		name: 'neutral-soft',
		tone: 'neutral',
		appearance: 'soft'
	},
	{
		name: 'neutral-outline',
		tone: 'neutral',
		appearance: 'outline'
	},
	{
		name: 'success-soft',
		tone: 'success',
		appearance: 'soft'
	},
	{
		name: 'info-soft',
		tone: 'info',
		appearance: 'soft'
	},
	{
		name: 'warning-soft',
		tone: 'warning',
		appearance: 'soft'
	},
	{
		name: 'danger-soft',
		tone: 'danger',
		appearance: 'soft'
	},
] as const satisfies readonly VariantSpec[];

const BADGE_VARIANTS = [
	{
		name: 'danger',
		tone: 'danger',
		appearance: 'soft'
	},
	{
		name: 'success',
		tone: 'success',
		appearance: 'soft'
	},
	{
		name: 'info',
		tone: 'info',
		appearance: 'soft'
	},
	{
		name: 'warning',
		tone: 'warning',
		appearance: 'soft'
	},
	{
		name: 'brand',
		tone: 'brand',
		appearance: 'soft'
	},
	{
		name: 'neutral',
		tone: 'neutral',
		appearance: 'soft'
	},
] as const satisfies readonly VariantSpec[];

const FIELD_ROWS = [
	[
		'TextField',
		'DateField',
		'TimeField',
		'NumberField',
	],
	[
		'SearchField',
		'Select',
		'MaskedField',
		'MultiSelect',
	],
] as const;

const FIELD_SIZE_COLUMNS = [
	[
		{
			kind: 'DateField',
			title: 'DateField',
		},
		{
			kind: 'NumberField',
			title: 'NumberField',
		},
	],
	[
		{
			kind: 'SearchField',
			title: 'SearchField',
		},
		{
			kind: 'MultiSelect',
			title: 'MultiSelect',
		},
	],
] as const;

const FIELD_OPTIONS = [
	{
		value: 'alpha',
		label: 'Альфа',
	},
	{
		value: 'beta',
		label: 'Бета',
	},
];

const DEMO_DATE = new Date(2026, 2, 14);

const STATES = [
	{
		id: 'normal',
		label: 'normal',
	},
	{
		id: 'hover',
		label: 'hover',
	},
	{
		id: 'active',
		label: 'active',
	},
	{
		id: 'focus',
		label: 'focus',
	},
	{
		id: 'disabled',
		label: 'disabled',
	},
] as const;

const PRESSED_STATES = [
	...STATES.slice(0, 2),
	{
		id: 'pressed',
		label: 'pressed',
	},
	...STATES.slice(3),
] as const;

const PRESSABLE_STATES = [
	...PRESSED_STATES.slice(0, 3),
	{
		id: 'active',
		label: 'active',
	},
	...PRESSED_STATES.slice(3),
] as const;

const SEGMENTED_STATES = [
	...PRESSED_STATES,
	{
		id: 'read-only',
		label: 'read-only',
	},
] as const;

const FIELD_STATES = [
	...STATES,
	{
		id: 'read-only',
		label: 'read-only',
	},
	{
		id: 'error',
		label: 'error',
	},
] as const;

type StateId = (typeof FIELD_STATES)[number]['id'] | 'pressed';

const GROUP_OPTIONS = [
	{
		value: 'one',
		label: 'Один',
	},
	{
		value: 'two',
		label: 'Два',
	},
] satisfies SegmentOption[];

const TABS_ITEMS = [
	{
		value: 'general',
		label: 'Общие',
	},
	{
		value: 'notifications',
		label: 'Уведомления',
		badge: 3,
	},
	{
		value: 'updates',
		label: 'Обновления',
		badgeDot: true,
	},
	{
		value: 'billing',
		label: 'Оплата',
		disabled: true,
	},
] satisfies TabsItem[];

function stateClassName(state: StateId) {
	if (state === 'hover') {
		return styles.hover;
	}
	if (state === 'pressed') {
		return styles.active;
	}
	if (state === 'focus') {
		return styles.focus;
	}
	return undefined;
}

function forceState(state: StateId) {
	if (state === 'pressed') {
		return 'active';
	}
	if (state === 'hover' || state === 'active' || state === 'focus') {
		return state;
	}
	return undefined;
}

function noop() {
	return undefined;
}

function FieldCell({
	state,
	children,
}: {
	state: StateId;
	children: ReactNode;
}) {
	return (
		<div
			className={cn(
				styles.fieldCell,
				state === 'hover' && styles.fieldHover,
				(state === 'active' || state === 'focus') && styles.fieldActive,
			)}
		>
			{children}
		</div>
	);
}

function FieldControl({
	name,
	state,
	size,
	defaultOpen,
	rootRef,
}: {
	name: (typeof FIELD_ROWS)[number][number];
	state: StateId;
	size?: (typeof BUTTON_SIZES)[number];
	defaultOpen?: boolean;
	rootRef?: Ref<HTMLDivElement>;
}) {
	const stateProps = {
		disabled: state === 'disabled',
		readOnly: state === 'read-only',
		error: state === 'error' ? 'Проверьте значение' : undefined,
	};
	switch (name) {
		case 'TextField':
			return (
				<TextField
					{...stateProps}
					label='Имя'
					size={size}
					value='Анна'
					onChange={noop}
				/>
			);
		case 'DateField':
			return (
				<DateField
					{...stateProps}
					label='Дата'
					size={size}
					value={DEMO_DATE}
					width='full'
					onChangeValue={noop}
				/>
			);
		case 'TimeField':
			return (
				<TimeField
					{...stateProps}
					label='Время'
					size={size}
					value='09:30'
					width='full'
					onChangeValue={noop}
				/>
			);
		case 'NumberField':
			return (
				<NumberField
					{...stateProps}
					label='Число'
					size={size}
					value={2}
					onChangeValue={noop}
				/>
			);
		case 'SearchField':
			return (
				<SearchField
					{...stateProps}
					label='Поиск'
					size={size}
					value='алтум'
					onChange={noop}
				/>
			);
		case 'Select':
			return (
				<Select
					{...stateProps}
					defaultOpen={defaultOpen}
					label='Список'
					options={FIELD_OPTIONS}
					rootRef={rootRef}
					size={size}
					value='alpha'
					width='full'
					onChangeValue={noop}
				/>
			);
		case 'MaskedField':
			return (
				<MaskedField
					{...stateProps}
					label='Телефон'
					mask='+7 (999) 999-99-99'
					size={size}
					value='9991234567'
					onChangeValue={noop}
				/>
			);
		case 'MultiSelect':
			return (
				<MultiSelect
					{...stateProps}
					label='Метки'
					options={FIELD_OPTIONS}
					size={size}
					value={['alpha']}
					width='full'
					onChangeValue={noop}
				/>
			);
	}
}

function ChipCell({
	variant,
	state,
}: {
	variant: {
		tone: AltumTone;
		appearance: AltumAppearance
	};
	state: StateId;
}) {
	const pressed = state === 'pressed';
	return (
		<Chip
			data-force-state={pressed ? undefined : forceState(state)}
			disabled={state === 'disabled'}
			selected={pressed}
			onClick={noop}
			tone={variant.tone}
			appearance={variant.appearance}
		>
			Чип
		</Chip>
	);
}

type SizeKind = 'text' | 'icon-text' | 'icon';

const CHIP_SIZE_COLUMNS = [
	{
		kind: 'text',
		title: 'Некликабельный',
	},
	{
		kind: 'icon-text',
		title: 'Иконка и текст',
	},
	{
		kind: 'remove',
		title: 'Текст и крестик',
	},
	{
		kind: 'interactive-remove',
		title: 'Клик и крестик',
	},
] as const;

const BADGE_SIZES = ['sm', 'md', 'lg'] as const;

const FIELD_GROUP_COLUMNS = [
	{
		kind: 'field-button',
		title: 'Поле + кнопка',
	},
	{
		kind: 'select-icon',
		title: 'Список + иконка',
	},
	{
		kind: 'number-period',
		title: 'Число + период',
	},
	{
		kind: 'field-group',
		title: 'Поле + группа',
	},
	{
		kind: 'two-selects',
		title: 'Два списка',
	},
	{
		kind: 'error',
		title: 'Ошибка',
	},
	{
		kind: 'disabled',
		title: 'Disabled',
	},
] as const;

const PERIOD_OPTIONS = [
	{
		value: 'day',
		label: 'День',
	},
	{
		value: 'week',
		label: 'Неделя',
	},
];

const DISTRICT_OPTIONS = [
	{
		value: 'center',
		label: 'Центр',
	},
	{
		value: 'north',
		label: 'Север',
	},
];

const TOGGLE_COLUMNS = [
	{
		kind: 'checkbox',
		title: 'Checkbox',
	},
	{
		kind: 'checkbox-on',
		title: 'Выбран',
	},
	{
		kind: 'checkbox-mixed',
		title: 'Неопределён',
	},
	{
		kind: 'checkbox-task',
		title: 'Task',
	},
	{
		kind: 'radio',
		title: 'Radio',
	},
	{
		kind: 'radio-on',
		title: 'Выбран',
	},
	{
		kind: 'switch',
		title: 'Switch',
	},
	{
		kind: 'switch-on',
		title: 'Включён',
	},
] as const;

const BADGE_SIZE_COLUMNS = [
	{
		kind: 'count',
		title: 'Число',
	},
	{
		kind: 'text',
		title: 'Текст',
	},
] as const;

const SIZE_COLUMNS = [
	{
		kind: 'text',
		title: 'Размер',
	},
	{
		kind: 'icon-text',
		title: 'Иконка и текст',
	},
	{
		kind: 'icon',
		title: 'Иконка',
	},
] as const satisfies readonly {
	kind: SizeKind;
	title: string;
}[];

const BUTTON_SIZE_COLUMNS = [
	...SIZE_COLUMNS,
	{
		kind: 'loading',
		title: 'Загрузка',
	},
	{
		kind: 'square',
		title: 'Square',
	},
	{
		kind: 'circle',
		title: 'Circle',
	},
] as const;

function SizeColumns<TSize extends string, TKind extends string>({
	sizes,
	columns,
	renderItem,
}: {
	sizes: readonly TSize[];
	columns: readonly {
		kind: TKind;
		title: string;
	}[];
	renderItem: (size: TSize, kind: TKind) => ReactNode;
}) {
	return (
		<Grid
			className={cn(styles.matrix, styles.sizes)}
			columns={`max-content repeat(${columns.length}, max-content)`}
			gap='lg'
		>
			<Text as='span' aria-hidden='true' />
			{columns.map((column) => (
				<Text
					key={column.kind}
					as='span'
					className={styles.header}
					color='secondary'
					size='sm'
					weight='medium'
				>
					{column.title}
				</Text>
			))}
			{sizes.map((size) => (
				<Fragment key={size}>
					<Text
						as='span'
						className={styles.label}
						color='secondary'
						size='sm'
					>
						{size}
					</Text>
					{columns.map((column) => (
						<Fragment key={column.kind}>
							{renderItem(size, column.kind)}
						</Fragment>
					))}
				</Fragment>
			))}
		</Grid>
	);
}

function MatrixWithSizes({
	title,
	matrix,
	sizes,
	extra,
}: {
	title: string;
	matrix: ReactNode;
	sizes: ReactNode;
	extra?: ReactNode;
}) {
	return (
		<Flex
			direction='column'
			align='start'
			gap='lg'
		>
			<Title level={2} size='sm'>
				{title}
			</Title>
			<Flex
				width='auto'
				className={styles.beside}
				align='start'
				gap='xl'
				wrap={false}
			>
				{matrix}
				{sizes}
				{extra}
			</Flex>
		</Flex>
	);
}

function FieldGroupDemo({
	size,
	kind,
}: {
	size: (typeof BUTTON_SIZES)[number];
	kind: (typeof FIELD_GROUP_COLUMNS)[number]['kind'];
}) {
	switch (kind) {
		case 'field-button':
		case 'error':
		case 'disabled':
			return (
				<FieldGroup>
					<TextField
						aria-label='Сумма'
						disabled={kind === 'disabled'}
						error={kind === 'error' ? 'Проверьте значение' : undefined}
						placeholder='Сумма'
						size={size}
					/>
					<Button
						disabled={kind === 'disabled'}
						size={size}
						tone='neutral'
						appearance='outline'
					>
						OK
					</Button>
				</FieldGroup>
			);
		case 'select-icon':
			return (
				<FieldGroup>
					<Select
						aria-label='Город'
						options={FIELD_OPTIONS}
						size={size}
						value='alpha'
						onChangeValue={noop}
					/>
					<ButtonIcon
						aria-label='Добавить'
						icon={<IconPlus />}
						size={size}
						tone='neutral'
						appearance='outline'
					/>
				</FieldGroup>
			);
		case 'number-period':
			return (
				<FieldGroup>
					<NumberField
						aria-label='Количество'
						size={size}
						value={2}
						onChangeValue={noop}
					/>
					<PopupSwitch
						aria-label='Период'
						options={PERIOD_OPTIONS}
						size={size}
						value='week'
						onChangeValue={noop}
					/>
				</FieldGroup>
			);
		case 'field-group':
			return (
				<FieldGroup>
					<TextField
						aria-label='Поиск'
						placeholder='Поиск'
						size={size}
					/>
					<ButtonGroup aria-label='Вид' size={size}>
						<Button>
							Список
						</Button>
						<Button>
							Сетка
						</Button>
					</ButtonGroup>
				</FieldGroup>
			);
		case 'two-selects':
			return (
				<FieldGroup>
					<Select
						aria-label='Город'
						options={FIELD_OPTIONS}
						size={size}
						value='alpha'
						onChangeValue={noop}
					/>
					<Select
						aria-label='Район'
						options={DISTRICT_OPTIONS}
						size={size}
						value='center'
						onChangeValue={noop}
					/>
				</FieldGroup>
			);
	}
}

function groupLabel(label: string, kind: SizeKind) {
	if (kind === 'text') {
		return label;
	}
	return (
		<>
			<IconPlus aria-hidden />
			{kind === 'icon' ? <VisuallyHidden>
				{label}
			</VisuallyHidden> : label}
		</>
	);
}

function groupOptions(kind: SizeKind) {
	return [
		{
			value: 'one',
			label: groupLabel('Один', kind),
			iconOnly: kind === 'icon',
		},
		{
			value: 'two',
			label: groupLabel('Два', kind),
			iconOnly: kind === 'icon',
		},
	];
}

function VariantMatrix<T>({
	title,
	className,
	variants,
	states = STATES,
	labelOf = (variant) => String(variant),
	renderCell,
}: {
	title?: string;
	className?: string;
	variants: readonly T[];
	states?: readonly {
		id: StateId;
		label: string;
	}[];
	labelOf?: (variant: T) => string;
	renderCell: (variant: T, state: StateId) => ReactNode;
}) {
	return (
		<Flex
			direction='column'
			className={className}
			gap='lg'
			align='start'
		>
			{title ? (
				<Title level={2} size='sm'>
					{title}
				</Title>
			) : null}
			<Grid
				className={styles.matrix}
				columns={`max-content repeat(${variants.length}, max-content)`}
				gap='lg'
			>
				<Text as='span' aria-hidden='true' />
				{variants.map((variant) => (
					<Text
						key={labelOf(variant)}
						as='span'
						className={styles.header}
						color='secondary'
						size='sm'
						weight='medium'
					>
						{labelOf(variant)}
					</Text>
				))}
				{states.map((state) => (
					<Fragment key={state.id}>
						<Text
							as='span'
							className={styles.label}
							color='secondary'
							size='sm'
						>
							{state.label}
						</Text>
						{variants.map((variant) => (
							<Fragment key={`${state.id}-${labelOf(variant)}`}>
								{renderCell(variant, state.id)}
							</Fragment>
						))}
					</Fragment>
				))}
			</Grid>
		</Flex>
	);
}

function SampleColumn({
	title,
	rows,
}: {
	title: string;
	rows: readonly {
		label: string;
		sample: ReactNode;
	}[];
}) {
	return (
		<Flex
			direction='column'
			align='start'
			className={styles.fit}
			gap='md'
		>
			<Text
				as='span'
				className={styles.header}
				color='secondary'
				size='sm'
				weight='medium'
			>
				{title}
			</Text>
			<Grid
				className={cn(styles.matrix, styles.sizes)}
				columns='max-content max-content'
				gap='md'
			>
				{rows.map((row) => (
					<Fragment key={row.label}>
						<Text
							as='span'
							className={styles.label}
							color='secondary'
							size='sm'
						>
							{row.label}
						</Text>
						{row.sample}
					</Fragment>
				))}
			</Grid>
		</Flex>
	);
}

function TypeSample({name}: {name: TypePresetName}) {
	const preset = TYPE[name];
	if ('level' in preset) {
		return (
			<Title {...preset}>
				Заголовок
			</Title>
		);
	}
	return (
		<Text {...preset}>
			Текст
		</Text>
	);
}

function showStaticPanel(trigger: HTMLElement | null) {
	if (!trigger || window.matchMedia('(max-width: 768px)').matches) return;
	const panel = document.getElementById(trigger.getAttribute('popovertarget') ?? '');
	if (!panel) return;
	panel.setAttribute('popover', 'manual');
	panel.style.setProperty('position-try-fallbacks', 'none');
	if (!panel.matches(':popover-open')) panel.showPopover();
}

function OpenSelectVariants() {
	const normalRootRef = useRef<HTMLDivElement>(null);
	const errorRootRef = useRef<HTMLDivElement>(null);

	useLayoutEffect(() => {
		for (const root of [normalRootRef.current, errorRootRef.current]) {
			showStaticPanel(root?.querySelector<HTMLElement>('[popovertarget]') ?? null);
		}
	}, []);

	return (
		<VariantMatrix
			className={cn(styles.fit, styles.openSelectMatrix)}
			states={[
				{
					id: 'normal',
					label: 'md',
				},
			]}
			variants={['normal', 'error'] as const}
			renderCell={(state) => (
				<FieldCell state={state}>
					<FieldControl
						defaultOpen
						name='Select'
						rootRef={state === 'error' ? errorRootRef : normalRootRef}
						size='md'
						state={state}
					/>
				</FieldCell>
			)}
		/>
	);
}

function OpenPopupSwitchVariants() {
	const secondaryRef = useRef<HTMLButtonElement>(null);
	const tintedRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				showStaticPanel(entry.target as HTMLElement);
				observer.unobserve(entry.target);
			}
		});
		for (const trigger of [secondaryRef.current, tintedRef.current]) {
			if (trigger) observer.observe(trigger);
		}
		return () => observer.disconnect();
	}, []);

	return (
		<VariantMatrix
			className={styles.fit}
			states={[
				{
					id: 'normal',
					label: 'open',
				},
			]}
			variants={[
				{
					name: 'neutral-outline',
					tone: 'neutral',
					appearance: 'outline'
				},
				{
					name: 'brand-soft',
					tone: 'brand',
					appearance: 'soft'
				},
			] as const satisfies readonly VariantSpec[]}
			labelOf={(variant) => variant.name}
			renderCell={(variant) => (
				<PopupSwitch
					aria-label={`${variant.name} open`}
					options={GROUP_OPTIONS}
					rootRef={variant.name === 'neutral-outline' ? secondaryRef : tintedRef}
					value='one'
					tone={variant.tone}
					appearance={variant.appearance}
					onChangeValue={noop}
				/>
			)}
		/>
	);
}

function GroupedListbox() {
	const controlRef = useRef<ListboxHandle | null>(null);
	const rootRef = useRef<HTMLDivElement>(null);

	useLayoutEffect(() => {
		const option = rootRef.current?.querySelectorAll<HTMLElement>('[role="option"]')[1];
		if (option) controlRef.current?.highlight(option.id, false);
	}, []);

	return (
		<Listbox
			aria-label='Стек'
			autoHighlight={false}
			controlRef={controlRef}
			navigation='highlight'
			rootRef={rootRef}
			options={[
				{
					value: 'react',
					label: 'React',
					groupId: 'frontend'
				},
				{
					value: 'vue',
					label: 'Vue',
					groupId: 'frontend'
				},
				{
					value: 'svelte',
					label: 'Svelte',
					groupId: 'frontend',
					disabled: true
				},
				{
					value: 'node',
					label: 'Node.js',
					groupId: 'backend'
				},
				{
					value: 'go',
					label: 'Go',
					groupId: 'backend'
				},
			]}
			groups={[
				{
					id: 'frontend',
					label: 'Фронтенд'
				},
				{
					id: 'backend',
					label: 'Бэкенд'
				},
			]}
			value={['react']}
			onSelect={noop}
		/>
	);
}

function VariantsPage() {
	return (
		<Flex
			direction='column'
			gap='xl'
			align='start'
			className={styles.page}
		>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Title и Text
				</Title>
				<Flex
					width='auto'
					align='start'
					className={styles.beside}
					gap='xl'
					wrap={false}
				>
					<SampleColumn
						title='Title'
						rows={TYPE_SCALE.map((size) => ({
							label: size,
							sample: (
								<Title level={2} size={size}>
									Заголовок
								</Title>
							),
						}))}
					/>
					<SampleColumn
						title='Text'
						rows={TYPE_SCALE.map((size) => ({
							label: size,
							sample: (
								<Text size={size}>
									Текст
								</Text>
							),
						}))}
					/>
					<SampleColumn
						title='Type'
						rows={TYPE_NAMES.map((name) => ({
							label: name,
							sample: <TypeSample name={name} />,
						}))}
					/>
					<SampleColumn
						title='Text'
						rows={TEXT_COLORS.map((color) => ({
							label: color,
							sample: (
								<Text color={color}>
									Текст
								</Text>
							),
						}))}
					/>
				</Flex>
			</Flex>
			<MatrixWithSizes
				title='Button'
				matrix={(
					<VariantMatrix
						className={styles.fit}
						states={PRESSABLE_STATES}
						variants={BUTTON_VARIANTS}
						labelOf={(variant) => variant.name}
						renderCell={(variant, state) => (
							<Button
								active={state === 'active'}
								data-force-state={state === 'active' ? undefined : forceState(state)}
								className={stateClassName(state)}
								disabled={state === 'disabled'}
								tone={variant.tone}
								appearance={variant.appearance}
							>
								Кнопка
							</Button>
						)}
					/>
				)}
				sizes={(
					<SizeColumns
						columns={BUTTON_SIZE_COLUMNS}
						sizes={BUTTON_SIZES}
						renderItem={(size, kind) => {
							const iconGeometry = kind === 'icon' || kind === 'square' || kind === 'circle';
							return (
								<Button
									iconOnly={iconGeometry}
									aria-label={iconGeometry ? 'Добавить' : 'Кнопка'}
									loading={kind === 'loading'}
									prefix={kind === 'text' || kind === 'loading' ? undefined : <IconPlus />}
									shape={kind === 'square' || kind === 'circle' ? kind : undefined}
									size={size}
								>
									{iconGeometry ? undefined : 'Кнопка'}
								</Button>
							);
						}}
					/>
				)}
			/>
			<MatrixWithSizes
				title='ButtonIcon'
				matrix={(
					<VariantMatrix
						className={styles.fit}
						states={PRESSABLE_STATES}
						variants={BUTTON_VARIANTS}
						labelOf={(variant) => variant.name}
						renderCell={(variant, state) => (
							<ButtonIcon
								active={state === 'active'}
								data-force-state={state === 'active' ? undefined : forceState(state)}
								aria-label='Добавить'
								className={stateClassName(state)}
								disabled={state === 'disabled'}
								icon={<IconPlus />}
								tone={variant.tone}
								appearance={variant.appearance}
							/>
						)}
					/>
				)}
				sizes={(
					<SizeColumns
						columns={[
							{
								kind: 'icon',
								title: 'Иконка',
							}
						]}
						sizes={BUTTON_SIZES}
						renderItem={(size) => (
							<ButtonIcon
								aria-label='Добавить'
								icon={<IconPlus />}
								size={size}
							/>
						)}
					/>
				)}
			/>
			<MatrixWithSizes
				title='ButtonGroup'
				matrix={(
					<VariantMatrix
						className={styles.fit}
						states={PRESSABLE_STATES}
						variants={GROUP_VARIANTS}
						labelOf={(variant) => variant.name}
						renderCell={(variant, state) => (
							<ButtonGroup
								aria-label={variant.name}
								data-force-state={state === 'focus' ? 'focus' : undefined}
								disabled={state === 'disabled'}
								tone={variant.tone}
								appearance={variant.appearance}
							>
								<Button
									active={state === 'active'}
									data-force-state={state === 'hover' || state === 'pressed' ? forceState(state) : undefined}
								>
									Один
								</Button>
								<Button>
									Два
								</Button>
							</ButtonGroup>
						)}
					/>
				)}
				sizes={(
					<SizeColumns
						columns={SIZE_COLUMNS}
						sizes={BUTTON_SIZES}
						renderItem={(size, kind) => (
							<ButtonGroup aria-label={size} size={size}>
								<Button
									iconOnly={kind === 'icon'}
									aria-label='Один'
									prefix={kind === 'text' ? undefined : <IconPlus />}
								>
									{kind === 'icon' ? undefined : 'Один'}
								</Button>
								<Button
									iconOnly={kind === 'icon'}
									aria-label='Два'
									prefix={kind === 'text' ? undefined : <IconPlus />}
								>
									{kind === 'icon' ? undefined : 'Два'}
								</Button>
							</ButtonGroup>
						)}
					/>
				)}
			/>
			<MatrixWithSizes
				title='SegmentedControl'
				matrix={(
					<VariantMatrix
						className={styles.fit}
						states={SEGMENTED_STATES}
						variants={SEGMENTED_VARIANTS}
						renderCell={(variant, state) => (
							<SegmentedControl
								aria-label={variant}
								data-force-state={forceState(state)}
								data-segmented-control=''
								disabled={state === 'disabled'}
								options={GROUP_OPTIONS}
								readOnly={state === 'read-only'}
								value={state === 'hover' || state === 'pressed' ? 'none' : 'one'}
								variant={variant}
								onChangeValue={noop}
							/>
						)}
					/>
				)}
				sizes={(
					<SizeColumns
						columns={SIZE_COLUMNS}
						sizes={BUTTON_SIZES}
						renderItem={(size, kind) => (
							<SegmentedControl
								aria-label={size}
								options={groupOptions(kind)}
								size={size}
								value='one'
								onChangeValue={noop}
							/>
						)}
					/>
				)}
				extra={(
					<SampleColumn
						title='Отдельный пункт'
						rows={[
							{
								label: 'disabled',
								sample: (
									<SegmentedControl
										aria-label='С disabled-пунктом'
										options={[
											GROUP_OPTIONS[0],
											{
												...GROUP_OPTIONS[1],
												disabled: true,
											},
										]}
										value='one'
										onChangeValue={noop}
									/>
								),
							},
						]}
					/>
				)}
			/>
			<MatrixWithSizes
				title='PopupSwitch'
				matrix={(
					<VariantMatrix
						className={styles.fit}
						states={PRESSED_STATES}
						variants={POPUP_VARIANTS}
						labelOf={(variant) => variant.name}
						renderCell={(variant, state) => (
							<PopupSwitch
								aria-label={variant.name}
								data-force-state={forceState(state)}
								className={stateClassName(state)}
								disabled={state === 'disabled'}
								options={[
									{
										value: 'one',
										label: 'Пункт',
									}
								]}
								value='one'
								tone={variant.tone}
								appearance={variant.appearance}
								onChangeValue={noop}
							/>
						)}
					/>
				)}
				sizes={(
					<SizeColumns
						columns={SIZE_COLUMNS}
						sizes={BUTTON_SIZES}
						renderItem={(size, kind) => (
							<PopupSwitch
								aria-label={size}
								options={[
									{
										value: 'one',
										label: kind === 'icon' ? '' : 'Пункт',
										icon: kind === 'text' ? undefined : <IconPlus />,
									}
								]}
								size={size}
								value='one'
								onChangeValue={noop}
							/>
						)}
					/>
				)}
				extra={<OpenPopupSwitchVariants />}
			/>
			<MatrixWithSizes
				title='Chip'
				matrix={(
					<VariantMatrix
						className={styles.fit}
						states={PRESSABLE_STATES}
						variants={CHIP_VARIANTS}
						labelOf={(variant) => variant.name}
						renderCell={(variant, state) => (
							<ChipCell
								state={state}
								variant={variant}
							/>
						)}
					/>
				)}
				sizes={(
					<SizeColumns
						columns={CHIP_SIZE_COLUMNS}
						sizes={BUTTON_SIZES}
						renderItem={(size, kind) => (
							<Chip
								icon={kind === 'icon-text' ? <IconPlus /> : undefined}
								onClick={kind === 'interactive-remove' ? noop : undefined}
								onRemove={kind === 'remove' || kind === 'interactive-remove' ? noop : undefined}
								size={size}
							>
								Чип
							</Chip>
						)}
					/>
				)}
			/>
			<MatrixWithSizes
				title='Badge'
				matrix={(
					<VariantMatrix
						className={styles.fit}
						states={STATES.filter((state) => state.id === 'normal')}
						variants={BADGE_VARIANTS}
						labelOf={(variant) => variant.name}
						renderCell={(variant) => (
							<Flex
								width='auto'
								align='center'
								gap='sm'
							>
								<Badge
									label={3}
									position='standalone'
									tone={variant.tone}
									appearance={variant.appearance}
								/>
								<Badge
									label='Текст'
									position='standalone'
									tone={variant.tone}
									appearance={variant.appearance}
								/>
							</Flex>
						)}
					/>
				)}
				sizes={(
					<SizeColumns
						columns={BADGE_SIZE_COLUMNS}
						sizes={BADGE_SIZES}
						renderItem={(size, kind) => (
							<Badge
								label={kind === 'count' ? 3 : 'Текст'}
								position='standalone'
								size={size}
							/>
						)}
					/>
				)}
				extra={(
					<SampleColumn
						title='Режимы'
						rows={[
							{
								label: 'dot',
								sample: <Badge dot position='standalone' />,
							},
							{
								label: 'overlay',
								sample: (
									<Badge label={3}>
										<Button tone='neutral' appearance='outline'>
											Входящие
										</Button>
									</Badge>
								),
							},
							{
								label: 'max',
								sample: <Badge label={128} position='standalone' />,
							},
						]}
					/>
				)}
			/>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Alert
				</Title>
				<Flex
					width='auto'
					align='start'
					gap='lg'
					wrap={false}
				>
					{ALERT_TONES.map((tone) => (
						<Text
							key={tone}
							as='span'
							className={cn(styles.header, styles.statusCard)}
							color='secondary'
							size='sm'
							weight='medium'
						>
							{tone}
						</Text>
					))}
				</Flex>
				<Flex
					width='auto'
					align='start'
					gap='lg'
					wrap={false}
				>
					{ALERT_TONES.map((tone) => (
						<div key={tone} className={styles.statusCard}>
							<Alert
								title='Заголовок'
								tone={tone}
							/>
						</div>
					))}
				</Flex>
				<Flex
					width='auto'
					align='start'
					gap='lg'
					wrap={false}
				>
					{ALERT_TONES.map((tone) => (
						<div key={tone} className={styles.statusCard}>
							<Alert
								title='Заголовок'
								tone={tone}
							>
								Проверьте данные перед сохранением.
							</Alert>
						</div>
					))}
				</Flex>
				<SampleColumn
					title='Размеры и действия'
					rows={[
						...BUTTON_SIZES.map((size) => ({
							label: size,
							sample: (
								<div className={styles.statusCard}>
									<Alert
										size={size}
										title='Заголовок'
										
									>
										Проверьте данные перед сохранением.
									</Alert>
								</div>
							),
						})),
						{
							label: 'inline',
							sample: (
								<div className={styles.statusCard}>
									<Alert
										layout='inline'
										title='Сохранено'
										tone='success'
									>
										Изменения записаны.
									</Alert>
								</div>
							),
						},
						{
							label: 'actions',
							sample: (
								<div className={styles.statusCard}>
									<Alert
										actions={(
											<>
												<Button
													size='sm'
													tone='neutral'
													appearance='ghost'
												>
													Позже
												</Button>
												<Button
													size='sm'
													tone='neutral'
													appearance='outline'
												>
													Исправить
												</Button>
											</>
										)}
										title='Требуется действие'
										tone='warning'
									>
										Проверьте сумму платежа.
									</Alert>
								</div>
							),
						},
						{
							label: 'onClose',
							sample: (
								<div className={styles.statusCard}>
									<Alert
										onClose={noop}
										title='Можно закрыть'
										tone='danger'
									>
										Не удалось отправить форму.
									</Alert>
								</div>
							),
						},
					]}
				/>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Notification
				</Title>
				<Flex
					width='auto'
					align='start'
					gap='lg'
					wrap={false}
				>
					{STATUS_VARIANTS.map((variant) => (
						<Text
							key={variant}
							as='span'
							className={cn(styles.header, styles.statusCard)}
							color='secondary'
							size='sm'
							weight='medium'
						>
							{variant}
						</Text>
					))}
				</Flex>
				<Flex
					width='auto'
					align='start'
					gap='lg'
					wrap={false}
				>
					{STATUS_VARIANTS.map((variant) => (
						<div key={variant} className={styles.statusCard}>
							<Notification
								duration={0}
								title='Заголовок'
								variant={variant}
							/>
						</div>
					))}
				</Flex>
				<Flex
					width='auto'
					align='start'
					gap='lg'
					wrap={false}
				>
					<div className={styles.statusCard}>
						<Notification
							description='В очереди три непрочитанных письма.'
							duration={0}
							title='Новые сообщения'
							variant='info'
						/>
					</div>
					<div className={styles.statusCard}>
						<Notification
							description='Черновик записан на сервер.'
							duration={0}
							title='Сохранено'
							variant='success'
						/>
					</div>
					<div className={styles.statusCard}>
						<Notification
							description='Ключ доступа истекает завтра.'
							duration={0}
							title='Срок доступа'
							variant='warning'
						/>
					</div>
					<div className={styles.statusCard}>
						<Notification
							description='Проверьте соединение и повторите отправку.'
							duration={0}
							title='Не отправлено'
							variant='error'
						/>
					</div>
				</Flex>
				<Flex
					width='auto'
					align='start'
					gap='lg'
					wrap={false}
				>
					<div className={styles.statusCard}>
						<Notification
							actions={[
								{
									label: 'Подробнее',
									onClick: noop,
									variant: 'secondary',
								}
							]}
							duration={0}
							title='Доступно обновление'
							variant='info'
						/>
					</div>
					<div className={styles.statusCard}>
						<Notification
							actions={[
								{
									label: 'Отменить',
									onClick: noop,
									variant: 'secondary',
								}
							]}
							description='Запись появится в списке через несколько секунд.'
							duration={0}
							title='Задача создана'
							variant='success'
						/>
					</div>
					<div className={styles.statusCard}>
						<Notification
							description='Часть полей заполнена значениями по умолчанию.'
							duration={0}
							title='Проверьте форму'
							variant='warning'
						/>
					</div>
					<div className={styles.statusCard}>
						<Notification
							actions={[
								{
									label: 'Повторить',
									onClick: noop,
								}
							]}
							description='Сервер не ответил вовремя.'
							duration={0}
							title='Сбой отправки'
							variant='error'
						/>
					</div>
				</Flex>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Checkbox, Radio и Switch
				</Title>
				<SizeColumns
					columns={TOGGLE_COLUMNS}
					sizes={BUTTON_SIZES}
					renderItem={(size, kind) => {
						if (kind === 'radio' || kind === 'radio-on') {
							return (
								<Radio
									checked={kind === 'radio-on'}
									label='Пункт'
									name={`${kind}-${size}`}
									size={size}
									onChangeValue={noop}
								/>
							);
						}
						if (kind === 'switch' || kind === 'switch-on') {
							return (
								<Switch
									checked={kind === 'switch-on'}
									label='Пункт'
									size={size}
									onChangeValue={noop}
								/>
							);
						}
						return (
							<Checkbox
								checked={kind === 'checkbox-on' || kind === 'checkbox-task'}
								indeterminate={kind === 'checkbox-mixed'}
								label='Пункт'
								mode={kind === 'checkbox-task' ? 'task' : undefined}
								size={size}
								onChangeValue={noop}
							/>
						);
					}}
				/>
				<VariantMatrix
					className={styles.fit}
					title='Состояния'
					variants={['Checkbox', 'Radio', 'Switch',] as const}
					states={[
						{
							id: 'disabled',
							label: 'disabled'
						},
						{
							id: 'read-only',
							label: 'read-only'
						},
						{
							id: 'error',
							label: 'error'
						},
					] as const}
					renderCell={(name, state) => {
						const stateProps = {
							checked: true,
							disabled: state === 'disabled',
							error: state === 'error' ? 'Проверьте значение' : undefined,
							label: 'Пункт',
							readOnly: state === 'read-only',
							onChangeValue: noop,
						};
						if (name === 'Radio') {
							return <Radio {...stateProps} name={`state-${state}`} />;
						}
						if (name === 'Switch') {
							return <Switch {...stateProps} />;
						}
						return <Checkbox {...stateProps} />;
					}}
				/>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Поля
				</Title>
				{FIELD_ROWS.map((row, index) => (
					<Flex
						gap='sm'
						width='auto'
						key={row[0]}
						className={styles.beside}
						align='start'
						wrap={false}
					>
						<VariantMatrix
							className={styles.fit}
							states={FIELD_STATES}
							variants={row}
							renderCell={(name, state) => (
								<FieldCell state={state}>
									<FieldControl
										name={name}
										state={state}
									/>
								</FieldCell>
							)}
						/>
						<Flex
							direction='column'
							align='start'
							className={styles.fit}
							gap='xl'
						>
							<SizeColumns
								columns={FIELD_SIZE_COLUMNS[index]}
								sizes={BUTTON_SIZES}
								renderItem={(size, kind) => (
									<FieldCell state='normal'>
										<FieldControl
											name={kind}
											size={size}
											state='normal'
										/>
									</FieldCell>
								)}
							/>
							{index === 1 ? <OpenSelectVariants /> : null}
						</Flex>
					</Flex>
				))}
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					FieldGroup
				</Title>
				<SizeColumns
					columns={FIELD_GROUP_COLUMNS}
					sizes={BUTTON_SIZES}
					renderItem={(size, kind) => (
						<div className={styles.fieldGroupDemo}>
							<FieldGroupDemo
								kind={kind}
								size={size}
							/>
						</div>
					)}
				/>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Slider
				</Title>
				<SampleColumn
					title='Значение'
					rows={[
						{
							label: 'single',
							sample: (
								<div className={styles.statusCard}>
									<Slider defaultValue={35} aria-label='Одиночное значение' />
								</div>
							),
						},
						{
							label: 'range',
							sample: (
								<div className={styles.statusCard}>
									<Slider defaultValue={[20, 60]} aria-label='Диапазон' />
								</div>
							),
						},
					]}
				/>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Tabs
				</Title>
				<SampleColumn
					title='Variant'
					rows={(['line', 'pill',] as const).map((variant) => ({
						label: variant,
						sample: (
							<Tabs
								defaultValue='general'
								items={TABS_ITEMS}
								variant={variant}
							/>
						),
					}))}
				/>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Avatar
				</Title>
				<SizeColumns
					columns={[
						{
							kind: 'name',
							title: 'Инициалы'
						},
						{
							kind: 'fallback',
							title: 'Fallback'
						},
						{
							kind: 'status',
							title: 'Статус'
						},
					]}
					sizes={AVATAR_SIZES}
					renderItem={(size, kind) => (
						<Avatar
							name={kind === 'fallback' ? undefined : 'Анна Иванова'}
							size={size}
							status={kind === 'status' ? 'online' : undefined}
						/>
					)}
				/>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Spinner
				</Title>
				<SizeColumns
					columns={SPINNER_COLUMNS}
					sizes={BUTTON_SIZES}
					renderItem={(size, variant) => (
						<Spinner size={size} variant={variant} />
					)}
				/>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Progress
				</Title>
				<SampleColumn
					title='Состояние'
					rows={[
						{
							label: 'normal',
							sample: (
								<div className={styles.statusCard}>
									<Progress percentage={64} label='Загрузка' />
								</div>
							),
						},
						{
							label: 'indeterminate',
							sample: (
								<div className={styles.statusCard}>
									<Progress indeterminate label='Синхронизация' />
								</div>
							),
						},
						{
							label: 'complete',
							sample: (
								<div className={styles.statusCard}>
									<Progress percentage={100} label='Готово' />
								</div>
							),
						},
					]}
				/>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Skeleton
				</Title>
				<SampleColumn
					title='Variant'
					rows={[
						{
							label: 'block',
							sample: <Skeleton width={240} height={80} />,
						},
						{
							label: 'text',
							sample: (
								<Skeleton
									variant='text'
									lines={3}
									width={240}
								/>
							),
						},
						{
							label: 'avatar',
							sample: <Skeleton variant='avatar' size={48} />,
						},
						{
							label: 'card',
							sample: (
								<Skeleton
									variant='card'
									lines={3}
									width={240}
								/>
							),
						},
						{
							label: 'table',
							sample: (
								<Skeleton
									variant='table'
									rows={3}
									columns={3}
									width={240}
								/>
							),
						},
					]}
				/>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Card
				</Title>
				<SampleColumn
					title='Variant'
					rows={([
						{
							label: 'outlined',
							variant: 'outlined',
							loading: false
						},
						{
							label: 'elevated',
							variant: 'elevated',
							loading: false
						},
						{
							label: 'loading',
							variant: 'outlined',
							loading: true
						},
					] as const).map(({label, variant, loading}) => ({
						label,
						sample: (
							<div className={styles.statusCard}>
								<Card loading={loading} variant={variant}>
									<Card.Header>
										Отчёт
									</Card.Header>
									<Card.Body>
										<Text size='sm'>
											Краткое описание карточки.
										</Text>
									</Card.Body>
								</Card>
							</div>
						),
					}))}
				/>
			</Flex>
			<Flex
				direction='column'
				align='start'
				gap='lg'
			>
				<Title level={2} size='sm'>
					Calendar, Listbox, DescriptionList и EmptyState
				</Title>
				<Flex
					width='auto'
					align='start'
					gap='xl'
					wrap={false}
				>
					<Flex
						direction='column'
						align='start'
						className={styles.fit}
						gap='md'
					>
						<Text
							as='span'
							className={styles.header}
							color='secondary'
							size='sm'
							weight='medium'
						>
							Calendar
						</Text>
						<Calendar.Provider
							value={DEMO_DATE}
							onChangeValue={noop}
						>
							<Calendar.Root>
								<Calendar.Header>
									<Calendar.Nav direction='prev' />
									<Calendar.Title />
									<Calendar.Nav direction='next' />
								</Calendar.Header>
								<Calendar.Body />
							</Calendar.Root>
						</Calendar.Provider>
					</Flex>
					<Flex
						direction='column'
						align='start'
						className={styles.catalogColumn}
						gap='md'
					>
						<Text
							as='span'
							className={styles.header}
							color='secondary'
							size='sm'
							weight='medium'
						>
							Listbox
						</Text>
						<Listbox
							aria-label='Роль'
							options={[
								{
									value: 'short',
									label: 'Альфа',
								},
								{
									value: 'medium',
									label: 'Средняя подпись пункта',
								},
								{
									value: 'long',
									label: 'Длинная строка в одну колонку',
								},
								{
									value: 'tiny',
									label: 'Б',
								},
								{
									value: 'phrase',
									label: 'Пункт с уточнением и хвостом',
								},
							]}
							value={['medium']}
							onSelect={noop}
						/>
						<Text
							as='span'
							className={styles.header}
							color='secondary'
							size='sm'
							weight='medium'
						>
							Listbox: группы и highlight
						</Text>
						<GroupedListbox />
					</Flex>
					<Flex
						direction='column'
						align='start'
						className={styles.catalogColumn}
						gap='md'
					>
						<Text
							as='span'
							className={styles.header}
							color='secondary'
							size='sm'
							weight='medium'
						>
							DescriptionList
						</Text>
						<DescriptionList
							items={[
								{
									label: 'Статус',
									value: 'Активен',
								},
								{
									label: 'Регион',
									value: 'Европа',
								},
								{
									label: 'Владелец',
									value: 'Анна',
								},
							]}
						/>
					</Flex>
					<Flex
						direction='column'
						align='start'
						className={styles.catalogColumn}
						gap='md'
					>
						<Text
							as='span'
							className={styles.header}
							color='secondary'
							size='sm'
							weight='medium'
						>
							EmptyState
						</Text>
						<EmptyState
							action={(
								<Button size='sm' >
									Создать
								</Button>
							)}
							description='Добавьте первую запись, чтобы список появился здесь.'
							icon={<IconInbox />}
							size='sm'
							title='Пока пусто'
						/>
					</Flex>
				</Flex>
			</Flex>
		</Flex>
	);
}

const OPEN_STATE_OPTIONS = [
	{
		value: 'alpha',
		label: 'Альфа'
	},
	{
		value: 'beta',
		label: 'Бета'
	},
	{
		value: 'long',
		label: 'Длинное название опции с уточнением'
	},
];

function OpenStatesPage() {
	return (
		<div className={styles.openStates}>
			<Select
				defaultOpen
				label='Открытый список'
				options={OPEN_STATE_OPTIONS}
				value='beta'
				onChangeValue={noop}
				width='full'
			/>
			<Listbox
				aria-label='Standalone Listbox'
				options={OPEN_STATE_OPTIONS}
				value={['beta']}
				onSelect={noop}
			/>
		</div>
	);
}

export default {
	title: 'altum/Examples/Variants',
	parameters: {
		layout: 'padded',
		controls: {disable: true},
		actions: {disable: true},
		docs: {
			description: {
				component: 'Сводная витрина вариантов, размеров и состояний контролов, полей, обратной связи и компонентов данных. У Button, ButtonIcon, ButtonGroup, SegmentedControl и PopupSwitch transient нажатие обозначено pressed, у Chip — active. У Button и ButtonIcon persistent toggle показан строкой active через active prop, у ButtonGroup — через active prop Button, у Chip — строкой pressed через selected. Поля также показывают read-only и error. В группах hover и active только у первого пункта.',
			},
		},
	},
} satisfies Meta;

export const Buttons: Story<Record<string, never>> = {
	name: 'Варианты',
	render: () => <VariantsPage />,
};

export const OpenStates: Story<Record<string, never>> = {
	name: 'Open states',
	render: () => <OpenStatesPage />,
};
