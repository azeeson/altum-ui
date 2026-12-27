import type {Meta} from '@storybook/react';
import React, {useRef, useState} from 'react';
import {Listbox, ListboxHandle, ListboxProps} from './Listbox';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Button} from '../Button/Button';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {SearchField} from '../SearchField/SearchField';
import {useVirtualizer} from '../../hooks/useVirtualizer';
import {Flex} from '../Flex';

const OPTIONS = [
	{
		value: 'design',
		label: 'Дизайн'
	},
	{
		value: 'dev',
		label: 'Разработка'
	},
	{
		value: 'qa',
		label: 'Тестирование'
	},
	{
		value: 'docs',
		label: 'Документация'
	},
	{
		value: 'ops',
		label: 'DevOps'
	},
];

const JSX_OPTIONS = [
	{
		value: 'moscow',
		label: (
			<span>
				<strong>
					Москва
				</strong>
				{' '}
				<span style={{opacity: 0.6}}>
					— столица
				</span>
			</span>
		),
		textValue: 'Москва',
	},
	{
		value: 'spb',
		label: (
			<span>
				<strong>
					Санкт-Петербург
				</strong>
				{' '}
				<span style={{opacity: 0.6}}>
					— СПб
				</span>
			</span>
		),
		textValue: 'Санкт-Петербург',
	},
	{
		value: 'kazan',
		label: 'Казань'
	},
];

const LONG_OPTIONS = [
	{
		value: 'a',
		label: 'Очень длинное название опции которое не должно вылезать из панели списка',
	},
	{
		value: 'b',
		label: 'Ещё одна строка с уточнениями, юридическими оговорками и полным юридическим именем сущности',
	},
];

const VIRTUAL_OPTIONS = Array.from({length: 1_000}, (_, index) => ({
	value: `option-${index}`,
	label: `Опция ${index + 1}`,
}));

const frameStyle: React.CSSProperties = {
	maxWidth: 280,
	border: '1px solid var(--altum-color-border)',
	borderRadius: 'var(--altum-g-radius)',
	background: 'var(--altum-color-surface-elevated)',
};

export default {
	title: 'altum/Components/Listbox',
	component: Listbox,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Список опций с клавиатурной навигацией и группами. Используется в Select, AutocompleteField, ActionList.',
	),
	argTypes: {
		multiple: {control: 'boolean'},
		showCheck: {control: 'boolean'},
		disabled: {control: 'boolean'},
		loading: {control: 'boolean'},
		multiline: {control: 'boolean'},
		navigation: {
			control: 'select',
			options: ['roving', 'highlight'],
		},
		noOptionsText: {control: 'text'},
		onSelect: {action: 'onSelect'},
	},
} satisfies Meta<typeof Listbox>;

export const Playground: Story<ListboxProps> = {
	name: 'Playground',
	render: function PlaygroundRender({multiple, showCheck, disabled, loading, navigation}) {
		const [value, setValue] = useState<string[]>(['dev']);
		return (
			<div style={frameStyle}>
				<Listbox
					aria-label='Роль'
					options={OPTIONS}
					value={value}
					multiple={multiple}
					showCheck={showCheck}
					disabled={disabled}
					loading={loading}
					navigation={navigation}
					onSelect={(optionValue) => {
						setValue((current) => {
							if (!multiple) return [optionValue];
							return current.includes(optionValue)
								? current.filter((item) => item !== optionValue)
								: [...current, optionValue];
						});
					}}
				/>
			</div>
		);
	},
	args: {
		multiple: false,
		showCheck: false,
		disabled: false,
		loading: false,
		navigation: 'roving',
	},
	parameters: story('Controls: multiple, showCheck, disabled, loading, navigation.'),
};

export const Single: Story<ListboxProps> = {
	name: 'Variants: Single',
	render: function SingleRender() {
		const [value, setValue] = useState<string[]>(['dev']);
		return (
			<div style={frameStyle}>
				<Listbox
					aria-label='Роль'
					options={OPTIONS}
					value={value}
					onSelect={(optionValue) => setValue([optionValue])}
				/>
			</div>
		);
	},
	parameters: story('Одиночный выбор. Стрелки / Home / End / Enter.'),
};

export const Multiple: Story<ListboxProps> = {
	name: 'Variants: Multiple',
	render: function MultipleRender() {
		const [value, setValue] = useState<string[]>(['design', 'qa']);
		return (
			<div style={frameStyle}>
				<Listbox
					aria-label='Команда'
					options={OPTIONS}
					value={value}
					multiple
					showCheck
					onSelect={(optionValue) => {
						setValue((current) => (
							current.includes(optionValue)
								? current.filter((item) => item !== optionValue)
								: [...current, optionValue]
						));
					}}
				/>
			</div>
		);
	},
	parameters: story('Множественный выбор с галочками.'),
};

export const WithJsxLabels: Story<ListboxProps> = {
	name: 'Variants: With JSX labels',
	render: function JsxRender() {
		const [value, setValue] = useState<string[]>([]);
		return (
			<div style={{
				...frameStyle,
				maxWidth: 320,
			}}
			>
				<Listbox
					aria-label='Город'
					options={JSX_OPTIONS}
					value={value}
					onSelect={(optionValue) => setValue([optionValue])}
				/>
			</div>
		);
	},
	parameters: story('label может быть JSX; для поиска/aria — textValue.'),
};

export const Groups: Story<ListboxProps> = {
	name: 'Variants: Groups',
	render: function GroupsRender() {
		const [value, setValue] = useState<string[]>(['react']);
		return (
			<div style={{
				...frameStyle,
				maxWidth: 300,
			}}
			>
				<Listbox
					aria-label='Стек'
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
					value={value}
					onSelect={(optionValue) => setValue([optionValue])}
				/>
			</div>
		);
	},
	parameters: story('Группы: плоский `options` + `groups` + `groupId`; навигация по flat-индексу.'),
};

export const Separators: Story<ListboxProps> = {
	name: 'Variants: Separators',
	render: function SeparatorsRender() {
		const [value, setValue] = useState<string[]>(['dev']);
		return (
			<Flex direction='column' gap='md'>
				<div style={frameStyle}>
					<Listbox
						aria-label='Роль'
						options={[
							{
								type: 'separator',
								id: 'start'
							},
							{
								value: 'design',
								label: 'Дизайн'
							},
							{type: 'separator'},
							{
								value: 'dev',
								label: 'Разработка'
							},
							{
								value: 'qa',
								label: 'Тестирование'
							},
							{
								type: 'separator',
								id: 'end'
							},
						]}
						value={value}
						onSelect={(optionValue) => setValue([optionValue])}
					/>
				</div>
				<div style={{
					...frameStyle,
					maxWidth: 300,
				}}
				>
					<Listbox
						aria-label='Стек'
						options={[
							{
								value: 'react',
								label: 'React',
								groupId: 'frontend'
							},
							{
								type: 'separator',
								groupId: 'frontend'
							},
							{
								value: 'vue',
								label: 'Vue',
								groupId: 'frontend'
							},
							{
								value: 'node',
								label: 'Node.js',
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
					/>
				</div>
			</Flex>
		);
	},
	parameters: story('Линия в начале, между пунктами и в конце; внутри группы — по `groupId`.'),
};

export const Danger: Story<ListboxProps> = {
	name: 'Variants: Danger',
	render: function DangerRender() {
		const [value, setValue] = useState<string[]>(['edit']);
		return (
			<div style={frameStyle}>
				<Listbox
					aria-label='Действия'
					options={[
						{
							value: 'edit',
							label: 'Редактировать',
						},
						{
							value: 'duplicate',
							label: 'Дублировать',
						},
						{type: 'separator'},
						{
							value: 'delete',
							label: 'Удалить',
							buttonProps: {'data-tone': 'danger'},
						},
					]}
					value={value}
					onSelect={(optionValue) => setValue([optionValue])}
				/>
			</div>
		);
	},
	parameters: story('Пункт с `buttonProps` `data-tone="danger"` — вес danger_tinted.'),
};

export const HighlightNavigation: Story<ListboxProps> = {
	name: 'Variants: Highlight navigation',
	render: function HighlightRender() {
		const listRef = useRef<ListboxHandle | null>(null);
		const listboxId = 'listbox-highlight-demo';
		const [value, setValue] = useState<string[]>([]);
		const [activeId, setActiveId] = useState<string | undefined>();

		const move = (step: 1 | -1) => {
			const root = document.getElementById(listboxId);
			const options = Array.from(root?.querySelectorAll<HTMLElement>('[role="option"]:not([disabled])') ?? []);
			if (options.length === 0) return;
			const current = activeId ? options.findIndex((option) => option.id === activeId) : -1;
			const index = current < 0
				? (step > 0 ? 0 : options.length - 1)
				: (current + step + options.length) % options.length;
			const next = options[index];
			if (!next?.id) return;
			setActiveId(next.id);
			listRef.current?.scrollToId(next.id);
		};

		return (
			<div style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 'var(--altum-g-space-3)'
			}}
			>
				<div style={{
					display: 'flex',
					gap: 'var(--altum-g-space-2)'
				}}
				>
					<Button
						size='sm'
						tone='neutral'
						appearance='outline'
						onClick={() => move(-1)}
					>
						↑
					</Button>
					<Button
						size='sm'
						tone='neutral'
						appearance='outline'
						onClick={() => move(1)}
					>
						↓
					</Button>
					<Button
						size='sm'
						
						onClick={() => {
							if (!activeId) return;
							document.getElementById(activeId)?.click();
						}}
					>
						Выбрать
					</Button>
				</div>
				<span style={{
					fontSize: 12,
					color: 'var(--altum-color-muted)'
				}}
				>
					aria-activedescendant: 
					{' '}
					{activeId ?? '—'}
				</span>
				<div style={frameStyle}>
					<Listbox
						controlRef={listRef}
						id={listboxId}
						aria-label='Опции'
						options={OPTIONS}
						value={value}
						navigation='highlight'
						onSelect={(optionValue) => setValue([optionValue])}
					/>
				</div>
			</div>
		);
	},
	parameters: story('Режим highlight: подсветка через controlRef.scrollToId, фокус остаётся снаружи.'),
};

export const Virtualized: Story<ListboxProps> = {
	name: 'Variants: Virtualized',
	render: function VirtualizedRender() {
		const [value, setValue] = useState<string[]>([]);
		return (
			<div style={frameStyle}>
				<Listbox
					aria-label='Большой список'
					options={VIRTUAL_OPTIONS}
					value={value}
					useVirtualizer={useVirtualizer}
					onSelect={(optionValue) => setValue([optionValue])}
				/>
			</div>
		);
	},
	parameters: story('1 000 опций; хук виртуализации передан явно из altum/hooks.'),
};

export const Empty: Story<ListboxProps> = {
	name: 'Edge cases: Empty',
	render: () => (
		<div style={frameStyle}>
			<Listbox
				aria-label='Пусто'
				options={[]}
				noOptionsText='Ничего не найдено'
			/>
		</div>
	),
	parameters: story('Пустой список с `noOptionsText`.'),
};

export const Loading: Story<ListboxProps> = {
	name: 'Edge cases: Loading',
	render: () => (
		<div style={frameStyle}>
			<Listbox
				aria-label='Загрузка'
				options={OPTIONS}
				loading
				value={['dev']}
			/>
		</div>
	),
	parameters: story('`loading` выставляет `aria-busy` на listbox.'),
};

export const Disabled: Story<ListboxProps> = {
	name: 'Edge cases: Disabled',
	render: () => (
		<div style={frameStyle}>
			<Listbox
				aria-label='Заблокирован'
				options={OPTIONS}
				value={['qa']}
				disabled
			/>
		</div>
	),
	parameters: story('Весь список недоступен для выбора.'),
};

export const OverflowText: Story<ListboxProps> = {
	name: 'Edge cases: Overflow text',
	render: function OverflowRender() {
		const [value, setValue] = useState<string[]>([]);
		return (
			<div style={{
				...frameStyle,
				maxWidth: 220,
			}}
			>
				<Listbox
					aria-label='Длинные подписи'
					options={LONG_OPTIONS}
					value={value}
					onSelect={(optionValue) => setValue([optionValue])}
				/>
			</div>
		);
	},
	parameters: story('Длинные подписи опций в узкой панели.'),
};

export const UsageExample: Story<ListboxProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [query, setQuery] = useState('');
		const [value, setValue] = useState<string[]>(['dev']);
		const filtered = OPTIONS.filter((option) => (
			option.label.toLowerCase().includes(query.trim().toLowerCase())
		));

		return (
			<Card
				variant='elevated'
				style={{maxWidth: 320}}
			>
				<Card.Header>
					<Text weight='bold'>
						Назначить роль
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='sm'>
						<SearchField
							label='Фильтр'
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							width='full'
						/>
						<div style={frameStyle}>
							<Listbox
								aria-label='Роль'
								options={filtered}
								value={value}
								noOptionsText='Нет совпадений'
								onSelect={(optionValue) => setValue([optionValue])}
							/>
						</div>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Фильтр SearchField + Listbox внутри карточки.'),
};

export const Interaction: Story<ListboxProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [value, setValue] = useState<string[]>(['dev']);
		return (
			<div style={frameStyle}>
				<Listbox
					aria-label='Роль'
					options={OPTIONS}
					value={value}
					onSelect={(optionValue) => setValue([optionValue])}
				/>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		const option = canvasElement.querySelector('[role="option"]');
		if (option instanceof HTMLElement) option.click();
	},
	parameters: story('Play: клик по первой опции.'),
};
