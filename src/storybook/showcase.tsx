import type {CSSProperties, ReactNode} from 'react';
import type {AltumAppearance, AltumTone} from '../types';
import {Flex} from '../components/Flex';
import {Text} from '../components/Text';

/** Пара «подпись + пояснение» вокруг одного примера в Storybook. */
export interface StoryCaseProps {
	title: ReactNode;
	description?: ReactNode;
	children: ReactNode;
	style?: CSSProperties;
}

/**
 * Один подписанный пример: что показано и зачем нужен вариант.
 * Используется в showcase-стори, чтобы примеры читались без перехода в код.
 */
export function StoryCase({
	title,
	description,
	children,
	style,
}: StoryCaseProps) {
	return (
		<Flex
			direction='column'
			gap='xs'
			style={{
				minWidth: 0,
				...style
			}}
		>
			<Text
				as='p'
				size='xs'
				weight='semibold'
			>
				{title}
			</Text>
			{description != null ? (
				<Text
					as='p'
					size='xs'
					color='muted'
				>
					{description}
				</Text>
			) : null}
			<div style={{minWidth: 0}}>
				{children}
			</div>
		</Flex>
	);
}

/** Сетка подписанных примеров с одинаковым ритмом. */
export function StoryCases({
	children,
	columns = 3,
	style,
}: {
	children: ReactNode;
	columns?: number;
	style?: CSSProperties;
}) {
	return (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
				gridAutoRows: 'max-content',
				gap: 'var(--altum-g-space-4)',
				alignItems: 'start',
				alignContent: 'start',
				...style,
			}}
		>
			{children}
		</div>
	);
}

/** Семантика общих тонов `tone × appearance` для showcase-стори. */
export const STORY_TONE_CASES: ReadonlyArray<{
	value: AltumTone;
	description: string;
}> = [
	{
		value: 'neutral',
		description: 'Обычные действия и вторичные элементы без семантического акцента.',
	},
	{
		value: 'brand',
		description: 'Основное действие или выбранное состояние продукта.',
	},
	{
		value: 'success',
		description: 'Подтверждение завершённой операции и успешный статус.',
	},
	{
		value: 'info',
		description: 'Нейтральное пояснение или системное сообщение.',
	},
	{
		value: 'warning',
		description: 'Требует внимания, но не блокирует действие.',
	},
	{
		value: 'danger',
		description: 'Деструктивное действие или ошибка.',
	},
];

export const STORY_APPEARANCE_CASES: ReadonlyArray<{
	value: AltumAppearance;
	description: string;
}> = [
	{
		value: 'solid',
		description: 'Сплошная заливка — максимальный акцент.',
	},
	{
		value: 'soft',
		description: 'Тонированная подложка — акцент без плотной заливки.',
	},
	{
		value: 'outline',
		description: 'Рамка на поверхности — спокойный вариант.',
	},
	{
		value: 'ghost',
		description: 'Только текст и иконка, без заливки и рамки.',
	},
];

/**
 * Полная матрица `tone × appearance`: каждая ячейка подписана тоном,
 * строка — поверхностью, поэтому видно назначение любого сочетания.
 */
export function ToneAppearanceCases({
	render,
	style,
}: {
	render: (props: {
		tone: AltumTone;
		appearance: AltumAppearance;
	}) => ReactNode;
	style?: CSSProperties;
}) {
	return (
		<Flex
			direction='column'
			gap='xl'
			style={{
				maxWidth: 860,
				...style
			}}
		>
			{STORY_APPEARANCE_CASES.map((appearance) => (
				<Flex
					key={appearance.value}
					direction='column'
					gap='sm'
				>
					<Flex direction='column' gap='none'>
						<Text
							as='p'
							size='sm'
							weight='semibold'
						>
							{`appearance="${appearance.value}"`}
						</Text>
						<Text
							as='p'
							size='xs'
							color='muted'
						>
							{appearance.description}
						</Text>
					</Flex>
					<StoryCases columns={3}>
						{STORY_TONE_CASES.map((tone) => (
							<StoryCase
								key={tone.value}
								title={`tone="${tone.value}"`}
								description={tone.description}
							>
								{render({
									tone: tone.value,
									appearance: appearance.value,
								})}
							</StoryCase>
						))}
					</StoryCases>
				</Flex>
			))}
		</Flex>
	);
}

/** Полный набор тонов без поверхности: для Alert / Notification / Progress. */
export function ToneCases<T extends AltumTone = AltumTone>({
	tones,
	render,
	style,
}: {
	tones: ReadonlyArray<{
		value: T;
		description: string
	}>;
	render: (tone: T) => ReactNode;
	style?: CSSProperties;
}) {
	return (
		<StoryCases style={style}>
			{tones.map((tone) => (
				<StoryCase
					key={tone.value}
					title={`tone="${tone.value}"`}
					description={tone.description}
				>
					{render(tone.value)}
				</StoryCase>
			))}
		</StoryCases>
	);
}

export interface StoryValue<T extends string> {
	value: T;
	title?: string;
	description: string;
}

/** Подписанные примеры для любого enum-пропа: size, shape, layout, mode и т.п. */
export function ValueCases<const T extends string>({
	values,
	render,
	columns,
	style,
}: {
	values: ReadonlyArray<StoryValue<T>>;
	render: (value: T) => ReactNode;
	columns?: number;
	style?: CSSProperties;
}) {
	return (
		<StoryCases columns={columns} style={style}>
			{values.map((item) => (
				<StoryCase
					key={item.value}
					title={item.title ?? item.value}
					description={item.description}
				>
					{render(item.value)}
				</StoryCase>
			))}
		</StoryCases>
	);
}

/** Группа showcase-примеров с общим заголовком и пояснением. */
export function StorySection({
	title,
	description,
	children,
}: {
	title: ReactNode;
	description?: ReactNode;
	children: ReactNode;
}) {
	return (
		<Flex direction='column' gap='md'>
			<Flex direction='column' gap='none'>
				<Text
					as='p'
					size='sm'
					weight='semibold'
				>
					{title}
				</Text>
				{description != null ? (
					<Text
						as='p'
						size='xs'
						color='muted'
					>
						{description}
					</Text>
				) : null}
			</Flex>
			{children}
		</Flex>
	);
}
